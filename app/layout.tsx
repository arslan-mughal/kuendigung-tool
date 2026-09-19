import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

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
          <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
              <a href="/" className="font-semibold text-slate-900">
                Mein<span className="text-blue-600">Kündigungsschreiben</span>.de
              </a>
              <nav className="flex gap-4 text-sm text-slate-600">
                <a href="/kuendigungsfristrechner" className="hover:text-blue-600">
                  Fristrechner
                </a>
                <a href="/kuendigungsschreiben-generator" className="hover:text-blue-600">
                  Kündigungsschreiben
                </a>
                <a href="/aufhebungsvertrag-generator" className="hover:text-blue-600">
                  Aufhebungsvertrag
                </a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-slate-200 bg-white text-xs text-slate-500">
            <div className="mx-auto max-w-3xl px-4 py-6 space-y-2">
              <p>
                Alle Angaben ohne Gewähr. Diese Seite bietet keine Rechtsberatung
                und ersetzt keine anwaltliche Beratung im Einzelfall.
              </p>
              <div className="flex gap-4">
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
