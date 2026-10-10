"use client";

import { usePathname } from "next/navigation";
import { DocumentIcon } from "@/components/icons";
import { AdConsentLink } from "@/components/ads/AdConsentBanner";

interface Props {
  siteName: string;
  tagline: string;
  contactEmail: string;
  /** Show the "Werbe-Einstellungen" link (ads with consent are active). */
  adsConsent?: boolean;
}

export default function SiteFooter({ siteName, tagline, contactEmail, adsConsent = false }: Props) {
  const pathname = usePathname();
  const locale: "de" | "en" = pathname.startsWith("/en") ? "en" : "de";

  if (locale === "en") {
    return (
      <footer className="border-t border-ink-200 bg-paper-dark text-xs text-ink-500">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-ink-900 mb-1">{siteName}</p>
            <p className="text-ink-600 mb-3">
              Free tools for ending a German employment contract, correctly.
            </p>
            <p>
              Provided without guarantee. This site does not offer legal
              advice and does not replace consultation with a lawyer for
              your specific situation.
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 font-semibold text-ink-800 mb-2">
              <DocumentIcon size={14} />
              Employment
            </p>
            <ul className="space-y-1">
              <li><a href="/en/notice-period-calculator" className="hover:text-accent-700">Notice Period Calculator</a></li>
              <li><a href="/en/resignation-letter-generator" className="hover:text-accent-700">Resignation Letter Generator</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-ink-800 mb-2">Legal (German only)</p>
            <ul className="space-y-1">
              <li><a href="/kontakt" className="hover:text-accent-700">Contact</a></li>
              <li><a href="/impressum" className="hover:text-accent-700">Legal Notice (Impressum)</a></li>
              <li><a href="/datenschutz" className="hover:text-accent-700">Privacy Policy (Datenschutz)</a></li>
            </ul>
            {contactEmail && <p className="mt-2">{contactEmail}</p>}
          </div>
        </div>
        <div className="border-t border-ink-200">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <p>© {new Date().getFullYear()} {siteName}</p>
            <p>Made in Germany</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-ink-200 bg-paper-dark text-xs text-ink-500">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-4">
        <div className="sm:col-span-1">
          <p className="font-semibold text-ink-900 mb-1">{siteName}</p>
          <p className="text-ink-600 mb-3">{tagline}</p>
          <p>
            Alle Angaben ohne Gewähr. Diese Seite bietet keine
            Rechtsberatung und ersetzt keine anwaltliche Beratung im
            Einzelfall.
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 font-semibold text-ink-800 mb-2">
            <DocumentIcon size={14} />
            Arbeitsvertrag
          </p>
          <ul className="space-y-1">
            <li><a href="/arbeitsrecht/kuendigungsfrist-rechner" className="hover:text-accent-700">Kündigungsfristrechner</a></li>
            <li><a href="/arbeitsrecht/kuendigungsschreiben-generator" className="hover:text-accent-700">Kündigungsschreiben</a></li>
            <li><a href="/arbeitsrecht/aufhebungsvertrag-generator" className="hover:text-accent-700">Aufhebungsvertrag</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-ink-800 mb-2">Miete &amp; Gehalt</p>
          <ul className="space-y-1">
            <li><a href="/wohnen/mietkuendigung-rechner" className="hover:text-accent-700">Mietkündigungsfristrechner</a></li>
            <li><a href="/wohnen/mietkuendigung-generator" className="hover:text-accent-700">Mietkündigung</a></li>
            <li><a href="/wohnen/gewerbemietvertrag-kuendigen" className="hover:text-accent-700">Gewerbemietvertrag Kündigungsfrist Rechner</a></li>
            <li><a href="/arbeitsrecht/stundenlohn-rechner" className="hover:text-accent-700">Stundenlohnrechner</a></li>
            <li><a href="/arbeitsrecht/ueberstunden-rechner" className="hover:text-accent-700">Überstundenrechner</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-ink-800 mb-2">Rechtliches</p>
          <ul className="space-y-1">
            <li><a href="/blog" className="hover:text-accent-700">Blog</a></li>
            <li><a href="/kontakt" className="hover:text-accent-700">Kontakt</a></li>
            <li><a href="/impressum" className="hover:text-accent-700">Impressum</a></li>
            <li><a href="/datenschutz" className="hover:text-accent-700">Datenschutz</a></li>
          </ul>
          {contactEmail && <p className="mt-2">{contactEmail}</p>}
        </div>
      </div>
      <div className="border-t border-ink-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <p>© {new Date().getFullYear()} {siteName}</p>
          <p className="flex items-center gap-4">
            {adsConsent ? <AdConsentLink className="underline hover:text-accent-700" /> : null}
            <span>Gemacht in Deutschland</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
