import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";

export const metadata: Metadata = {
  title: "Mietkündigung Muster — was rein muss (kostenlose Vorlage)",
  description:
    "Mietkündigung Muster für Mieter: Aufbau, Schriftform-Pflicht und die 3-Werktage-Regel, die über Ihren Kündigungstermin entscheidet.",
  alternates: { canonical: "/wohnen/mietkuendigung-muster" },
};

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
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-ink-900 mb-4">
        Mietkündigung Muster: Was wirklich rein muss
      </h1>

      <p className="text-ink-700 mb-4">
        Eine Mietkündigung ist inhaltlich einfach — die Fehler passieren
        meist bei der Form und beim Termin, nicht beim Text.
      </p>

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
          href="/wohnen/gewerbemietvertrag-kuendigen"
          title="Gewerberäume statt Wohnung gekündigt?"
          description="Für Gewerbemietverträge gilt eine andere Frist zum Quartalsende (§ 580a BGB) — zum Gewerbemiete-Rechner."
        />
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
