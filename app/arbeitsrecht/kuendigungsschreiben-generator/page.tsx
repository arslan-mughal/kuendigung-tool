import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import LetterGeneratorForm from "@/components/LetterGeneratorForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kündigungsschreiben erstellen — kostenlose Vorlage als PDF",
  description:
    "Erstellen Sie kostenlos Ihr Kündigungsschreiben als PDF — DIN 5008-Format, inklusive automatisch berechnetem Kündigungstermin. Für Arbeitnehmer, auch fristlos.",
  alternates: {
    canonical: "/arbeitsrecht/kuendigungsschreiben-generator",
    languages: {
      de: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
      en: `${siteConfig.url}/en/resignation-letter-generator`,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsschreiben-Generator",
  url: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt ein formal korrektes Kündigungsschreiben als PDF im DIN 5008-Format.",
};

const faq = [
  {
    frage: "Ist das erzeugte Kündigungsschreiben rechtsgültig?",
    antwort:
      "Der Generator erstellt ein formal korrektes Schreiben nach DIN 5008. Rechtsgültig wird es erst durch Ihre eigenhändige Unterschrift auf dem Ausdruck — eine digitale Kündigung reicht nach § 623 BGB nicht aus.",
  },
  {
    frage: "Muss ich einen Kündigungsgrund im Schreiben nennen?",
    antwort:
      "Nein. Für eine ordentliche Kündigung durch den Arbeitnehmer ist keine Begründung erforderlich — der Generator lässt dieses Feld deshalb bewusst weg.",
  },
  {
    frage: "Woher weiß ich, welches Datum ich als Kündigungstermin eintragen soll?",
    antwort:
      "Nutzen Sie zuerst den Kündigungsfristrechner — das Ergebnis lässt sich per Klick direkt in dieses Formular übernehmen.",
  },
];

export default function KuendigungsschreibenGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Kündigungsschreiben erstellen
      </h1>
      <p className="text-ink-600 mb-8">
        Füllen Sie das Formular aus und laden Sie Ihr fertiges,
        rechtssicher formatiertes Kündigungsschreiben als PDF herunter —
        wahlweise als ordentliche oder fristlose Kündigung.
      </p>
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <LetterGeneratorForm />
      </Suspense>

      <div className="mt-12 max-w-2xl space-y-4 text-sm text-ink-700">
        <h2 className="text-lg font-semibold text-ink-900">
          Was ein Kündigungsschreiben braucht
        </h2>
        <p>
          Formal reicht ein knapper Text: Absender, Empfänger, Datum, eine
          eindeutige Kündigungserklärung mit Termin und Ihre eigenhändige
          Unterschrift. Details zu Aufbau und der wichtigen
          Schriftform-Regel finden Sie in unserem{" "}
          <Link href="/arbeitsrecht/kuendigungsschreiben-muster" className="text-accent-700 underline">
            Kündigungsschreiben-Muster-Ratgeber
          </Link>
          .
        </p>
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
