"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword, verifyPasswordDummy } from "@/lib/auth";
import { clientIpFrom, createSession, destroyCurrentSession } from "@/lib/session";
import { checkLoginThrottle, clearFailedLogins, recordFailedLogin } from "@/lib/rate-limit";

export type LoginState = { error?: string };

export async function loginAction(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 254);
  const password = formData.get("password");

  if (!email || typeof password !== "string" || password.length === 0 || password.length > 500) {
    return { error: "Bitte E-Mail und Passwort eingeben." };
  }

  const ip = clientIpFrom(await headers());

  const throttle = await checkLoginThrottle(ip, email);
  if (throttle.blocked) {
    return {
      error: `Zu viele fehlgeschlagene Versuche. Bitte in ${throttle.retryAfterMinutes} Minute${
        throttle.retryAfterMinutes === 1 ? "" : "n"
      } erneut versuchen.`,
    };
  }

  const adminUser = await prisma.adminUser.findUnique({ where: { email } });

  // Same work whether or not the account exists, and one generic message:
  // the form must not reveal which e-mail addresses are registered.
  let valid = false;
  if (adminUser) valid = verifyPassword(password, adminUser.passwordHash);
  else verifyPasswordDummy(password);

  if (!adminUser || !valid) {
    await recordFailedLogin(ip, email);
    return { error: "E-Mail oder Passwort ist falsch." };
  }

  await clearFailedLogins(ip, email);
  await createSession(adminUser.id);

  redirect("/admin");
}

export async function logoutAction() {
  await destroyCurrentSession();
  redirect("/admin/login");
}
