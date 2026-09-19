import type { Metadata } from "next";
import AufhebungsvertragForm from "@/components/AufhebungsvertragForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Aufhebungsvertrag Muster erstellen — kostenloser Entwurf",
  description:
    "Kostenloser Aufhebungsvertrag-Entwurf als PDF — inklusive Hinweis auf das Sperrzeit-Risiko beim Arbeitslosengeld.",
  alternates: { canonical: "/aufhebungsvertrag-generator" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Aufhebungsvertrag-Generator",
  url: `${siteConfig.url}/aufhebungsvertrag-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt einen Entwurf für einen Aufhebungsvertrag zwischen Arbeitgeber und Arbeitnehmer als PDF.",
};

export default function AufhebungsvertragGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Aufhebungsvertrag erstellen
      </h1>
      <p className="text-slate-600 mb-8">
        Erstellen Sie einen Entwurf für eine einvernehmliche
        Vertragsbeendigung — als Verhandlungsgrundlage, nicht als
        unterschriftsfertigen Vertrag.
      </p>
      <AufhebungsvertragForm />
    </div>
  );
}
