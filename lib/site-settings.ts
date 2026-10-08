import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

/** Purge this tag after saving /admin/settings. */
export const SITE_SETTINGS_TAG = "site-settings";

export interface SiteSettingsData {
  siteName: string;
  tagline: string;
  metaDescription: string;
  metaKeywords: string;
  contactEmail: string;
  googleAnalyticsId: string;
  googleSiteVerification: string;
}

const FALLBACK_SETTINGS: SiteSettingsData = {
  siteName: "MeinKündigungsschreiben",
  tagline: "Kündigen, richtig und rechtzeitig.",
  metaDescription:
    "Kündigungsfrist berechnen und kostenlos ein rechtssicher formatiertes Kündigungsschreiben als PDF erstellen.",
  metaKeywords:
    "Kündigungsschreiben, Kündigungsfrist, Kündigung Arbeitsvertrag, Mietkündigung",
  contactEmail: "",
  googleAnalyticsId: "",
  googleSiteVerification: "",
};

const select = {
  siteName: true,
  tagline: true,
  metaDescription: true,
  metaKeywords: true,
  contactEmail: true,
  googleAnalyticsId: true,
  googleSiteVerification: true,
} as const;

/**
 * Cached read of the singleton row (and lazy creation on a fresh database).
 * The root of every page calls this, so it must not cost a DB round-trip per
 * request. Errors are thrown out of the cached function so a failure is never
 * stored; the wrapper below turns them into the fallback.
 */
const loadSiteSettings = unstable_cache(
  async (): Promise<SiteSettingsData> => {
    const existing = await prisma.siteSettings.findUnique({
      where: { id: "singleton" },
      select,
    });
    if (existing) return existing;
    return prisma.siteSettings.create({ data: { id: "singleton" }, select });
  },
  ["site-settings"],
  { tags: [SITE_SETTINGS_TAG], revalidate: 3600 },
);

/**
 * Falls back to FALLBACK_SETTINGS if the database is unreachable — a DB
 * hiccup must degrade gracefully rather than take the whole site down.
 */
export async function getSiteSettings(): Promise<SiteSettingsData> {
  try {
    return await loadSiteSettings();
  } catch (error) {
    console.error("[getSiteSettings] falling back to defaults", error);
    return FALLBACK_SETTINGS;
  }
}
