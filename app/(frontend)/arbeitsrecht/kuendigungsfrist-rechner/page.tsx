import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import FristRechnerForm from "@/components/FristRechnerForm";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/kuendigungsfrist-rechner");
  return buildPageMetadata("/arbeitsrecht/kuendigungsfrist-rechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kündigungsfrist berechnen Arbeitnehmer kostenlos",
    },
    description:
      override?.metaDescription?.trim() ||
      "Kündigungsfrist als Arbeitnehmer kostenlos berechnen: Ihr frühestmöglicher Kündigungstermin nach § 622 BGB – auch Probezeit, Ausbildung, fristlose Kündigung.",
    alternates: {
      canonical: "/arbeitsrecht/kuendigungsfrist-rechner",
      languages: {
        de: `${siteConfig.url}/arbeitsrecht/kuendigungsfrist-rechner`,
        en: `${siteConfig.url}/en/notice-period-calculator`,
      },
    },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsfrist berechnen Arbeitnehmer – kostenloser Rechner",
  url: `${siteConfig.url}/arbeitsrecht/kuendigungsfrist-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die gesetzliche Kündigungsfrist für Arbeitnehmer nach § 622 BGB.",
};

const arbeitgeberStaffel: Array<[string, string]> = [
  ["2 Jahre", "1 Monat zum Monatsende"],
  ["5 Jahre", "2 Monate zum Monatsende"],
  ["8 Jahre", "3 Monate zum Monatsende"],
  ["10 Jahre", "4 Monate zum Monatsende"],
  ["12 Jahre", "5 Monate zum Monatsende"],
  ["15 Jahre", "6 Monate zum Monatsende"],
  ["20 Jahre", "7 Monate zum Monatsende"],
];

const faq = [
  {
    frage: "Verlängert sich meine Kündigungsfrist als Arbeitnehmer mit der Betriebszugehörigkeit?",
    antwort:
      "Nein. Die gestaffelten Fristen des § 622 Abs. 2 BGB — bis zu sieben Monate zum Monatsende — gelten nur für Kündigungen durch den Arbeitgeber. Als Arbeitnehmer kündigen Sie grundsätzlich mit vier Wochen zum 15. oder zum Monatsende, egal wie lange Sie schon dabei sind. Längere Fristen können sich allerdings aus Ihrem Arbeits- oder Tarifvertrag ergeben; prüfen Sie das vorab.",
  },
  {
    frage: "Gilt dieser Rechner auch für die Kündigung meiner Mietwohnung?",
    antwort:
      "Nein. Im Mietrecht gelten eigene Regeln: Mieter kündigen mit drei Monaten Frist, und die Kündigung muss spätestens am 3. Werktag eines Monats beim Vermieter eingehen (§ 573c BGB). Nutzen Sie dafür unseren Mietkündigungsfristrechner — er rechnet die 3-Werktage-Regel korrekt.",
  },
  {
    frage: "Was ist eine Sonderkündigung?",
    antwort:
      "Im Arbeitsrecht ist damit meist die außerordentliche, also fristlose Kündigung aus wichtigem Grund gemeint (§ 626 BGB): Sie ist nur binnen zwei Wochen möglich, nachdem Sie vom Kündigungsgrund erfahren haben. Daneben gibt es einzelne gesetzliche Sonderkündigungsrechte, etwa bei einem Betriebsübergang. Wählen Sie im Rechner „Fristlos“, um die 2-Wochen-Ausschlussfrist zu prüfen.",
  },
  {
    frage: "Wie weise ich nach, dass meine Kündigung rechtzeitig zugegangen ist?",
    antwort:
      "Am sichersten ist die persönliche Übergabe gegen eine schriftliche Empfangsbestätigung. Alternativ dokumentiert ein Einwurfeinschreiben den Einwurf in den Briefkasten des Arbeitgebers. Entscheidend ist immer der Zugang, nicht das Absendedatum — bewahren Sie deshalb eine unterschriebene Kopie und den Zustellnachweis auf.",
  },
  {
    frage: "Funktioniert der Rechner auch in der Probezeit oder als Azubi?",
    antwort:
      "Ja. Wählen Sie „Probezeit“, wenn eine vereinbart ist: Dann gilt eine Frist von zwei Wochen, kündbar zu jedem Kalendertag (§ 622 Abs. 3 BGB). Für Auszubildende gilt nicht § 622 BGB, sondern das Berufsbildungsgesetz — wählen Sie „Ausbildungsverhältnis“, um die korrekten Fristen zu erhalten.",
  },
];

export default function KuendigungsfristrechnerPage() {
  return (
    <PageShell
      title="Kündigungsfrist als Arbeitnehmer kostenlos berechnen"
      lead={
        <>
          Ermitteln Sie in wenigen Sekunden, zu welchem Datum Sie Ihr
        Arbeitsverhältnis frühestens ordentlich kündigen können — für den
        Standardfall, die Probezeit, ein Ausbildungsverhältnis oder eine
        fristlose Kündigung.
        </>
      }
      path="/arbeitsrecht/kuendigungsfrist-rechner"
      toolLayout="column"
      tool={<FristRechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Die gesetzliche Kündigungsfrist nach § 622 BGB
        </h2>
        <p>
          Für <strong>Arbeitnehmer</strong> gilt die gesetzliche Grundfrist
        aus § 622 Abs. 1 BGB: <strong>vier Wochen zum 15. oder zum Ende
        eines Kalendermonats</strong> — unabhängig davon, wie lange Sie
        schon im Betrieb sind. Das überrascht viele, ist aber der
        Regelfall: Ihre Betriebszugehörigkeit verlängert Ihre eigene
        Kündigungsfrist nicht.
        </p>
        <p>
          Die bekannten gestaffelten Fristen betreffen nur{" "}
          <strong>Kündigungen durch den Arbeitgeber</strong> (§ 622 Abs. 2
        BGB). Je länger das Arbeitsverhältnis besteht, desto länger die
        Frist — bis zu sieben Monate zum Monatsende:
        </p>
        <div className="overflow-x-auto rounded-xl border border-ink-200">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Gestaffelte Kündigungsfristen für Arbeitgeberkündigungen nach § 622 Abs. 2 BGB
            </caption>
            <thead className="bg-ink-50">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Betriebszugehörigkeit
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Kündigungsfrist des Arbeitgebers
                </th>
              </tr>
            </thead>
            <tbody>
              {arbeitgeberStaffel.map(([dauer, frist]) => (
                <tr key={dauer} className="border-t border-ink-200">
                  <td className="px-4 py-2">{dauer}</td>
                  <td className="px-4 py-2">{frist}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Während einer <strong>vereinbarten Probezeit</strong> (längstens
        sechs Monate) verkürzt sich die Frist für beide Seiten auf{" "}
          <strong>zwei Wochen</strong> — kündbar zu jedem Kalendertag, nicht
        nur zum 15. oder Monatsende (§ 622 Abs. 3 BGB). Mehr dazu in unserem
        Ratgeber zur{" "}
          <Link href="/kuendigung-probezeit" className="text-accent-700 underline">
            Kündigung in der Probezeit
          </Link>
          .
        </p>
        <p>
          Was § 622 BGB <strong>nicht</strong> regelt: das allgemeine
        Kündigungsschutzgesetz (KSchG) — es schützt ab sechs Monaten
        Betriebszugehörigkeit in Betrieben mit mehr als zehn Arbeitnehmern
        vor sozial ungerechtfertigten Kündigungen durch den Arbeitgeber.
        Auch Aufhebungsverträge, Befristungen und Kündigungen in der
        Insolvenz folgen eigenen Regeln. Der Rechner bildet die Fristen des
        § 622 BGB ab; ob eine Kündigung im Einzelfall wirksam ist, hängt
        zusätzlich von diesen Vorschriften ab.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          So berechnen Sie Ihre Frist — ein Beispiel
        </h2>
        <p>
          Nehmen wir an, Sie sind seit dem 1. März 2021 beschäftigt und
        möchten zum 30. Juni 2026 kündigen. Als Arbeitnehmer gilt für Sie
        die Grundfrist: vier Wochen zum 15. oder Monatsende.
        </p>
        <ol className="list-decimal list-inside space-y-2 text-ink-700">
          <li>
            <strong>Wunschtermin festlegen:</strong> 30. Juni 2026
          (Monatsende).
          </li>
          <li>
            <strong>Frist zurückrechnen:</strong> Vier Wochen vorher ist der
          2. Juni 2026 — bis dahin muss die Kündigung{" "}
            <strong>zugegangen</strong> sein, nicht erst abgeschickt.
          </li>
          <li>
            <strong>Puffer einplanen:</strong> Geht Ihre Kündigung erst am
          3. Juni zu, wirkt sie nicht mehr zum 30. Juni, sondern erst zum
          15. Juli. Rechnen Sie deshalb immer einige Tage Zustellpuffer ein.
          </li>
        </ol>
        <p>
          Der Rechner oben nimmt Ihnen genau diese Rechnung ab — inklusive
        Wochenenden, Feiertagen und der Sonderfälle Probezeit, Ausbildung
        und fristlose Kündigung.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Häufige Fehler bei der Fristberechnung
        </h2>
        <ul className="list-disc list-inside space-y-2 text-ink-700">
          <li>
            <strong>Vom Absendedatum statt vom Zugang gerechnet:</strong>{" "}
          Eine Kündigung wirkt erst, wenn sie beim Arbeitgeber ankommt. Bei
          knappen Stichtagen zählt der Zugang, nicht der Poststempel.
          </li>
          <li>
            <strong>Vertragliche oder tarifliche Frist übersehen:</strong>{" "}
          Arbeits- und Tarifverträge dürfen längere Fristen vorsehen als das
          Gesetz — prüfen Sie Ihre Unterlagen, bevor Sie sich auf die
          gesetzliche Grundfrist verlassen.
          </li>
          <li>
            <strong>Fristlose Kündigung ohne 2-Wochen-Frist geprüft:</strong>{" "}
          Wer aus wichtigem Grund fristlos kündigen will, muss binnen zwei
          Wochen nach Kenntnis vom Grund handeln (§ 626 Abs. 2 BGB). Danach
          ist die außerordentliche Kündigung ausgeschlossen.
          </li>
        </ul>
      </div>

      <div className="mt-8">
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben erstellen"
          description="Den berechneten Termin direkt ins Schreiben übernehmen — als PDF zum Ausdrucken."
        />
      </div>

      <FaqSection items={faq} />

      <p className="mt-10 text-sm text-ink-600">
        <strong>Hinweis:</strong> Diese Informationen ersetzen keine
      Rechtsberatung. Alle Angaben ohne Gewähr; Rechtsstand Oktober 2026.
      </p>
      <p className="mt-2 text-sm text-ink-600">
        Zuletzt geprüft: Oktober 2026 · Redaktion: Muhammad Arslan Bashir
      </p>
    </PageShell>
  );
}
