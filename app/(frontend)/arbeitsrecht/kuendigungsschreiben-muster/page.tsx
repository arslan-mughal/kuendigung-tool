import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";
import ToolSidebar from "@/components/ToolSidebar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/arbeitsrecht/kuendigungsschreiben-muster", {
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
];

export default function KuendigungsschreibenMusterPage() {
  return (
    <PageShell
      title="Kündigungsschreiben Muster: Was wirklich rein muss"
      lead={
        <>
          Ein wirksames Kündigungsschreiben ist inhaltlich unkompliziert — die
        meisten Fehler passieren nicht beim Text, sondern bei der Form.
        </>
      }
      aside={<ToolSidebar current="/arbeitsrecht/kuendigungsschreiben-muster" />}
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
      </div>
    </PageShell>
  );
}
