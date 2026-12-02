import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";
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
      "Nein. Die Geringfügigkeit des Jobs (2026: 603-Euro-Grenze im Monatsdurchschnitt) hat keinen Einfluss auf die Kündigungsfrist. Es gelten dieselben Regeln wie bei jeder anderen Beschäftigung — es sei denn, der Arbeits- oder Tarifvertrag sieht ausdrücklich etwas anderes vor.",
  },
  {
    frage: "Muss die Kündigung auch beim Minijob schriftlich erfolgen?",
    antwort:
      "Ja. Die Schriftformpflicht nach § 623 BGB gilt unabhängig vom Beschäftigungsumfang — auch beim Minijob reicht eine mündliche oder per Messenger übermittelte Kündigung nicht aus.",
  },
  {
    frage: "Wie berechne ich den Kündigungstermin beim Minijob?",
    antwort:
      "Ausgangspunkt ist der Zugang der schriftlichen Kündigung. Ohne abweichende Vertragsregel gilt für Arbeitnehmer eine Frist von 4 Wochen zum 15. oder zum Ende eines Kalendermonats. Der Kündigungsfrist-Rechner ermittelt den konkreten Termin.",
  },
  {
    frage: "Kann im Minijob-Vertrag eine kürzere Frist stehen?",
    antwort:
      "Nur in engen Ausnahmefällen. Einzelvertraglich ist eine kürzere Frist als 4 Wochen grundsätzlich nur bei vorübergehender Aushilfe bis zu drei Monaten möglich. Beschäftigt der Arbeitgeber regelmäßig höchstens 20 Arbeitnehmer, kann er eine Frist von mindestens 4 Wochen ohne Bindung an den 15. oder Monatsende vereinbaren. Tarifverträge können abweichen; längere Fristen sind möglich, die Frist des Arbeitnehmers darf aber nicht länger sein als die des Arbeitgebers (§ 622 Abs. 4 bis 6 BGB).",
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
      title="Kündigungsfrist Minijob"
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
        zum Ende eines Kalendermonats — sofern Arbeits- oder Tarifvertrag
        nichts Abweichendes regeln. Eine einzelvertraglich kürzere Frist ist
        nur in den engen Fällen des § 622 Abs. 5 BGB möglich; bei höchstens
        20 regelmäßig beschäftigten Arbeitnehmern kann die Frist mindestens
        4 Wochen betragen, ohne an den 15. oder Monatsende gebunden zu sein.
      </p>

      <p className="text-ink-700 mb-4">
        Prüfen Sie daher zuerst Ihren Arbeitsvertrag auf eine abweichende
        Klausel — steht dort nichts Abweichendes, gilt die gesetzliche Frist
        wie bei jeder anderen Beschäftigung auch.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Kündigungsfrist Minijob: die Fälle im Überblick
      </h2>
      <div className="overflow-x-auto rounded-xl border border-ink-200">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Kündigungsfristen beim Minijob nach Situation</caption>
          <thead className="bg-ink-50">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Situation</th>
              <th scope="col" className="px-4 py-2 font-semibold">Regel</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Arbeitnehmer, keine Sonderregel</td><td className="px-4 py-2">4 Wochen zum 15. oder Monatsende (§ 622 Abs. 1 BGB)</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Vereinbarte Probezeit</td><td className="px-4 py-2">2 Wochen zu jedem Kalendertag, höchstens 6 Monate Probezeit</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Arbeitgeber</td><td className="px-4 py-2">Grundfrist 4 Wochen zum 15. oder Monatsende; ab 2 Jahren Betriebszugehörigkeit längere Stufen bis 7 Monate zum Monatsende</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Arbeits- oder Tarifvertrag</td><td className="px-4 py-2">Abweichende Klausel prüfen; sie kann den Termin verändern</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-ink-700 mb-4">
        <strong>Beispiel:</strong> Geht Ihre Kündigung am 20. Januar 2026 beim
        Arbeitgeber zu und gilt die gesetzliche Grundfrist, endet der Minijob
        frühestens am 28. Februar 2026. In einer vereinbarten Probezeit wäre
        bei Zugang am 10. März 2026 dagegen der 24. März 2026 möglich. Ihren
        eigenen Termin berechnen Sie mit dem{" "}
        <Link href="/arbeitsrecht/kuendigungsfrist-rechner" className="text-accent-700 underline">
          Kündigungsfrist-Rechner
        </Link>
        .
      </p>
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Drei Fehler beim Minijob
      </h2>
      <ul>
        <li>Per WhatsApp kündigen, obwohl § 623 BGB Schriftform verlangt.</li>
        <li>Die Verdienstgrenze mit einer kürzeren Kündigungsfrist verwechseln.</li>
        <li>Den Zugang nicht nachweisen und dadurch den gewünschten Termin verpassen.</li>
      </ul>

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
