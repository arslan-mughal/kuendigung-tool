import { prisma } from "@/lib/prisma";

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

/**
 * Fetches (and lazily creates) the singleton settings row. Falls back to
 * FALLBACK_SETTINGS if the database is unreachable — this function is
 * called from the root layout on every single page, so a DB hiccup must
 * degrade gracefully rather than take the whole site down.
 */
export async function getSiteSettings(): Promise<SiteSettingsData> {
  try {
    const existing = await prisma.siteSettings.findUnique({
      where: { id: "singleton" },
    });
    if (existing) return existing;
    return await prisma.siteSettings.create({ data: { id: "singleton" } });
  } catch {
    return FALLBACK_SETTINGS;
  }
}
