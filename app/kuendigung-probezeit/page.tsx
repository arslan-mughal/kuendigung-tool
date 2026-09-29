import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";

export const metadata: Metadata = {
  title: "Kündigung in der Probezeit — Frist & Ablauf",
  description:
    "Kündigungsfrist in der Probezeit: 2 Wochen, kündbar an jedem Tag. So funktioniert die Kündigung während der Probezeit für Arbeitnehmer.",
  alternates: { canonical: "/kuendigung-probezeit" },
};

const faq = [
  {
    frage: "Wie lange ist die Kündigungsfrist in der Probezeit?",
    antwort:
      "Zwei Wochen — und das kündbar zu jedem beliebigen Kalendertag, nicht nur zum 15. oder Monatsende wie nach der Probezeit üblich (§ 622 Abs. 3 BGB).",
  },
  {
    frage: "Wie lange darf eine Probezeit maximal dauern?",
    antwort:
      "Bei regulären Arbeitsverhältnissen maximal 6 Monate (§ 622 Abs. 3 BGB). Bei Ausbildungsverhältnissen gilt eine eigene Regel: 1 bis 4 Monate (§ 20 BBiG).",
  },
  {
    frage: "Muss ich in der Probezeit einen Kündigungsgrund nennen?",
    antwort: "Nein, auch in der Probezeit ist keine Begründung erforderlich.",
  },
  {
    frage: "Gilt die 2-Wochen-Frist auch, wenn der Arbeitgeber kündigt?",
    antwort:
      "Ja, die verkürzte Probezeit-Frist gilt symmetrisch für Arbeitgeber und Arbeitnehmer.",
  },
];

export default function KuendigungProbezeitPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-ink-900 mb-4">
        Kündigung in der Probezeit
      </h1>

      <p className="text-ink-700 mb-4">
        Während einer vereinbarten Probezeit gilt eine deutlich kürzere
        Kündigungsfrist als danach — und eine wichtige Besonderheit beim
        Termin.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        2 Wochen, jeder Tag möglich
      </h2>
      <p className="text-ink-700 mb-4">
        Nach § 622 Abs. 3 BGB beträgt die Kündigungsfrist in der Probezeit nur
        2 Wochen. Anders als bei der regulären Kündigungsfrist ist sie nicht
        an den 15. oder das Monatsende gebunden — Sie können also an jedem
        beliebigen Tag kündigen, und die Kündigung wird exakt 2 Wochen später
        wirksam.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Wie lange darf die Probezeit sein?
      </h2>
      <p className="text-ink-700 mb-4">
        Bei regulären Arbeitsverhältnissen maximal 6 Monate. Danach gilt
        automatisch die reguläre gesetzliche Kündigungsfrist (4 Wochen zum
        15. oder Monatsende). Für Ausbildungsverhältnisse gelten eigene,
        kürzere Regeln nach dem Berufsbildungsgesetz.
      </p>

      <div className="space-y-4 my-8">
        <ToolCta
          href="/arbeitsrecht/kuendigungsfrist-rechner"
          title="Kündigungstermin berechnen"
          description="Direkt Ihren konkreten Kündigungstermin ermitteln."
        />
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben erstellen"
          description="Das berechnete Datum direkt in den Brief übernehmen."
        />
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
