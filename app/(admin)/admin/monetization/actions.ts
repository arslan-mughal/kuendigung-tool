"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { AD_PLACEMENTS, ADS_CONFIG_TAG, PUBLISHER_ID_RE, SLOT_ID_RE, isAdFormat } from "@/lib/ads";

export interface MonetizationState {
  status: "idle" | "success" | "error";
  message?: string;
  /** Keys: "publisherId", "adsTxtExtra" or "slot:<placement key>". */
  fieldErrors?: Record<string, string>;
}

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveMonetization(_prev: MonetizationState, formData: FormData): Promise<MonetizationState> {
  await requireAdmin();

  const enabled = formData.get("enabled") === "on";
  const consentRequired = formData.get("consentRequired") === "on";
  let publisherId = text(formData, "publisherId");
  const adsTxtExtra = String(formData.get("adsTxtExtra") ?? "").replace(/\r\n/g, "\n").trim();

  // Accept a pasted "pub-123" or the whole <script ...client=ca-pub-123> snippet.
  const pasted = /(?:ca-)?pub-\d{10,20}/.exec(publisherId);
  if (pasted) publisherId = pasted[0].startsWith("ca-") ? pasted[0] : `ca-${pasted[0]}`;

  const errors: Record<string, string> = {};
  if (publisherId && !PUBLISHER_ID_RE.test(publisherId)) {
    errors.publisherId = "Ungültige Publisher-ID. Erwartet wird z. B. ca-pub-1234567890123456.";
  }
  if (enabled && !publisherId) errors.publisherId = "Zum Aktivieren wird die Publisher-ID benötigt.";
  if (adsTxtExtra.length > 5000) errors.adsTxtExtra = "Maximal 5000 Zeichen.";

  const placements = AD_PLACEMENTS.map((def) => {
    const slotRaw = text(formData, `slot:${def.key}`);
    // Accept a pasted data-ad-slot="123" snippet too.
    const slotId = /\d{6,20}/.exec(slotRaw)?.[0] ?? slotRaw;
    const formatRaw = text(formData, `format:${def.key}`);
    const format = isAdFormat(formatRaw) ? formatRaw : "auto";
    const on = formData.get(`enabled:${def.key}`) === "on";
    if (slotId && !SLOT_ID_RE.test(slotId)) {
      errors[`slot:${def.key}`] = "Die Anzeigenblock-ID besteht nur aus Ziffern (6 bis 20).";
    } else if (on && !slotId) {
      errors[`slot:${def.key}`] = "Zum Aktivieren wird die Anzeigenblock-ID benötigt.";
    }
    return { key: def.key, enabled: on, slotId, format };
  });

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Bitte die markierten Felder prüfen.", fieldErrors: errors };
  }

  try {
    await prisma.$transaction([
      prisma.adSettings.upsert({
        where: { id: "singleton" },
        create: { id: "singleton", enabled, publisherId, consentRequired, adsTxtExtra },
        update: { enabled, publisherId, consentRequired, adsTxtExtra },
      }),
      ...placements.map((placement) =>
        prisma.adPlacement.upsert({
          where: { key: placement.key },
          create: placement,
          update: { enabled: placement.enabled, slotId: placement.slotId, format: placement.format },
        }),
      ),
    ]);
  } catch (error) {
    console.error("[saveMonetization] database write failed", error);
    return { status: "error", message: "Speichern fehlgeschlagen. Die Datenbank ist gerade nicht erreichbar." };
  }

  revalidateTag(ADS_CONFIG_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  return { status: "success", message: "Gespeichert. Die Werbeeinstellungen sind live." };
}
