"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { getStaticPageDef } from "@/lib/static-pages";
import { staticPageSettingTag } from "@/lib/static-page-settings";

export type StaticPageField = "metaTitle" | "metaDescription";

export type StaticPageFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<StaticPageField, string>>;
};

const LIMITS = { metaTitle: 120, metaDescription: 320 } as const;

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Save the SEO override of one existing page (keyed by URL path).
 * Both fields empty = remove the override, the code default applies again.
 *
 * Usable with useActionState(saveStaticPageSetting, { status: "idle" }).
 */
export async function saveStaticPageSetting(
  _prevState: StaticPageFormState,
  formData: FormData,
): Promise<StaticPageFormState> {
  // Server Actions are public POST endpoints: authenticate every call.
  await requireAdmin();

  // Only registered paths may be written; never trust the hidden input.
  const path = readText(formData, "path");
  if (!getStaticPageDef(path)) {
    return { status: "error", message: "Unbekannte Seite." };
  }

  const metaTitle = readText(formData, "metaTitle");
  const metaDescription = readText(formData, "metaDescription");

  const fieldErrors: StaticPageFormState["fieldErrors"] = {};
  for (const [field, value] of [
    ["metaTitle", metaTitle],
    ["metaDescription", metaDescription],
  ] as const) {
    if (value.length > LIMITS[field]) {
      fieldErrors[field] = `Maximal ${LIMITS[field]} Zeichen.`;
    }
  }
  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Bitte korrigiere die markierten Felder.",
      fieldErrors,
    };
  }

  const isReset = !metaTitle && !metaDescription;

  try {
    if (isReset) {
      await prisma.staticPageSetting.deleteMany({ where: { path } });
    } else {
      await prisma.staticPageSetting.upsert({
        where: { path },
        create: {
          path,
          metaTitle: metaTitle || null,
          metaDescription: metaDescription || null,
        },
        update: {
          metaTitle: metaTitle || null,
          metaDescription: metaDescription || null,
        },
      });
    }
  } catch (error) {
    console.error("[saveStaticPageSetting] database write failed", error);
    return {
      status: "error",
      message: "Speichern fehlgeschlagen — die Datenbank ist gerade nicht erreichbar. Bitte erneut versuchen.",
    };
  }

  // Purge this page's cached override, then the rendered HTML of the page.
  revalidateTag(staticPageSettingTag(path), { expire: 0 });
  revalidatePath(path);

  return {
    status: "success",
    message: isReset
      ? "Zurückgesetzt. Die Seite verwendet wieder die Standardwerte."
      : "Gespeichert. Die Seite ist sofort aktualisiert.",
  };
}
