import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/wohnen/mietkuendigung-muster");
  return buildPageMetadata("/wohnen/mietkuendigung-muster", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Mietkündigung Muster 2026 – Vorlage kostenlos",
    },
    description:
      override?.metaDescription?.trim() ||
      "Mietkündigung Muster: Aufbau, Schriftform und die 3-Werktage-Regel nach §§ 568/573c BGB. Kostenlose Vorlage als PDF – ohne Anmeldung, sofort nutzbar.",
    alternates: { canonical: "/wohnen/mietkuendigung-muster" },
  });
}

const faq = [
  {
    frage: "Muss die Mietkündigung schriftlich erfolgen?",
    antwort:
      "Ja. § 568 Abs. 1 BGB verlangt für die Kündigung eines Mietverhältnisses die Schriftform mit eigenhändiger Unterschrift — E-Mail oder WhatsApp reichen nicht aus.",
  },
  {
    frage: "Was bedeutet die 3-Werktage-Regel genau?",
    antwort:
      "Geht Ihre Kündigung spätestens am 3. Werktag eines Monats beim Vermieter zu, wird sie zum Ende des übernächsten Monats wirksam. Geht sie später zu, verschiebt sich alles um einen Monat.",
  },
  {
    frage: "Müssen alle Mieter unterschreiben, wenn mehrere im Vertrag stehen?",
    antwort:
      "Ja. Stehen mehrere Personen als Mieter im Mietvertrag (z. B. Ehepaare oder WGs), müssen grundsätzlich alle gemeinsam kündigen und das Schreiben unterschreiben — eine Kündigung nur einer Person reicht nicht aus.",
  },
  {
    frage: "Muss ich einen Grund für die Kündigung angeben?",
    antwort:
      "Nein, für die ordentliche Kündigung durch den Mieter ist keine Begründung erforderlich.",
  },
];

export default function MietkuendigungMusterPage() {
  return (
    <PageShell
      title="Mietkündigung Muster: Was wirklich rein muss"
      lead={
        <>
          Eine Mietkündigung ist inhaltlich einfach — die Fehler passieren
        meist bei der Form und beim Termin, nicht beim Text.
        </>
      }
      path="/wohnen/mietkuendigung-muster"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Schriftform nach § 568 BGB
      </h2>
      <p className="text-ink-700 mb-4">
        Wie bei der Arbeitskündigung gilt auch hier: Papier, eigenhändige
        Unterschrift, kein digitaler Ersatz. Stehen mehrere Personen im
        Mietvertrag, müssen alle unterschreiben.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Die 3-Werktage-Regel entscheidet über Ihren Termin
      </h2>
      <p className="text-ink-700 mb-4">
        Anders als im Arbeitsrecht zählt hier nicht die reine Kalenderzeit,
        sondern der 3. Werktag des Monats (§ 573c BGB) — Samstage zählen
        mit, Sonn- und Feiertage nicht. Verpassen Sie diesen Stichtag um
        auch nur einen Tag, verschiebt sich Ihr Auszugstermin um einen
        ganzen Monat.
      </p>

      <p className="text-ink-700 mb-4">
        Bei Geschäftsräumen gilt nicht der 3. Werktag des Monats, sondern
        der des Quartals (§ 580a BGB) — den Termin ermitteln Sie mit dem{" "}
        <Link href="/gewerbe/gewerbemietkuendigungsfrist-rechner" className="text-accent-700 underline">
            Gewerbemietvertrag Kündigungsfrist Rechner
          </Link>
        .
      </p>

      <div className="space-y-4 my-8">
        <ToolCta
          href="/wohnen/mietkuendigung-rechner"
          title="Mietkündigungsfrist berechnen"
          description="Finden Sie zuerst Ihren korrekten Kündigungstermin."
        />
        <ToolCta
          href="/wohnen/mietkuendigung-generator"
          title="Mietkündigung direkt erstellen"
          description="Formular ausfüllen, PDF im richtigen Format herunterladen."
        />
        <ToolCta
          href="/gewerbe/gewerbemietkuendigungsfrist-rechner"
          title="Gewerberäume statt Wohnung gekündigt?"
          description="Für Gewerbemietverträge gilt eine andere Frist zum Quartalsende (§ 580a BGB) — zum Gewerbemietvertrag Kündigungsfrist Rechner."
        />
      </div>

      <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
