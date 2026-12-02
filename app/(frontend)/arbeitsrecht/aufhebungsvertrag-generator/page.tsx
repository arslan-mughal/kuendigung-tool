import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import AufhebungsvertragForm from "@/components/AufhebungsvertragForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/aufhebungsvertrag-generator");
  return buildPageMetadata("/arbeitsrecht/aufhebungsvertrag-generator", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Aufhebungsvertrag erstellen 2026 – Entwurf kostenlos",
    },
    description:
      override?.metaDescription?.trim() ||
      "Aufhebungsvertrag als Entwurf erstellen: kostenlos online, ohne Anmeldung, PDF sofort. Inklusive Hinweis auf Sperrzeit-Risiko und fehlendes Widerrufsrecht.",
    alternates: { canonical: "/arbeitsrecht/aufhebungsvertrag-generator" },
  });
}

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
    frage: "Sollte die Abfindung im Entwurf stehen?",
    antwort:
      "Ja, wenn eine Abfindung vereinbart wird, gehören Bruttobetrag und Fälligkeit ausdrücklich in den Vertrag. Der Abfindungsrechner zeigt eine Verhandlungsorientierung, ersetzt aber keine Prüfung des Einzelfalls.",
  },
  {
    frage: "Was ist der größte Unterschied zur Kündigung?",
    antwort:
      "Ein Aufhebungsvertrag braucht die Zustimmung beider Seiten, während eine Kündigung einseitig erklärt wird. Dafür drohen beim Aufhebungsvertrag Nachteile beim Arbeitslosengeld (Sperrzeit), die eine ordentliche Kündigung nicht auslöst.",
  },
];

export default function AufhebungsvertragGeneratorPage() {
  return (
    <PageShell
      title="Aufhebungsvertrag erstellen"
      lead={
        <>
          Erstellen Sie einen Entwurf für eine einvernehmliche
        Vertragsbeendigung — als Verhandlungsgrundlage, nicht als
        unterschriftsfertigen Vertrag.
        </>
      }
      path="/arbeitsrecht/aufhebungsvertrag-generator"
      tool={
      <AufhebungsvertragForm />
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Bevor Sie einen Aufhebungsvertrag anbieten oder annehmen
        </h2>
        <p>
          Ein Aufhebungsvertrag kann bei der Agentur für Arbeit eine
          Sperrzeit beim Arbeitslosengeld von bis zu 12 Wochen auslösen —
          und anders als bei Verbraucherverträgen gibt es kein
          automatisches Widerrufsrecht. Ausführliches dazu in unserem{" "}
          <Link href="/aufhebungsvertrag-muster" className="text-accent-700 underline">
            Aufhebungsvertrag Muster
          </Link>
          . Die Höhe einer möglichen Abfindung können Sie vorher im{" "}
          <Link href="/arbeitsrecht/abfindungsrechner" className="text-accent-700 underline">
            Abfindungsrechner
          </Link>{" "}
          als Brutto-Orientierungswert vergleichen.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
