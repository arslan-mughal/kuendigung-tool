import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/kuendigungsschreiben-muster");
  return buildPageMetadata("/arbeitsrecht/kuendigungsschreiben-muster", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kündigungsschreiben Muster 2026 – Vorlage kostenlos",
    },
    description:
      override?.metaDescription?.trim() ||
      "Kündigungsschreiben Muster: Aufbau, Pflichtangaben und die Schriftform nach § 623 BGB erklärt. Kostenlose Vorlage als PDF – ohne Anmeldung, sofort nutzbar.",
    alternates: { canonical: "/arbeitsrecht/kuendigungsschreiben-muster" },
  });
}

const faq = [
  {
    frage: "Muss ich einen Grund für die Kündigung angeben?",
    antwort:
      "Nein. Für eine ordentliche Kündigung durch den Arbeitnehmer verlangt das Gesetz keine Begründung. Ein Grund kann sogar weggelassen werden, ohne dass die Kündigung dadurch unwirksam wird.",
  },
  {
    frage: "Reicht eine Kündigung per E-Mail, WhatsApp oder Fax?",
    antwort:
      "Nein. § 623 BGB schreibt für Kündigungen zwingend die Schriftform vor: ein Papierdokument mit eigenhändiger Unterschrift, im Original zugestellt. E-Mail, Messenger-Nachrichten und Fax genügen nicht und machen die Kündigung unwirksam.",
  },
  {
    frage: "Was muss im Kündigungsschreiben zwingend enthalten sein?",
    antwort:
      "Absender und Empfänger, eine eindeutige Kündigungserklärung ('kündige ich ordentlich zum...'), nach Möglichkeit der Kündigungstermin, Ort und Datum sowie die eigenhändige Unterschrift.",
  },
  {
    frage: "Brauche ich Zeugen oder eine notarielle Beglaubigung?",
    antwort:
      "Nein, beides ist nicht erforderlich. Wichtig ist nur die Schriftform mit eigenhändiger Unterschrift und der nachweisbare Zugang beim Arbeitgeber.",
  },
  {
    frage: "Kann ich die Beispielsätze oben wörtlich übernehmen?",
    antwort:
      "Ja, die Sätze sind bewusst neutral formuliert. Ersetzen Sie nur das Datum durch Ihren tatsächlichen Kündigungstermin — berechnen Sie ihn vorher mit dem Kündigungsfristrechner, damit die „hilfsweise“-Klausel nur eine Absicherung bleibt und kein Notnagel werden muss.",
  },
  {
    frage: "Sollte ich im Schreiben um ein Arbeitszeugnis bitten?",
    antwort:
      "Das ist sinnvoll, aber nicht zwingend. Sie haben ohnehin einen gesetzlichen Anspruch auf ein Zeugnis (§ 109 GewO); die Bitte im Kündigungsschreiben erinnert den Arbeitgeber daran und dokumentiert sie. Ein qualifiziertes Zeugnis mit Leistungsbeurteilung müssen Sie allerdings ausdrücklich verlangen.",
  },
];

export default function KuendigungsschreibenMusterPage() {
  return (
    <PageShell
      title="Kündigungsschreiben Muster – das muss rein"
      lead={
        <>
          Ein wirksames Kündigungsschreiben ist inhaltlich unkompliziert — die
        meisten Fehler passieren nicht beim Text, sondern bei der Form.
        </>
      }
      path="/arbeitsrecht/kuendigungsschreiben-muster"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Die wichtigste Regel: Schriftform nach § 623 BGB
      </h2>
      <p className="text-ink-700 mb-4">
        Eine Kündigung muss auf Papier erfolgen und eigenhändig unterschrieben
        sein. E-Mail, SMS, WhatsApp oder Fax reichen gesetzlich nicht aus —
        eine so übermittelte Kündigung ist unwirksam, selbst wenn der
        Arbeitgeber sie erhalten und gelesen hat. Drucken Sie Ihr
        Kündigungsschreiben also aus, unterschreiben Sie es von Hand, und
        übergeben Sie es persönlich (idealerweise mit Empfangsbestätigung)
        oder per Einschreiben.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Aufbau eines korrekten Kündigungsschreibens
      </h2>
      <ul className="list-disc list-inside text-ink-700 space-y-1 mb-4">
        <li>Ihre Adresse als Absender, oben links</li>
        <li>Name und Adresse Ihres Arbeitgebers als Empfänger</li>
        <li>Ort und Datum</li>
        <li>Eine klare Betreffzeile</li>
        <li>
          Die eigentliche Kündigungserklärung — eindeutig formuliert, mit
          Kündigungstermin
        </li>
        <li>Optional: Bitte um Empfangsbestätigung und Arbeitszeugnis</li>
        <li>Grußformel und eigenhändige Unterschrift</li>
      </ul>

      <p className="text-ink-700 mb-6">
        Den korrekten Kündigungstermin sollten Sie vorher berechnen — er
        hängt von Ihrer Beschäftigungsdauer, Vertragsart und einer eventuellen
        Probezeit ab.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Kündigungsschreiben Muster für den Arbeitsvertrag — Formulierungsbeispiele
      </h2>
      <p className="text-ink-700 mb-4">
        Viele scheitern nicht am Inhalt, sondern an der Formulierung: Wie
      eindeutig muss die Kündigungserklärung sein? Zwei Sätze genügen, wenn
      sie präzise sind. Passen Sie sie einfach an Ihre Daten an:
      </p>
      <div className="rounded-2xl border border-ink-200 bg-white p-5 mb-4 shadow-sm">
        <p className="text-ink-800 mb-3 italic">
          „Hiermit kündige ich mein Arbeitsverhältnis ordentlich und
        fristgerecht zum 30. Juni 2026, hilfsweise zum nächstmöglichen
        Zeitpunkt.“
        </p>
        <p className="text-ink-800 italic">
          „Bitte bestätigen Sie mir den Eingang dieser Kündigung sowie das
        Beendigungsdatum schriftlich.“
        </p>
      </div>
      <p className="text-ink-700 mb-4">
        Der erste Satz enthält alles, was rechtlich zählt: das Wort
        „kündige“, die Art der Kündigung („ordentlich“) und den
        Kündigungstermin. Der Zusatz „hilfsweise zum nächstmöglichen
        Zeitpunkt“ ist keine Floskel, sondern eine Absicherung — sollte Ihr
        genannter Termin rechtlich nicht halten, wirkt die Kündigung
        automatisch zum nächsten zulässigen Termin, statt unwirksam zu sein.
        Der zweite Satz sichert Ihnen den Nachweis: Die schriftliche
        Kündigungsbestätigung mit Eingangs- und Beendigungsdatum brauchen
        Sie unter anderem gegenüber der Agentur für Arbeit. Eine Begründung
        gehört in ein ordentliches Kündigungsschreiben übrigens nicht —
        das Gesetz verlangt sie von Arbeitnehmern nicht.
      </p>

      <div className="space-y-4 mb-8">
        <ToolCta
          href="/arbeitsrecht/kuendigungsfrist-rechner"
          title="Kündigungsfrist berechnen"
          description="Finden Sie zuerst Ihren korrekten Kündigungstermin."
        />
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben direkt erstellen"
          description="Formular ausfüllen, PDF im richtigen Format herunterladen."
        />
      </div>

      <FaqSection items={faq} />

      <p className="mt-10 text-sm text-ink-600">
        <strong>Hinweis:</strong> Diese Informationen ersetzen keine
      Rechtsberatung. Alle Angaben ohne Gewähr; Rechtsstand Oktober 2026.
      </p>
      <p className="mt-2 text-sm text-ink-600">
        Zuletzt geprüft: Oktober 2026 · Redaktion: [PLATZHALTER: Name,
      Qualifikation]
      </p>
      </div>
    </PageShell>
  );
}
