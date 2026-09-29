import type { Metadata } from "next";
import StundenlohnRechnerForm from "@/components/StundenlohnRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Stundenlohn berechnen — Monatsgehalt umrechnen (kostenlos)",
  description:
    "Kostenloser Stundenlohnrechner: Monatsgehalt in Stundenlohn umrechnen oder umgekehrt — inklusive Mindestlohn-Vergleich.",
  alternates: { canonical: "/arbeitsrecht/stundenlohn-rechner" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Stundenlohnrechner",
  url: `${siteConfig.url}/arbeitsrecht/stundenlohn-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description: "Rechnet Monatsgehalt in Stundenlohn um und umgekehrt.",
};

const faq = [
  {
    frage: "Wie wird aus dem Monatsgehalt der Stundenlohn berechnet?",
    antwort:
      "Monatsgehalt geteilt durch (Wochenstunden × 4,33) — 4,33 Wochen ist der gängige Durchschnittswert für einen Monat (52 Wochen / 12 Monate) in deutschen Gehaltsrechnern.",
  },
  {
    frage: "Bezieht sich das Ergebnis auf brutto oder netto?",
    antwort:
      "Auf brutto. Für den Vergleich mit dem gesetzlichen Mindestlohn ist das auch der richtige Wert — der Mindestlohn ist ein Bruttostundenlohn.",
  },
  {
    frage: "Wie hoch ist der aktuelle gesetzliche Mindestlohn?",
    antwort:
      "13,90 Euro brutto pro Stunde seit dem 1. Januar 2026, mit einer weiteren Erhöhung auf 14,60 Euro zum 1. Januar 2027 (Fünfte Mindestlohnanpassungsverordnung).",
  },
];

export default function StundenlohnrechnerPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Stundenlohn berechnen
      </h1>
      <p className="text-ink-600 mb-8">
        Rechnen Sie Ihr Monatsgehalt in einen Stundenlohn um — oder
        umgekehrt — und sehen Sie sofort, ob Sie über dem gesetzlichen
        Mindestlohn liegen.
      </p>
      <StundenlohnRechnerForm />

      <div className="mt-12 space-y-4 text-sm text-ink-700">
        <h2 className="text-lg font-semibold text-ink-900">
          Warum die Umrechnung nicht ganz trivial ist
        </h2>
        <p>
          Ein Monat hat nicht exakt 4 Wochen — im Schnitt sind es 4,33
          (52 Wochen geteilt durch 12 Monate). Wer einfach durch 4 teilt,
          überschätzt seinen Stundenlohn um rund 8 %.
        </p>
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
