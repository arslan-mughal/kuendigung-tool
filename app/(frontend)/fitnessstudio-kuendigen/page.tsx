import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/fitnessstudio-kuendigen");
  return buildPageMetadata("/fitnessstudio-kuendigen", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Fitnessstudio kündigen 2026 – Vorlage & Fristen",
    },
    description:
      override?.metaDescription?.trim() ||
      "Fitnessstudio kündigen: Vertragslaufzeit, Verlängerung, Kündigungsbutton, Krankheit und Umzug richtig einordnen. Mit kostenloser Vorlage und Checkliste.",
    alternates: { canonical: "/fitnessstudio-kuendigen" },
  });
}

const faq = [
  {
    frage: "Welche Kündigungsfrist gilt im Fitnessstudio?",
    antwort:
      "Es gibt keine einheitliche gesetzliche Frist für alle Fitnessverträge. Vertrag und AGB entscheiden, aber § 309 Nr. 9 BGB begrenzt Klauseln: Bei Verträgen ab dem 1. März 2022 darf die Frist zum Ende der Erstlaufzeit in AGB höchstens einen Monat betragen; nach stillschweigender Verlängerung muss der Vertrag jederzeit mit höchstens einem Monat kündbar sein. Ältere Verträge können noch andere Regeln enthalten.",
  },
  {
    frage: "Kann ich wegen Krankheit außerordentlich kündigen?",
    antwort:
      "Eine schwere, dauerhafte Erkrankung, die erst nach Vertragsschluss eintritt und Training unmöglich macht, kann ein wichtiger Grund sein. Ein Attest sollte die Sportunfähigkeit bestätigen; eine Diagnose muss dafür grundsätzlich nicht offengelegt werden. Bei nur vorübergehender Krankheit kommt eher eine Pause oder Vertragsverlängerung in Betracht.",
  },
  {
    frage: "Ist ein Umzug ein Grund für eine Sonderkündigung?",
    antwort:
      "Regelmäßig nein. Ein Wohnortwechsel allein ist nach der Rechtsprechung grundsätzlich kein wichtiger Grund. Hilfreich sind nur eine ausdrückliche Vertragsklausel, eine einvernehmliche Aufhebung oder Kulanz des Studios.",
  },
  {
    frage: "Reicht eine Kündigung per E-Mail?",
    antwort:
      "AGB dürfen für Erklärungen des Verbrauchers keine strengere Form als Textform verlangen (§ 309 Nr. 13 BGB). Eine E-Mail kann daher genügen. Entscheidend bleibt der nachweisbare Zugang; lassen Sie sich Eingang und Enddatum schriftlich bestätigen.",
  },
  {
    frage: "Was gilt, wenn der Kündigungsbutton fehlt?",
    antwort:
      "Konnte der kostenpflichtige Vertrag über die Website des Anbieters geschlossen werden, muss dort ein Kündigungsbutton nach § 312k BGB bereitstehen. Wird er nicht ordnungsgemäß bereitgestellt, kann der Verbraucher den Vertrag jederzeit ohne Einhaltung einer Kündigungsfrist kündigen.",
  },
];

export default function FitnessstudioKuendigenPage() {
  return (
    <PageShell
      title="Fitnessstudio kündigen"
      lead={
        <>
          Die richtige Frist steht nicht pauschal im Gesetz, sondern in Ihrem
          Vertrag — begrenzt durch § 309 Nr. 9 BGB. Prüfen Sie Abschlussdatum,
          Erstlaufzeit und Verlängerung, bevor Sie die Vorlage absenden.
        </>
      }
      path="/fitnessstudio-kuendigen"
    >
      <div className="page-prose page-prose--flush">
        <h2>Fristen: Vertrag und Abschlussdatum entscheiden</h2>
        <div className="overflow-x-auto rounded-xl border border-ink-200">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Fitnessstudio-Kündigungsfristen nach Vertragsschluss</caption>
            <thead className="bg-ink-50">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">Vertrag</th>
                <th scope="col" className="px-4 py-2 font-semibold">AGB-Grenze</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-ink-200">
                <td className="px-4 py-2">Ab 1. März 2022, Erstlaufzeit</td>
                <td className="px-4 py-2">Kündigungsfrist höchstens 1 Monat zum Ende der Erstlaufzeit</td>
              </tr>
              <tr className="border-t border-ink-200">
                <td className="px-4 py-2">Ab 1. März 2022, still verlängert</td>
                <td className="px-4 py-2">Nur auf unbestimmte Zeit und jederzeit mit höchstens 1 Monat kündbar</td>
              </tr>
              <tr className="border-t border-ink-200">
                <td className="px-4 py-2">Vor 1. März 2022</td>
                <td className="px-4 py-2">Ältere Verlängerungs- und Fristklauseln können noch wirksam sein; Vertrag prüfen</td>
              </tr>
              <tr className="border-t border-ink-200">
                <td className="px-4 py-2">Erstbindung</td>
                <td className="px-4 py-2">Eine AGB-Bindung von mehr als 2 Jahren ist unwirksam</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Kündigen Sie deshalb nicht mit einer geratenen Frist, sondern
          „fristgerecht zum [Datum], hilfsweise zum nächstmöglichen
          Zeitpunkt“. So bleibt die Erklärung auch dann brauchbar, wenn das
          Studio ein anderes Enddatum berechnet.
        </p>

        <h2>Online-Vertrag: Kündigungsbutton nutzen</h2>
        <p>
          Konnte der Vertrag auf der Website des Studios geschlossen werden,
          muss dort ein Button „Verträge hier kündigen“ bereitstehen
          (§ 312k BGB). Nach dem Absenden muss der Anbieter unverzüglich in
          Textform bestätigen, was gekündigt wurde, wann die Erklärung
          eingegangen ist und zu welchem Zeitpunkt der Vertrag endet.
          Speichern Sie diese Bestätigung. Fehlt der Button oder ist er nicht
          ordnungsgemäß ausgestaltet, kann ein Recht zur Kündigung ohne
          Kündigungsfrist bestehen.
        </p>

        <h2>Fitnessstudio kündigen Vorlage</h2>
        <p>Diese Kündigung-Fitnessstudio-Vorlage können Sie an Vertrag und Mitgliedsnummer anpassen:</p>
        <blockquote>
          <p>
            Betreff: Kündigung meines Fitnessvertrags, Mitgliedsnummer
            [Nummer]
          </p>
          <p>
            Sehr geehrte Damen und Herren, hiermit kündige ich meinen
            Fitnessvertrag fristgerecht zum [Datum], hilfsweise zum
            nächstmöglichen Zeitpunkt. Bitte bestätigen Sie mir den Eingang
            dieser Kündigung und das genaue Vertragsende schriftlich. Eine
            etwaige Einzugsermächtigung widerrufe ich mit Wirkung zum
            Vertragsende. Mit freundlichen Grüßen, [Name, Anschrift,
            Geburtsdatum zur Zuordnung]
          </p>
        </blockquote>
        <p>
          Bei einer außerordentlichen Kündigung ergänzen Sie den wichtigen
          Grund und legen Sie nur die erforderlichen Nachweise bei. Bei
          Krankheit genügt grundsätzlich ein Attest über die
          Sportunfähigkeit; die Diagnose gehört nicht in die Kündigung.
        </p>

        <h2>Krankheit, Umzug und Preiserhöhung</h2>
        <ul>
          <li>
            <strong>Dauerhafte Sportunfähigkeit:</strong> kann eine
            außerordentliche Kündigung nach § 314 BGB rechtfertigen, wenn sie
            nach Vertragsschluss eintritt und Training unmöglich macht.
          </li>
          <li>
            <strong>Umzug:</strong> allein regelmäßig kein wichtiger Grund;
            Vertragsklausel oder Kulanz prüfen.
          </li>
          <li>
            <strong>Schwangerschaft:</strong> kein automatisches
            Sonderkündigungsrecht; medizinische Einschränkungen und
            Vertragsklauseln gesondert prüfen.
          </li>
          <li>
            <strong>Preiserhöhung:</strong> kein pauschales Sonderrecht;
            entscheidend sind Preisanpassungsklausel, Zustimmung und die
            ordentliche Kündigungsmöglichkeit.
          </li>
        </ul>

        <h2>Anbieter-Anleitungen</h2>
        <p>
          Für die großen Ketten finden Sie Adresse, Online-Weg und
          Besonderheiten auf den Anbieterseiten:{" "}
          <Link href="/kuendigung/mcfit">McFit kündigen</Link>,{" "}
          <Link href="/kuendigung/fitx">FitX kündigen</Link>,{" "}
          <Link href="/kuendigung/clever-fit">Clever Fit kündigen</Link>,{" "}
          <Link href="/kuendigung/fitness-first">Fitness First kündigen</Link>{" "}
          und <Link href="/kuendigung/john-reed">John Reed kündigen</Link>.
        </p>

        <h2>Checkliste</h2>
        <ol>
          <li>Abschlussdatum, Erstlaufzeit, Verlängerung und Frist im Vertrag markieren.</li>
          <li>Bei Online-Vertrag zuerst den Kündigungsbutton suchen.</li>
          <li>Mitgliedsnummer und eindeutige Zuordnung angeben.</li>
          <li>Zum gewünschten Datum und hilfsweise nächstmöglich kündigen.</li>
          <li>Eingang und Enddatum schriftlich bestätigen lassen.</li>
          <li>Abbuchungen nach dem bestätigten Vertragsende kontrollieren.</li>
        </ol>

        <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
