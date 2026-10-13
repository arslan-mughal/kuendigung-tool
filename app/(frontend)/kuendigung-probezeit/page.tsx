import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/kuendigung-probezeit");
  return buildPageMetadata("/kuendigung-probezeit", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kündigung in der Probezeit 2026 – Frist & Ablauf",
    },
    description:
      override?.metaDescription?.trim() ||
      "Kündigung in der Probezeit: 2-Wochen-Frist, an jedem Tag kündbar, Form und Ablauf erklärt. Ratgeber für Arbeitnehmer – kostenlos, mit Rechtsgrundlage.",
    alternates: { canonical: "/kuendigung-probezeit" },
  });
}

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
    <PageShell
      title="Kündigung in der Probezeit"
      lead={
        <>
          Während einer vereinbarten Probezeit gilt eine deutlich kürzere
        Kündigungsfrist als danach — und eine wichtige Besonderheit beim
        Termin.
        </>
      }
      path="/kuendigung-probezeit"
    >
      <div className="page-prose page-prose--flush">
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
    </PageShell>
  );
}
