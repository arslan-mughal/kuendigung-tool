import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import AbfindungsrechnerForm from "@/components/AbfindungsrechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/abfindungsrechner");
  return buildPageMetadata("/arbeitsrecht/abfindungsrechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Abfindungsrechner 2026 – Abfindung brutto berechnen",
    },
    description:
      override?.metaDescription?.trim() ||
      "Abfindung berechnen: Faustformel 0,5 Monatsgehälter je Beschäftigungsjahr, Faktor-Vergleich und Hinweise zu Steuer und Arbeitslosengeld. Kostenlos, ohne Anmeldung.",
    alternates: { canonical: "/arbeitsrecht/abfindungsrechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Abfindungsrechner",
  url: `${siteConfig.url}/arbeitsrecht/abfindungsrechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet einen Brutto-Orientierungswert für eine Abfindung nach Monatsverdienst, Beschäftigungsdauer und Faktor.",
};

const faq = [
  {
    frage: "Wie wird die Abfindung mit der Faustformel berechnet?",
    antwort:
      "Bruttomonatsverdienst × Beschäftigungsjahre × 0,5. Beispiel: 3.600 Euro × 6 Jahre × 0,5 = 10.800 Euro brutto. Das ist eine Verhandlungsorientierung, kein allgemeiner gesetzlicher Anspruch.",
  },
  {
    frage: "Habe ich automatisch Anspruch auf eine Abfindung?",
    antwort:
      "Nein. Eine Abfindung kann sich unter anderem aus einem Angebot nach § 1a KSchG, einem Sozialplan, Tarifvertrag, Vergleich oder einer gerichtlichen Auflösung ergeben. In vielen Fällen wird sie frei verhandelt.",
  },
  {
    frage: "Was bedeutet Abfindungsrechner brutto netto?",
    antwort:
      "Der Rechner ermittelt den Bruttobetrag. Netto hängt von Steuerklasse, Kirchensteuer, weiteren Einkünften und der möglichen Fünftelregelung ab. Eine pauschale Nettozahl wäre deshalb Scheingenauigkeit.",
  },
  {
    frage: "Wird die Abfindung versteuert?",
    antwort:
      "Ja, eine Abfindung für den Verlust des Arbeitsplatzes ist grundsätzlich lohn- beziehungsweise einkommensteuerpflichtig. Die Fünftelregelung nach § 34 EStG kann die Progression mildern; seit 2025 wird sie nicht mehr durch den Arbeitgeber im Lohnsteuerabzug angewendet, sondern über die Einkommensteuererklärung geltend gemacht.",
  },
  {
    frage: "Fallen Sozialabgaben auf die Abfindung an?",
    antwort:
      "Eine echte Abfindung für den Verlust des Arbeitsplatzes ist grundsätzlich kein sozialversicherungspflichtiges Arbeitsentgelt. Werden dagegen noch offene Gehalts-, Urlaubs- oder Überstundenansprüche mit abgegolten, können diese Teile anders zu behandeln sein.",
  },
  {
    frage: "Kann die Abfindung das Arbeitslosengeld beeinflussen?",
    antwort:
      "Ja. Bei einem Aufhebungsvertrag ist eine Sperrzeit möglich. Außerdem kann der Anspruch ruhen, wenn das Arbeitsverhältnis gegen eine Abfindung vor Ablauf der ordentlichen Kündigungsfrist endet. Das sollte vor der Unterschrift geprüft werden.",
  },
];

export default function AbfindungsrechnerPage() {
  return (
    <PageShell
      title="Abfindungsrechner"
      lead={
        <>
          Berechnen Sie einen Brutto-Orientierungswert für 2026 nach der
          Faustformel 0,5 Monatsgehälter je Beschäftigungsjahr — und
          vergleichen Sie andere Faktoren für die Verhandlung.
        </>
      }
      path="/arbeitsrecht/abfindungsrechner"
      toolLayout="column"
      tool={<AbfindungsrechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2>Abfindung berechnen: Formel und Beispiel</h2>
        <p>
          Die übliche Faustformel lautet{" "}
          <strong>
            Bruttomonatsverdienst × Beschäftigungsjahre × 0,5
          </strong>
          . Bei 3.600 Euro Monatsverdienst und sechs Jahren ergibt das
          3.600 × 6 × 0,5 = <strong>10.800 Euro brutto</strong>. Regelmäßige
          Sonderzahlungen können anteilig zum Monatsverdienst gehören; der
          Rechner teilt sie durch zwölf.
        </p>

        <h2>Kein automatischer Anspruch</h2>
        <p>
          Das deutsche Arbeitsrecht kennt keinen allgemeinen Anspruch auf
          eine Abfindung bei jeder Kündigung oder jedem Aufhebungsvertrag.
          Anspruch oder Zahlung können sich insbesondere ergeben aus:
        </p>
        <ul>
          <li>einem Abfindungsangebot nach § 1a KSchG,</li>
          <li>Sozialplan oder Tarifvertrag,</li>
          <li>einem gerichtlichen oder außergerichtlichen Vergleich,</li>
          <li>einer gerichtlichen Auflösung nach §§ 9 und 10 KSchG.</li>
        </ul>
        <p>
          Bei § 1a KSchG muss die Kündigung betriebsbedingt sein, der
          Arbeitgeber muss im Kündigungsschreiben auf die Abfindung bei
          Verstreichenlassen der Klagefrist hinweisen und der Arbeitnehmer
          darf keine Kündigungsschutzklage erheben. Die Höhe beträgt dann
          0,5 Monatsverdienste je Beschäftigungsjahr; ein Zeitraum von mehr
          als sechs Monaten zählt als volles Jahr.
        </p>

        <h2>Warum der Faktor abweichen kann</h2>
        <p>
          In Verhandlungen bewegen Prozessrisiko, Erfolgsaussichten einer
          Kündigungsschutzklage, Kündigungsfrist, Alter, Betriebszugehörigkeit,
          Unterhaltspflichten, Arbeitsmarktchancen und ein Sozialplan den
          Faktor. Ein Faktor von 0,25 kann in schwacher Verhandlungsposition
          vorkommen, ein Faktor von 1,0 oder mehr bei hohem Prozessrisiko
          oder besonderen Nachteilen. Der Rechner zeigt diese Spanne, ersetzt
          aber keine Bewertung des Falls.
        </p>

        <h2>Brutto, netto und Fünftelregelung</h2>
        <p>
          Die Abfindung ist grundsätzlich steuerpflichtig; einen allgemeinen
          Steuerfreibetrag gibt es nicht. Die Fünftelregelung des § 34 EStG
          kann die Steuerprogression abmildern, wenn die Voraussetzungen
          erfüllt sind. Seit 2025 wendet der Arbeitgeber sie nicht mehr im
          Lohnsteuerabzug an; die Entlastung wird über die
          Einkommensteuererklärung geltend gemacht. Deshalb weist dieser
          Abfindungsrechner bewusst nur brutto aus.
        </p>

        <h2>Arbeitslosengeld und Aufhebungsvertrag</h2>
        <p>
          Wer einen Aufhebungsvertrag unterschreibt, sollte Beendigungsdatum,
          ordentliche Kündigungsfrist und Abfindung gemeinsam prüfen. Eine
          Sperrzeit und ein Ruhen des Anspruchs sind unterschiedliche
          Folgen. Die Checkliste steht im{" "}
          <Link href="/aufhebungsvertrag-muster">
            Aufhebungsvertrag Muster
          </Link>
          ; einen Entwurf erstellen Sie mit dem{" "}
          <Link href="/arbeitsrecht/aufhebungsvertrag-generator">
            Aufhebungsvertrag-Generator
          </Link>
          .
        </p>

        <h2>Drei Fehler bei der Verhandlung</h2>
        <ul>
          <li>Die Faustformel als gesetzlichen Mindestanspruch verstehen.</li>
          <li>Brutto mit dem späteren Auszahlungsbetrag verwechseln.</li>
          <li>Die dreiwöchige Klagefrist nach einer Kündigung verstreichen lassen, ohne die Folgen zu kennen.</li>
        </ul>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
