"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { parseFaqInput } from "@/lib/faq-schema";
import { isValidSlug, pageSettingTag } from "@/lib/page-settings";

export type PageSettingField =
  | "slug"
  | "pageName"
  | "metaTitle"
  | "metaDescription"
  | "h1Heading"
  | "onlineCancelUrl"
  | "schemaFaqJson";

export type PageSettingFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<PageSettingField, string>>;
};

const LIMITS = {
  pageName: 120,
  metaTitle: 120,
  metaDescription: 320,
  h1Heading: 200,
  onlineCancelUrl: 500,
} as const;

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Create or update the SEO settings of one page (keyed by slug) and purge
 * the cached copy so the public page shows the change on the next request.
 *
 * Usable with useActionState(savePageSetting, { status: "idle" }).
 */
export async function savePageSetting(
  _prevState: PageSettingFormState,
  formData: FormData,
): Promise<PageSettingFormState> {
  // Server Actions are public POST endpoints: authenticate every call.
  // (Redirects to /admin/login; deliberately outside the try/catch below.)
  await requireAdmin();

  const slug = readText(formData, "slug").toLowerCase();
  const pageName = readText(formData, "pageName");
  const metaTitle = readText(formData, "metaTitle");
  const metaDescription = readText(formData, "metaDescription");
  const h1Heading = readText(formData, "h1Heading");
  const onlineCancelUrl = readText(formData, "onlineCancelUrl");
  const faqValue = formData.get("schemaFaqJson");
  const faqRaw = typeof faqValue === "string" ? faqValue : "";

  const fieldErrors: PageSettingFormState["fieldErrors"] = {};

  if (!slug) fieldErrors.slug = "Slug ist ein Pflichtfeld.";
  else if (!isValidSlug(slug)) {
    fieldErrors.slug =
      "Nur Kleinbuchstaben, Ziffern und einzelne Bindestriche (max. 100 Zeichen).";
  }

  for (const [field, value] of [
    ["pageName", pageName],
    ["metaTitle", metaTitle],
    ["metaDescription", metaDescription],
    ["h1Heading", h1Heading],
  ] as const) {
    if (!value) fieldErrors[field] = "Pflichtfeld.";
    else if (value.length > LIMITS[field]) {
      fieldErrors[field] = `Maximal ${LIMITS[field]} Zeichen.`;
    }
  }

  // Optional field: empty = no online-cancel card (SQL NULL). Otherwise it
  // must be a valid https URL — the card links straight to the provider.
  let onlineCancelUrlValue: string | null = null;
  if (onlineCancelUrl.length > LIMITS.onlineCancelUrl) {
    fieldErrors.onlineCancelUrl = `Maximal ${LIMITS.onlineCancelUrl} Zeichen.`;
  } else if (onlineCancelUrl) {
    let parsed: URL | null = null;
    try {
      parsed = new URL(onlineCancelUrl);
    } catch {
      fieldErrors.onlineCancelUrl =
        "Bitte eine gültige URL angeben (z. B. https://www.netflix.com/cancelplan).";
    }
    if (parsed && parsed.protocol !== "https:") {
      fieldErrors.onlineCancelUrl = "Bitte eine https-URL angeben.";
    } else if (parsed) {
      onlineCancelUrlValue = onlineCancelUrl;
    }
  }

  const faq = parseFaqInput(faqRaw);
  if (!faq.ok) fieldErrors.schemaFaqJson = faq.error;

  if (Object.keys(fieldErrors).length > 0 || !faq.ok) {
    return {
      status: "error",
      message: "Bitte korrigiere die markierten Felder.",
      fieldErrors,
    };
  }

  // Empty textarea -> SQL NULL (Prisma.DbNull), not the JSON value `null`.
  const schemaFaqJson = faq.value
    ? (faq.value as unknown as Prisma.InputJsonObject)
    : Prisma.DbNull;

  try {
    await prisma.pageSetting.upsert({
      where: { slug },
      create: { slug, pageName, metaTitle, metaDescription, h1Heading, onlineCancelUrl: onlineCancelUrlValue, schemaFaqJson },
      update: { pageName, metaTitle, metaDescription, h1Heading, onlineCancelUrl: onlineCancelUrlValue, schemaFaqJson },
    });
  } catch (error) {
    console.error("[savePageSetting] database write failed", error);
    return {
      status: "error",
      message: "Speichern fehlgeschlagen — die Datenbank ist gerade nicht erreichbar. Bitte erneut versuchen.",
    };
  }

  // Purge only this page's cached query. { expire: 0 } = expire immediately
  // (no stale-while-revalidate), so the very next visitor gets fresh data.
  // In a Server Action, updateTag(tag) is the one-argument equivalent.
  revalidateTag(pageSettingTag(slug), { expire: 0 });
  // Also drop the rendered HTML of the page itself.
  revalidatePath(`/kuendigung/${slug}`);

  return { status: "success", message: "Gespeichert. Die Seite ist sofort aktualisiert." };
}
