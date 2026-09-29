import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";

export const metadata: Metadata = {
  title: "Kündigungsfrist Minijob — gilt eine andere Regel?",
  description:
    "Kündigungsfrist beim Minijob: Es gelten grundsätzlich dieselben Regeln wie bei regulärer Beschäftigung — kein Sonderrecht wegen der Geringfügigkeit.",
  alternates: { canonical: "/kuendigung-minijob" },
};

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
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-ink-900 mb-4">
        Kündigungsfrist beim Minijob
      </h1>

      <p className="text-ink-700 mb-4">
        Ein weit verbreitetes Missverständnis: Weil ein Minijob geringfügig
        ist, müsste auch die Kündigungsfrist kürzer sein. Das stimmt so
        nicht.
      </p>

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
  );
}
