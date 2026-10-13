import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import { Suspense } from "react";
import Link from "next/link";
import MietkuendigungsschreibenForm from "@/components/MietkuendigungsschreibenForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/wohnen/mietkuendigung-generator");
  return buildPageMetadata("/wohnen/mietkuendigung-generator", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Mietkündigung erstellen – kostenlose Vorlage (PDF, 2026)",
    },
    description:
      override?.metaDescription?.trim() ||
      "Mietkündigung kostenlos erstellen: korrekte Frist nach § 573c BGB, DIN-5008-PDF sofort zum Ausdrucken. Ohne Anmeldung, 100 % in Ihrem Browser – kein Konto nötig.",
    alternates: { canonical: "/wohnen/mietkuendigung-generator" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mietkündigungsschreiben-Generator",
  url: `${siteConfig.url}/wohnen/mietkuendigung-generator`,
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
    <PageShell
      title="Mietkündigung erstellen"
      lead={
        <>
          Füllen Sie das Formular aus und laden Sie Ihre fertige,
        rechtssicher formatierte Mietkündigung als PDF herunter.
        </>
      }
      path="/wohnen/mietkuendigung-generator"
      tool={
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <MietkuendigungsschreibenForm />
      </Suspense>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Vor dem Absenden prüfen
        </h2>
        <p>
          Berechnen Sie zuerst Ihren korrekten Termin mit dem{" "}
          <Link href="/wohnen/mietkuendigung-rechner" className="text-accent-700 underline">
            Mietkündigungsfristrechner
          </Link>{" "}
          — ein falsches Datum kann Ihre Kündigung um einen ganzen Monat
          verzögern. Für Geschäftsräume nutzen Sie stattdessen den{" "}
          <Link href="/gewerbe/gewerbemietkuendigungsfrist-rechner" className="text-accent-700 underline">
            Gewerbemietvertrag Kündigungsfrist Rechner
          </Link>
          , der Sie mit dem berechneten Termin zurück zu diesem Formular führt.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
