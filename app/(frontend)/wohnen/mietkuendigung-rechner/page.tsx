import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import MietfristRechnerForm from "@/components/MietfristRechnerForm";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/wohnen/mietkuendigung-rechner");
  return buildPageMetadata("/wohnen/mietkuendigung-rechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kündigungsfrist Mietwohnung berechnen – 3 Monate & Stichtag",
    },
    description:
      override?.metaDescription?.trim() ||
      "Gesetzliche Kündigungsfrist der Mietwohnung berechnen: 3 Monate für Mieter nach § 573c BGB, 3-Werktage-Regel und Vermieter-Staffel. Kostenlos, ohne Anmeldung.",
    alternates: { canonical: "/wohnen/mietkuendigung-rechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsfrist Mietwohnung Rechner",
  url: `${siteConfig.url}/wohnen/mietkuendigung-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die Kündigungsfrist für Mietwohnungen nach § 573c BGB: 3 Monate für Mieter, gestaffelte Fristen für Vermieter – inklusive Tabelle und 3-Werktage-Regel.",
};

const fristenTabelle: Array<[string, string, string, string]> = [
  ["Mieter", "beliebig – auch nach 20 Jahren", "3 Monate", "zum Monatsende"],
  ["Vermieter", "bis 5 Jahre", "3 Monate", "zum Monatsende"],
  ["Vermieter", "5 bis 8 Jahre", "6 Monate", "zum Monatsende"],
  ["Vermieter", "ab 8 Jahre", "9 Monate", "zum Monatsende"],
];

const faq = [
  {
    frage: "Wie lang ist die Kündigungsfrist als Mieter nach 20 Jahren?",
    antwort:
      "Unverändert 3 Monate zum Monatsende — die Wohndauer ändert an Ihrer Kündigungsfrist als Mieter nichts, auch nicht nach 20 Jahren. Für den Vermieter gilt nach 20 Jahren dagegen die längste Staffel: 9 Monate (§ 573c Abs. 1 S. 2 BGB). Vorsicht vor zwei verbreiteten Irrtümern: Eine „12-Monats-Frist nach 10 Jahren“ gibt es im geltenden Recht nicht (sie galt nur für einzelne Altverträge von vor 2001). Und die 9-Monats-Staffel betrifft ausschließlich die Vermieterkündigung — als Mieter kündigen Sie auch nach 20 Jahren mit 3 Monaten.",
  },
  {
    frage: "Zählt der Samstag als Werktag bei der 3-Werktage-Regel?",
    antwort:
      "Ja. Samstage zählen als Werktag, nur Sonntage und gesetzliche Feiertage nicht. Fällt der 3. Werktag auf einen Sonntag oder Feiertag, verschiebt sich der Stichtag auf den nächsten Werktag. Der Rechner oben berücksichtigt Wochenenden und Feiertage automatisch.",
  },
  {
    frage: "Kann der Vermieter die Wohnung ohne Grund kündigen?",
    antwort:
      "Nein. Anders als der Mieter braucht der Vermieter für eine ordentliche Kündigung ein berechtigtes Interesse nach § 573 BGB — typischerweise Eigenbedarf oder die Hinderung einer angemessenen wirtschaftlichen Verwertung. Eine grundlose ordentliche Kündigung ist unwirksam; als Mieter können Sie ihr innerhalb der Fristen widersprechen.",
  },
  {
    frage: "Warum reicht die reine Kalenderrechnung hier nicht aus?",
    antwort:
      "Weil § 573c BGB nicht an eine feste Wochenzahl anknüpft, sondern an den 3. Werktag des Monats — Samstage zählen mit, Sonn- und bundesweite Feiertage nicht. Dieser Rechner berücksichtigt das automatisch, inklusive beweglicher Feiertage wie Ostern oder Christi Himmelfahrt.",
  },
  {
    frage: "Gilt diese Frist auch, wenn ich schon 10 Jahre in der Wohnung wohne?",
    antwort:
      "Ja — für Mieter bleibt die Frist unabhängig von der Wohndauer gleich. Nur beim Vermieter verlängert sie sich nach 5 und 8 Jahren.",
  },
  {
    frage: "Was gilt bei Zeitmietvertrag oder Kündigungsausschluss?",
    antwort:
      "Dann kann die ordentliche Kündigung vor dem vereinbarten Zeitpunkt ausgeschlossen sein. Prüfen Sie Laufzeit, Kündigungsausschluss und die Wirksamkeit der Klausel, bevor Sie sich auf die gesetzliche 3-Monats-Frist verlassen.",
  },
  {
    frage: "Was, wenn meine Miete gerade erhöht wurde?",
    antwort:
      "Nach einer Mieterhöhung steht Ihnen unter Umständen ein Sonderkündigungsrecht mit kürzerer Frist zu (§ 561 BGB) — das bildet dieser Rechner aktuell nicht ab, prüfen Sie das im Einzelfall.",
  },
];

export default function MietkuendigungsfristrechnerPage() {
  return (
    <PageShell
      title="Kündigungsfrist Mietwohnung berechnen"
      lead={
        <>
          Berechnen Sie die gesetzliche Kündigungsfrist Ihrer Mietwohnung
          nach § 573c BGB — als Mieter 3 Monate, inklusive 3-Werktage-Regel,
          Wochenenden und gesetzlichen Feiertagen.
        </>
      }
      path="/wohnen/mietkuendigung-rechner"
      toolLayout="column"
      tool={<MietfristRechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Die 3-Werktage-Regel einfach erklärt
        </h2>
        <p>
          Geht Ihre Kündigung spätestens am 3. Werktag eines Monats beim
          Vermieter zu, wirkt sie zum Ende des übernächsten Monats. Geht
          sie später zu, verschiebt sich der Termin um einen ganzen
          Monat — der Unterschied zwischen dem 3. und 4. Werktag kann Sie
          also einen kompletten Monat Miete kosten. Mehr dazu, inklusive
          der Schriftform-Pflicht, in unserem{" "}
          <Link href="/wohnen/mietkuendigung-muster" className="text-accent-700 underline">
            Mietkündigung-Ratgeber
          </Link>
          .
        </p>
        <p>
          Sie haben keine Wohnung, sondern Geschäftsräume gemietet? Dann
          gilt die Quartalsfrist nach § 580a BGB — berechnen Sie sie mit dem{" "}
          <Link href="/gewerbe/gewerbemietkuendigungsfrist-rechner" className="text-accent-700 underline">
            Gewerbemietvertrag Kündigungsfrist Rechner
          </Link>
          .
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Gesetzliche Kündigungsfrist Mietwohnung: Rechenbeispiel
        </h2>
        <p>
          Im Januar 2026 ist Montag, der 5. Januar, der 3. Werktag: Der
          1. Januar ist Feiertag, Freitag, der 2. Januar, ist der 1. Werktag
          und Samstag, der 3. Januar, der 2. Werktag. Geht die schriftliche
          Kündigung spätestens am 5. Januar beim Vermieter zu, endet das
          Mietverhältnis am <strong>31. März 2026</strong>. Geht sie erst am
          6. Januar zu, verschiebt sich das Ende auf den{" "}
          <strong>30. April 2026</strong>. Entscheidend ist der Zugang, nicht
          das Absendedatum.
        </p>
        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Fehler, die einen Monat kosten
        </h2>
        <ul>
          <li>Samstag nicht als Werktag zählen.</li>
          <li>Per E-Mail statt schriftlich mit Originalunterschrift kündigen.</li>
          <li>Nur ein Mieter unterschreibt, obwohl mehrere im Vertrag stehen.</li>
          <li>Zeitmietvertrag oder Kündigungsausschluss im Vertrag übersehen.</li>
          <li>Den Brief so spät senden, dass der Zugang erst nach dem 3. Werktag erfolgt.</li>
        </ul>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Kündigungsfrist Wohnung: Tabelle für Mieter und Vermieter
        </h2>
        <p>
          Die gesetzliche Kündigungsfrist für Wohnraum steht in § 573c
          BGB. Für Mieter ist sie immer gleich, für Vermieter ist sie
          nach der Wohndauer gestaffelt:
        </p>
        <div className="overflow-x-auto rounded-xl border border-ink-200">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Kündigungsfristen für Mietwohnungen nach § 573c BGB: Mieter und Vermieter
            </caption>
            <thead className="bg-ink-50">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Kündigung durch
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Wohndauer
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Kündigungsfrist
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Wirksam zum
                </th>
              </tr>
            </thead>
            <tbody>
              {fristenTabelle.map(([wer, dauer, frist, termin]) => (
                <tr key={`${wer}-${dauer}`} className="border-t border-ink-200">
                  <td className="px-4 py-2 font-medium">{wer}</td>
                  <td className="px-4 py-2">{dauer}</td>
                  <td className="px-4 py-2">{frist}</td>
                  <td className="px-4 py-2">{termin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink-600">
          Maßgeblich ist jeweils der Zugang der Kündigung spätestens am
          3. Werktag des Monats (§ 573c Abs. 1 S. 1 BGB); Samstage zählen
          als Werktag. Die Kündigung bedarf der Schriftform (§ 568 BGB).
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Kündigungsfrist Wohnung für Mieter
        </h2>
        <p>
          Als Mieter kündigen Sie <strong>immer mit 3 Monaten zum
          Monatsende</strong> — unabhängig davon, ob Sie ein Jahr oder
          20 Jahre in der Wohnung leben. Die Wohndauer verlängert Ihre
          Frist nicht. Achten Sie nur auf den Stichtag: Ihre schriftliche
          Kündigung muss spätestens am 3. Werktag eines Monats beim
          Vermieter zugehen. Den fertigen Brief erstellen Sie mit unserem{" "}
          <Link href="/wohnen/mietkuendigung-generator" className="text-accent-700 underline">
            kostenlosen Mietkündigung-Generator
          </Link>
          .
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Kündigungsfrist Wohnung für Vermieter
        </h2>
        <p>
          Für den Vermieter ist die ordentliche Kündigungsfrist{" "}
          <strong>gestaffelt</strong> (§ 573c Abs. 1 S. 2 BGB): Bis zu
          5 Jahre Wohndauer beträgt sie 3 Monate, von 5 bis 8 Jahren
          6 Monate und ab 8 Jahren 9 Monate — nach 20 Jahren kündigt der
          Vermieter also mit 9 Monaten Frist. Anders als der Mieter
          braucht der Vermieter zusätzlich einen Kündigungsgrund
          (§ 573 BGB), etwa Eigenbedarf. Sonderregeln gelten unter
          anderem bei einer Zweizimmerwohnung im selbst bewohnten Haus
          des Vermieters (§ 573a BGB).
        </p>
      </div>

      <div className="mt-8">
        <ToolCta
          href="/gewerbe/gewerbemietkuendigungsfrist-rechner"
          title="Gewerbliche Räume gemietet?"
          description="Für Geschäftsräume gilt eine andere gesetzliche Frist zum Quartalsende (§ 580a BGB) — zum Gewerbemietvertrag Kündigungsfrist Rechner."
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
