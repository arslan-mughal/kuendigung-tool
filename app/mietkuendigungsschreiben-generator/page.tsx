import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import MietkuendigungsschreibenForm from "@/components/MietkuendigungsschreibenForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Mietkündigung erstellen — kostenlose Vorlage als PDF",
  description:
    "Erstellen Sie kostenlos Ihre Mietkündigung als PDF — DIN 5008-Format, inklusive automatisch berechnetem Kündigungstermin nach § 573c BGB.",
  alternates: { canonical: "/mietkuendigungsschreiben-generator" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mietkündigungsschreiben-Generator",
  url: `${siteConfig.url}/mietkuendigungsschreiben-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt eine formal korrekte Mietkündigung als PDF im DIN 5008-Format.",
};

const faq = [
  {
    frage: "Reicht eine Kündigung per E-Mail an den Vermieter?",
    antwort:
      "Nein. § 568 Abs. 1 BGB verlangt Schriftform mit eigenhändiger Unterschrift — genau wie bei der Arbeitskündigung.",
  },
  {
    frage: "Was, wenn wir zu zweit im Mietvertrag stehen?",
    antwort:
      "Dann müssen beide Mieter das Kündigungsschreiben unterschreiben. Eine Kündigung nur einer Person reicht rechtlich nicht aus.",
  },
];

export default function MietkuendigungsschreibenGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Mietkündigung erstellen
      </h1>
      <p className="text-ink-600 mb-8">
        Füllen Sie das Formular aus und laden Sie Ihre fertige,
        rechtssicher formatierte Mietkündigung als PDF herunter.
      </p>
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <MietkuendigungsschreibenForm />
      </Suspense>

      <div className="mt-12 max-w-2xl space-y-4 text-sm text-ink-700">
        <h2 className="text-lg font-semibold text-ink-900">
          Vor dem Absenden prüfen
        </h2>
        <p>
          Berechnen Sie zuerst Ihren korrekten Termin mit dem{" "}
          <Link href="/mietkuendigungsfristrechner" className="text-accent-700 underline">
            Mietkündigungsfristrechner
          </Link>{" "}
          — ein falsches Datum kann Ihre Kündigung um einen ganzen Monat
          verzögern.
        </p>
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
