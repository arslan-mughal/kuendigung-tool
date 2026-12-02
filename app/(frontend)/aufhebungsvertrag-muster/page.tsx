import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/aufhebungsvertrag-muster");
  return buildPageMetadata("/aufhebungsvertrag-muster", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Aufhebungsvertrag Muster 2026 – Abfindung & Sperrzeit",
    },
    description:
      override?.metaDescription?.trim() ||
      "Aufhebungsvertrag Muster für Arbeitnehmer: Inhalte, Abfindung, Arbeitslosengeld und Sperrzeit-Risiko erklärt. Mit Checkliste und kostenlosem Entwurf.",
    alternates: { canonical: "/aufhebungsvertrag-muster" },
  });
}

const faq = [
  {
    frage: "Muss ich einen Aufhebungsvertrag unterschreiben?",
    antwort:
      "Nein, ein Aufhebungsvertrag ist immer freiwillig. Anders als bei einer Kündigung müssen beide Seiten zustimmen — Sie können einen Vorschlag ablehnen oder Änderungen verhandeln.",
  },
  {
    frage: "Droht mir eine Sperrzeit beim Arbeitslosengeld?",
    antwort:
      "Möglich: Die Agentur für Arbeit kann bei einem Aufhebungsvertrag eine Sperrzeit von grundsätzlich 12 Wochen verhängen (§ 159 SGB III), wenn kein wichtiger Grund für die Mitwirkung an der Beendigung vorlag; die Anspruchsdauer kann sich zusätzlich um mindestens ein Viertel verkürzen. Ein wichtiger Grund kann vorliegen, wenn eine betriebs- oder personenbedingte Arbeitgeberkündigung zum selben oder früheren Zeitpunkt konkret drohte, die ordentliche Kündigungsfrist eingehalten wird und die Abfindung höchstens 0,5 Monatsgehälter je Beschäftigungsjahr beträgt. Alle Umstände sollten dokumentiert sein — eine Garantie gibt es nicht.",
  },
  {
    frage: "Kann ich einen unterschriebenen Aufhebungsvertrag widerrufen?",
    antwort:
      "Grundsätzlich nein. Anders als bei vielen Verbraucherverträgen gibt es keine automatische gesetzliche Bedenkzeit. Das Bundesarbeitsgericht hat lediglich entschieden, dass ein Aufhebungsvertrag unwirksam sein kann, wenn er unter unfairen Umständen erzwungen wurde (z. B. massiver Druck in einer Ausnahmesituation).",
  },
  {
    frage: "Was sollte ein Aufhebungsvertrag für Arbeitnehmer regeln?",
    antwort:
      "Mindestens Beendigungsdatum, Abfindung und Fälligkeit, Freistellung, Resturlaub, Überstunden, Zeugnis, Rückgabe von Arbeitsmitteln, betriebliche Altersversorgung und eine klare Ausgleichsklausel. Offene Punkte sollten nicht mündlich neben dem Vertrag stehen bleiben.",
  },
  {
    frage: "Wie hoch sollte die Abfindung im Aufhebungsvertrag sein?",
    antwort:
      "Es gibt keinen allgemeinen gesetzlichen Betrag. Als Verhandlungsorientierung dient häufig die Faustformel 0,5 Bruttomonatsgehälter je Beschäftigungsjahr; Prozessrisiko, Kündigungsfrist, Alter, Betriebszugehörigkeit und Sozialplan können den Faktor verändern.",
  },
  {
    frage: "Bekomme ich automatisch eine Abfindung?",
    antwort:
      "Nein, ein gesetzlicher Anspruch auf Abfindung besteht bei einem Aufhebungsvertrag nicht automatisch. Die Höhe ist reine Verhandlungssache zwischen den Parteien.",
  },
];

export default function AufhebungsvertragMusterPage() {
  return (
    <PageShell
      title="Aufhebungsvertrag Muster"
      lead={
        <>
          Ein Aufhebungsvertrag beendet das Arbeitsverhältnis einvernehmlich.
        Für Arbeitnehmer sind Beendigungsdatum, Abfindung und die Folgen für
        das Arbeitslosengeld die entscheidenden Punkte — hier finden Sie
        Muster-Aufbau, Checkliste und Risiken an einem Ort.
        </>
      }
      path="/aufhebungsvertrag-muster"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Aufhebungsvertrag Arbeitnehmer: Was hineingehört
      </h2>
      <p className="text-ink-700 mb-4">
        Ein brauchbares Muster ist mehr als ein Satz zur Beendigung. Prüfen
        Sie jeden Punkt, bevor Sie unterschreiben:
      </p>
      <div className="overflow-x-auto rounded-xl border border-ink-200">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Checkliste für einen Aufhebungsvertrag</caption>
          <thead className="bg-ink-50">
            <tr>
              <th scope="col" className="px-4 py-2 font-semibold">Regelung</th>
              <th scope="col" className="px-4 py-2 font-semibold">Darauf achten</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Beendigung</td><td className="px-4 py-2">Genaues Datum und Anlass klar benennen; Schriftform mit beiden Unterschriften (§ 623 BGB)</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Abfindung</td><td className="px-4 py-2">Bruttobetrag, Fälligkeit und Vererblichkeit prüfen</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Freistellung</td><td className="px-4 py-2">Widerruflich oder unwiderruflich; Anrechnung von Urlaub und Zwischenverdienst</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Resturlaub und Überstunden</td><td className="px-4 py-2">Nehmen, abgelten oder ausdrücklich erledigt erklären</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Zeugnis</td><td className="px-4 py-2">Qualifiziertes Zeugnis und Bewertungsformel vereinbaren</td></tr>
            <tr className="border-t border-ink-200"><td className="px-4 py-2">Ausgleichsklausel</td><td className="px-4 py-2">Nicht versehentlich offene Ansprüche mit erledigen</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Aufhebungsvertrag Abfindung
      </h2>
      <p className="text-ink-700 mb-4">
        Eine Abfindung ist Verhandlungssache. Die verbreitete Faustformel
        lautet 0,5 Bruttomonatsgehälter je Beschäftigungsjahr, ist aber kein
        Anspruch und keine Obergrenze. Vergleichen Sie Faktoren und
        Beschäftigungsdauer im{" "}
        <Link href="/arbeitsrecht/abfindungsrechner" className="text-accent-700 underline">
          Abfindungsrechner
        </Link>
        . Steuerlich ist die Abfindung grundsätzlich zu versteuern; der
        Bruttobetrag im Vertrag ist deshalb nicht der Auszahlungsbetrag.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Aufhebungsvertrag Arbeitslosengeld
      </h2>
      <p className="text-ink-700 mb-4">
        Zwei Fragen sind zu trennen: Eine Sperrzeit kann eintreten, wenn die
        Agentur für Arbeit die Mitwirkung an der Beendigung als
        versicherungswidriges Verhalten wertet und kein wichtiger Grund
        vorliegt. Zusätzlich kann der Anspruch ruhen, wenn das
        Arbeitsverhältnis gegen eine Abfindung vor Ablauf der ordentlichen
        Kündigungsfrist endet. Beendigungsdatum, Kündigungsfrist und
        Abfindung sollten deshalb vor der Unterschrift gemeinsam geprüft
        werden — nicht erst nach der Arbeitslosmeldung. Melden Sie sich
        außerdem spätestens drei Monate vor dem Ende arbeitsuchend; erfahren
        Sie erst später vom Ende, gilt eine Frist von drei Tagen ab Kenntnis
        (§ 38 SGB III).
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Das Sperrzeit-Risiko
      </h2>
      <p className="text-ink-700 mb-4">
        Wer aktiv an der Beendigung seines Arbeitsverhältnisses mitwirkt,
        riskiert eine Sperrzeit beim Arbeitslosengeld von grundsätzlich
        12 Wochen (§ 159 SGB III). Das gilt auch für einen
        Aufhebungsvertrag. Ein wichtiger Grund kann etwa vorliegen, wenn eine
        betriebs- oder personenbedingte Kündigung zum selben oder früheren
        Zeitpunkt konkret drohte, die ordentliche Kündigungsfrist
        eingehalten wird und die Abfindung höchstens 0,5 Monatsgehälter je
        Beschäftigungsjahr beträgt. Dokumentieren Sie diese Umstände und
        klären Sie die Frage nach Möglichkeit vorab mit der Agentur für
        Arbeit; eine Garantie gibt es nicht.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Keine automatische Bedenkzeit
      </h2>
      <p className="text-ink-700 mb-4">
        Ein Aufhebungsvertrag ist ab beiderseitiger Unterschrift grundsätzlich
        bindend. Es gibt keine gesetzliche 14-Tage-Frist wie bei
        Online-Käufen. Prüfen Sie den Entwurf daher sorgfältig, bevor Sie
        unterschreiben — im Zweifel mit anwaltlicher Beratung.
      </p>

      <div className="my-8">
        <ToolCta
          href="/arbeitsrecht/aufhebungsvertrag-generator"
          title="Aufhebungsvertrag-Entwurf erstellen"
          description="Verhandlungsgrundlage als PDF — inklusive aller wichtigen Hinweise."
        />
      </div>

      <div className="my-8">
        <ToolCta
          href="/arbeitsrecht/abfindungsrechner"
          title="Abfindung brutto berechnen"
          description="Faustformel und Faktor-Vergleich für die Verhandlung."
        />
      </div>

      <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
