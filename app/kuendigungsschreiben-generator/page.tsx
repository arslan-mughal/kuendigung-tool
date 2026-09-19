import type { Metadata } from "next";
import { Suspense } from "react";
import LetterGeneratorForm from "@/components/LetterGeneratorForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kündigungsschreiben erstellen — kostenlose Vorlage als PDF",
  description:
    "Erstellen Sie kostenlos Ihr Kündigungsschreiben als PDF — DIN 5008-Format, inklusive automatisch berechnetem Kündigungstermin.",
  alternates: { canonical: "/kuendigungsschreiben-generator" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsschreiben-Generator",
  url: `${siteConfig.url}/kuendigungsschreiben-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt ein formal korrektes Kündigungsschreiben als PDF im DIN 5008-Format.",
};

export default function KuendigungsschreibenGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Kündigungsschreiben erstellen
      </h1>
      <p className="text-slate-600 mb-8">
        Füllen Sie das Formular aus und laden Sie Ihr fertiges,
        rechtssicher formatiertes Kündigungsschreiben als PDF herunter.
      </p>
      <Suspense fallback={<p className="text-slate-500">Lädt…</p>}>
        <LetterGeneratorForm />
      </Suspense>
    </div>
  );
}
