import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/kuendigung-minijob");
  return buildPageMetadata("/kuendigung-minijob", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kündigungsfrist Minijob 2026 – was wirklich gilt",
    },
    description:
      override?.metaDescription?.trim() ||
      "Kündigungsfrist beim Minijob: Welche Fristen wirklich gelten und ob es Sonderregeln gibt. Ratgeber 2026 für geringfügig Beschäftigte – kostenlos erklärt.",
    alternates: { canonical: "/kuendigung-minijob" },
  });
}

const faq = [
  {
    frage: "Gilt für Minijobber eine kürzere Kündigungsfrist?",
    antwort:
      "Nein. Die Geringfügigkeit des Jobs (450/538-Euro-Grenze) hat keinen Einfluss auf die Kündigungsfrist. Es gelten dieselben Regeln wie bei jeder anderen Beschäftigung — es sei denn, der Arbeits- oder Tarifvertrag sieht ausdrücklich etwas anderes vor.",
  },
  {
    frage: "Muss die Kündigung auch beim Minijob schriftlich erfolgen?",
    antwort:
      "Ja. Die Schriftformpflicht nach § 623 BGB gilt unabhängig vom Beschäftigungsumfang — auch beim Minijob reicht eine mündliche oder per Messenger übermittelte Kündigung nicht aus.",
  },
  {
    frage: "Gibt es beim Minijob eine Probezeit-Sonderregel?",
    antwort:
      "Auch hier gelten die allgemeinen Regeln: Ist eine Probezeit vereinbart (maximal 6 Monate), beträgt die Kündigungsfrist in dieser Zeit 2 Wochen, kündbar zu jedem Tag.",
  },
];

export default function KuendigungMinijobPage() {
  return (
    <PageShell
      title="Kündigungsfrist beim Minijob"
      lead={
        <>
          Ein weit verbreitetes Missverständnis: Weil ein Minijob geringfügig
        ist, müsste auch die Kündigungsfrist kürzer sein. Das stimmt so
        nicht.
        </>
      }
      path="/kuendigung-minijob"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Gleiche Regeln wie bei regulärer Beschäftigung
      </h2>
      <p className="text-ink-700 mb-4">
        § 622 BGB unterscheidet nicht nach Arbeitsumfang oder Verdiensthöhe.
        Für Minijobber gilt daher grundsätzlich dieselbe gesetzliche
        Grundfrist wie für jeden anderen Arbeitnehmer: 4 Wochen zum 15. oder
        zum Ende eines Kalendermonats — sofern der Arbeitsvertrag nichts
        anderes regelt. Manche Arbeitsverträge für Minijobs vereinbaren
        individuell kürzere Fristen; das ist zulässig, muss aber ausdrücklich
        im Vertrag stehen.
      </p>

      <p className="text-ink-700 mb-4">
        Prüfen Sie daher zuerst Ihren Arbeitsvertrag auf eine abweichende
        Klausel — steht dort nichts Abweichendes, gilt die gesetzliche Frist
        wie bei jeder anderen Beschäftigung auch.
      </p>

      <div className="space-y-4 my-8">
        <ToolCta
          href="/arbeitsrecht/kuendigungsfrist-rechner"
          title="Kündigungsfrist berechnen"
          description="Ermitteln Sie Ihren konkreten Kündigungstermin."
        />
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben erstellen"
          description="Formal korrektes PDF für Ihren Minijob-Vertrag."
        />
      </div>

      <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
