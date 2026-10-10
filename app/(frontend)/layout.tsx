import type { Metadata } from "next";
import Script from "next/script";
import { siteConfig } from "@/lib/site-config";
import { getSiteSettings } from "@/lib/site-settings";
import { serializeJsonLd } from "@/lib/json-ld";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AdsRoot from "@/components/ads/AdsRoot";
import { adsActive, getAdsConfig } from "@/lib/ads";

/** GA measurement IDs look like G-XXXXXXXXXX; refuse anything else. */
const GA_ID_PATTERN = /^[A-Za-z0-9-]{3,40}$/;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: {
      default: `Kündigungsschreiben & Kündigungsfrist berechnen | Kostenlos`,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.metaDescription,
    keywords: settings.metaKeywords
      ? settings.metaKeywords.split(",").map((k) => k.trim())
      : undefined,
    alternates: { canonical: "/" },
    verification: settings.googleSiteVerification
      ? { google: settings.googleSiteVerification }
      : undefined,
  };
}

export default async function FrontendLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [settings, adsConfig] = await Promise.all([getSiteSettings(), getAdsConfig()]);
  const gaId = GA_ID_PATTERN.test(settings.googleAnalyticsId)
    ? settings.googleAnalyticsId
    : null;

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: settings.siteName,
    url: siteConfig.url,
    description: settings.metaDescription,
    inLanguage: ["de-DE", "en"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
      />
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');`}
          </Script>
        </>
      )}
      <AdsRoot />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Zum Inhalt springen
      </a>
      <div className="min-h-screen flex flex-col">
        <SiteHeader siteName={settings.siteName} />
        <main id="main-content" className="flex-1">{children}</main>
        <SiteFooter
          siteName={settings.siteName}
          tagline={settings.tagline}
          contactEmail={settings.contactEmail}
          adsConsent={adsActive(adsConfig) && adsConfig.consentRequired}
        />
      </div>
    </>
  );
}
