"use server";

import { headers } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { SITE_SETTINGS_TAG } from "@/lib/site-settings";
import { hashPassword, validateNewPassword, verifyPassword } from "@/lib/auth";
import { clientIpFrom } from "@/lib/session";
import { requireAdmin } from "@/lib/require-admin";
import { checkLoginThrottle, clearFailedLogins, recordFailedLogin } from "@/lib/rate-limit";
import { isMailConfigured, sendMail } from "@/lib/mailer";

export type SettingsField =
  | "siteName"
  | "tagline"
  | "contactEmail"
  | "metaDescription"
  | "metaKeywords"
  | "googleAnalyticsId"
  | "googleSiteVerification";

export type SettingsState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<SettingsField, string>>;
};

export type SimpleState = { status: "idle" | "success" | "error"; message?: string };

export type PasswordField = "currentPassword" | "newPassword" | "confirmPassword";
export type PasswordState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<PasswordField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GA_ID_RE = /^[A-Za-z0-9-]{3,40}$/;

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function updateSettings(
  _prev: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  await requireAdmin();

  const siteName = readText(formData, "siteName");
  const tagline = readText(formData, "tagline");
  const contactEmail = readText(formData, "contactEmail");
  const metaDescription = readText(formData, "metaDescription");
  const metaKeywords = readText(formData, "metaKeywords");
  const googleAnalyticsId = readText(formData, "googleAnalyticsId");
  let googleSiteVerification = readText(formData, "googleSiteVerification");

  // People often paste the whole <meta ... content="CODE"> tag: keep the code.
  const pasted = /content\s*=\s*["']([^"']+)["']/i.exec(googleSiteVerification);
  if (pasted) googleSiteVerification = pasted[1].trim();

  const fieldErrors: SettingsState["fieldErrors"] = {};
  if (!siteName) fieldErrors.siteName = "Der Site-Name darf nicht leer sein.";
  else if (siteName.length > 80) fieldErrors.siteName = "Maximal 80 Zeichen.";
  if (tagline.length > 160) fieldErrors.tagline = "Maximal 160 Zeichen.";
  if (contactEmail && !EMAIL_RE.test(contactEmail)) fieldErrors.contactEmail = "Bitte eine gültige E-Mail-Adresse eingeben.";
  if (metaDescription.length > 320) fieldErrors.metaDescription = "Maximal 320 Zeichen.";
  if (metaKeywords.length > 500) fieldErrors.metaKeywords = "Maximal 500 Zeichen.";
  if (googleAnalyticsId && !GA_ID_RE.test(googleAnalyticsId)) {
    fieldErrors.googleAnalyticsId = "Ungültige ID. Erwartet wird z. B. G-XXXXXXXXXX.";
  }
  if (googleSiteVerification.length > 200) fieldErrors.googleSiteVerification = "Maximal 200 Zeichen.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Bitte korrigiere die markierten Felder.", fieldErrors };
  }

  const data = {
    siteName,
    tagline,
    metaDescription,
    metaKeywords,
    contactEmail,
    googleAnalyticsId,
    googleSiteVerification,
  };

  try {
    await prisma.siteSettings.upsert({
      where: { id: "singleton" },
      create: { id: "singleton", ...data },
      update: data,
    });
  } catch (error) {
    console.error("[updateSettings] database write failed", error);
    return { status: "error", message: "Speichern fehlgeschlagen. Die Datenbank ist gerade nicht erreichbar." };
  }

  // Settings affect the header/footer/metadata on every page:
  // purge the cached query, then the rendered pages.
  revalidateTag(SITE_SETTINGS_TAG, { expire: 0 });
  revalidatePath("/", "layout");

  return { status: "success", message: "Gespeichert. Die Änderungen sind sofort live." };
}

export async function changePassword(
  _prev: PasswordState,
  formData: FormData,
): Promise<PasswordState> {
  const session = await requireAdmin();

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  const fieldErrors: PasswordState["fieldErrors"] = {};
  if (!currentPassword) fieldErrors.currentPassword = "Bitte das aktuelle Passwort eingeben.";
  const policyError = validateNewPassword(newPassword);
  if (policyError) fieldErrors.newPassword = policyError;
  else if (newPassword === currentPassword) fieldErrors.newPassword = "Das neue Passwort muss sich vom aktuellen unterscheiden.";
  if (newPassword !== confirmPassword) fieldErrors.confirmPassword = "Die Passwörter stimmen nicht überein.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Bitte korrigiere die markierten Felder.", fieldErrors };
  }

  // Same brute-force protection as the login (a stolen session must not be
  // able to guess the password here).
  const ip = clientIpFrom(await headers());
  const throttleKey = `pw:${session.email}`;
  const throttle = await checkLoginThrottle(ip, throttleKey);
  if (throttle.blocked) {
    return {
      status: "error",
      message: `Zu viele Versuche. Bitte in ${throttle.retryAfterMinutes} Minute(n) erneut versuchen.`,
    };
  }

  const user = await prisma.adminUser.findUnique({ where: { id: session.userId } });
  if (!user || !verifyPassword(currentPassword, user.passwordHash)) {
    await recordFailedLogin(ip, throttleKey);
    return {
      status: "error",
      message: "Bitte korrigiere die markierten Felder.",
      fieldErrors: { currentPassword: "Das aktuelle Passwort ist falsch." },
    };
  }

  await prisma.adminUser.update({
    where: { id: user.id },
    data: { passwordHash: hashPassword(newPassword) },
  });
  await clearFailedLogins(ip, throttleKey);

  // A new password ends every other login of this account.
  const { count } = await prisma.adminSession.deleteMany({
    where: { userId: user.id, id: { not: session.sessionId } },
  });

  revalidatePath("/admin/settings");
  return {
    status: "success",
    message:
      count > 0
        ? `Passwort geändert. ${count} andere Sitzung${count === 1 ? "" : "en"} wurde${count === 1 ? "" : "n"} abgemeldet.`
        : "Passwort geändert.",
  };
}

export async function signOutOtherSessions(_prev: SimpleState): Promise<SimpleState> {
  const session = await requireAdmin();
  const { count } = await prisma.adminSession.deleteMany({
    where: { userId: session.userId, id: { not: session.sessionId } },
  });
  revalidatePath("/admin/settings");
  return {
    status: "success",
    message: count > 0 ? `${count} andere Sitzung${count === 1 ? "" : "en"} beendet.` : "Es gab keine anderen aktiven Sitzungen.",
  };
}

export async function sendTestMail(_prev: SimpleState): Promise<SimpleState> {
  const session = await requireAdmin();
  if (!isMailConfigured()) {
    return {
      status: "error",
      message: "E-Mail-Versand ist nicht eingerichtet. Setze RESEND_API_KEY und MAIL_FROM in der Umgebung.",
    };
  }
  const result = await sendMail({
    to: session.email,
    subject: "Test-E-Mail aus dem Admin-Bereich",
    text: "Der E-Mail-Versand funktioniert. Antworten aus dem Kontakt-Postfach werden über diese Verbindung verschickt.",
  });
  return result.ok
    ? { status: "success", message: `Test-E-Mail an ${session.email} gesendet.` }
    : { status: "error", message: result.error };
}
