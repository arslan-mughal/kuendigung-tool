import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import MietfristRechnerForm from "@/components/MietfristRechnerForm";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/wohnen/mietkuendigung-rechner");
  return buildPageMetadata("/wohnen/mietkuendigung-rechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Mietkündigungsfrist berechnen (§ 573c BGB) – kostenlos",
    },
    description:
      override?.metaDescription?.trim() ||
      "Kündigungsfrist für Ihre Mietwohnung nach § 573c BGB berechnen: 3-Monats-Frist und 3-Werktage-Regel exakt ermitteln. Kostenlos, ohne Anmeldung, sofort im Browser.",
    alternates: { canonical: "/wohnen/mietkuendigung-rechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mietkündigungsfristrechner",
  url: `${siteConfig.url}/wohnen/mietkuendigung-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die gesetzliche Kündigungsfrist für Mieter nach § 573c BGB.",
};

const faq = [
  {
    frage: "Warum reicht die reine Kalenderrechnung hier nicht aus?",
    antwort:
      "Weil § 573c BGB nicht an eine feste Wochenzahl anknüpft, sondern an den 3. Werktag des Monats — Samstage zählen mit, Sonn- und bundesweite Feiertage nicht. Dieser Rechner berücksichtigt das automatisch, inklusive beweglicher Feiertage wie Ostern oder Christi Himmelfahrt.",
  },
  {
    frage: "Gilt diese Frist auch, wenn ich schon 10 Jahre in der Wohnung wohne?",
    antwort:
      "Ja — für Mieter bleibt die Frist unabhängig von der Wohndauer gleich. Nur beim Vermieter verlängert sie sich nach 5 und 8 Jahren.",
  },
  {
    frage: "Was, wenn meine Miete gerade erhöht wurde?",
    antwort:
      "Nach einer Mieterhöhung steht Ihnen unter Umständen ein Sonderkündigungsrecht mit kürzerer Frist zu (§ 561 BGB) — das bildet dieser Rechner aktuell nicht ab, prüfen Sie das im Einzelfall.",
  },
];

export default function MietkuendigungsfristrechnerPage() {
  return (
    <PageShell
      title="Mietkündigungsfrist berechnen"
      lead={
        <>
          Ermitteln Sie Ihren frühestmöglichen Kündigungstermin für Ihre
        Wohnung nach § 573c BGB — inklusive korrekter Berücksichtigung
        von Wochenenden und gesetzlichen Feiertagen.
        </>
      }
      path="/wohnen/mietkuendigung-rechner"
      toolLayout="column"
      tool={<MietfristRechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Die 3-Werktage-Regel einfach erklärt
        </h2>
        <p>
          Geht Ihre Kündigung spätestens am 3. Werktag eines Monats beim
          Vermieter zu, wirkt sie zum Ende des übernächsten Monats. Geht
          sie später zu, verschiebt sich der Termin um einen ganzen
          Monat — der Unterschied zwischen dem 3. und 4. Werktag kann Sie
          also einen kompletten Monat Miete kosten. Mehr dazu, inklusive
          der Schriftform-Pflicht, in unserem{" "}
          <Link href="/wohnen/mietkuendigung-muster" className="text-accent-700 underline">
            Mietkündigung-Ratgeber
          </Link>
          .
        </p>
        <p>
          Sie haben keine Wohnung, sondern Geschäftsräume gemietet? Dann
          gilt die Quartalsfrist nach § 580a BGB — berechnen Sie sie mit dem{" "}
          <Link href="/gewerbe/gewerbemietkuendigungsfrist-rechner" className="text-accent-700 underline">
            Gewerbemietvertrag Kündigungsfrist Rechner
          </Link>
          .
        </p>
      </div>

      <div className="mt-8">
        <ToolCta
          href="/gewerbe/gewerbemietkuendigungsfrist-rechner"
          title="Gewerbliche Räume gemietet?"
          description="Für Geschäftsräume gilt eine andere gesetzliche Frist zum Quartalsende (§ 580a BGB) — zum Gewerbemietvertrag Kündigungsfrist Rechner."
        />
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
