import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  ADS_CONFIG_TAG,
  isAdFormat,
  type AdsConfig,
  type PlacementConfig,
  DISABLED_ADS,
} from "@/lib/ads-shared";

export * from "@/lib/ads-shared";

/** Uncached read, used by the admin page. */
export async function readAdsConfig(): Promise<AdsConfig> {
  const [settings, placements] = await Promise.all([
    prisma.adSettings.findUnique({ where: { id: "singleton" } }),
    prisma.adPlacement.findMany(),
  ]);
  const map: Record<string, PlacementConfig> = {};
  for (const row of placements) {
    map[row.key] = { enabled: row.enabled, slotId: row.slotId, format: isAdFormat(row.format) ? row.format : "auto" };
  }
  return {
    enabled: settings?.enabled ?? false,
    publisherId: settings?.publisherId ?? "",
    consentRequired: settings?.consentRequired ?? true,
    adsTxtExtra: settings?.adsTxtExtra ?? "",
    placements: map,
  };
}

const loadAdsConfig = unstable_cache(readAdsConfig, ["ads-config"], { tags: [ADS_CONFIG_TAG], revalidate: 3600 });

/** Cached read for the public site. Any failure means "no ads", never a broken page. */
export async function getAdsConfig(): Promise<AdsConfig> {
  try {
    return await loadAdsConfig();
  } catch (error) {
    console.error("[getAdsConfig] ads disabled because of an error", error);
    return DISABLED_ADS;
  }
}

