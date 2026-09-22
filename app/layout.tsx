import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { getSiteSettings } from "@/lib/site-settings";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: new URL(siteConfig.url),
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

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();

  return (
    <html lang="de">
      <body>
        {settings.googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${settings.googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${settings.googleAnalyticsId}');`}
            </Script>
          </>
        )}
        <div className="min-h-screen flex flex-col">
          <SiteHeader siteName={settings.siteName} />
          <main className="flex-1">{children}</main>
          <SiteFooter siteName={settings.siteName} tagline={settings.tagline} contactEmail={settings.contactEmail} />
        </div>
      </body>
    </html>
  );
}
