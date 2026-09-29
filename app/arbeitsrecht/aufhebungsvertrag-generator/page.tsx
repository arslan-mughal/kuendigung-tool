import type { Metadata } from "next";
import Link from "next/link";
import AufhebungsvertragForm from "@/components/AufhebungsvertragForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Aufhebungsvertrag Muster erstellen — kostenloser Entwurf",
  description:
    "Kostenloser Aufhebungsvertrag-Entwurf als PDF — inklusive Hinweis auf das Sperrzeit-Risiko beim Arbeitslosengeld und fehlendem Widerrufsrecht.",
  alternates: { canonical: "/arbeitsrecht/aufhebungsvertrag-generator" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Aufhebungsvertrag-Generator",
  url: `${siteConfig.url}/arbeitsrecht/aufhebungsvertrag-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt einen Entwurf für einen Aufhebungsvertrag zwischen Arbeitgeber und Arbeitnehmer als PDF.",
};

const faq = [
  {
    frage: "Ist der erzeugte Entwurf schon ein gültiger Vertrag?",
    antwort:
      "Nein — dieser Generator erstellt eine Verhandlungsgrundlage. Ein Aufhebungsvertrag wird erst durch die Unterschrift beider Parteien wirksam, und Details wie Abfindungshöhe oder Freistellung werden meist noch verhandelt.",
  },
  {
    frage: "Was ist der größte Unterschied zur Kündigung?",
    antwort:
      "Ein Aufhebungsvertrag braucht die Zustimmung beider Seiten, während eine Kündigung einseitig erklärt wird. Dafür drohen beim Aufhebungsvertrag Nachteile beim Arbeitslosengeld (Sperrzeit), die eine ordentliche Kündigung nicht auslöst.",
  },
];

export default function AufhebungsvertragGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Aufhebungsvertrag erstellen
      </h1>
      <p className="text-ink-600 mb-8">
        Erstellen Sie einen Entwurf für eine einvernehmliche
        Vertragsbeendigung — als Verhandlungsgrundlage, nicht als
        unterschriftsfertigen Vertrag.
      </p>
      <AufhebungsvertragForm />

      <div className="mt-12 max-w-2xl space-y-4 text-sm text-ink-700">
        <h2 className="text-lg font-semibold text-ink-900">
          Bevor Sie einen Aufhebungsvertrag anbieten oder annehmen
        </h2>
        <p>
          Ein Aufhebungsvertrag kann bei der Agentur für Arbeit eine
          Sperrzeit beim Arbeitslosengeld von bis zu 12 Wochen auslösen —
          und anders als bei Verbraucherverträgen gibt es kein
          automatisches Widerrufsrecht. Ausführliches dazu in unserem{" "}
          <Link href="/aufhebungsvertrag-muster" className="text-accent-700 underline">
            Aufhebungsvertrag-Ratgeber
          </Link>
          .
        </p>
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
