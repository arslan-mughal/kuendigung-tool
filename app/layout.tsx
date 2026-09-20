import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Kündigungsschreiben & Kündigungsfrist berechnen | Kostenlos",
    template: "%s | " + siteConfig.name,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-200 bg-white text-xs text-slate-500">
            <div className="mx-auto max-w-3xl px-4 py-6 space-y-2">
              <p>
                Alle Angaben ohne Gewähr. Diese Seite bietet keine Rechtsberatung
                und ersetzt keine anwaltliche Beratung im Einzelfall.
              </p>
              <div className="flex gap-4">
                <a href="/kontakt" className="hover:text-blue-600 underline">
                  Kontakt
                </a>
                <a href="/impressum" className="hover:text-blue-600 underline">
                  Impressum
                </a>
                <a href="/datenschutz" className="hover:text-blue-600 underline">
                  Datenschutz
                </a>
              </div>
              <p>© {new Date().getFullYear()} {siteConfig.name}</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
