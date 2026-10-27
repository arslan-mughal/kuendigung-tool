import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import GewerbeMietfristRechnerForm from "@/components/GewerbeMietfristRechnerForm";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

const path = "/gewerbe/gewerbemietkuendigungsfrist-rechner";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride(path);
  const title =
    override?.metaTitle?.trim() ||
    "Gewerbemietvertrag Kündigungsfrist berechnen (§ 580a)";
  const description =
    override?.metaDescription?.trim() ||
    "Kündigungsfrist für Ihren Gewerbemietvertrag nach § 580a BGB berechnen: Quartalsende, 3-Werktage-Regel und Vertragsende. Kostenlos, ohne Anmeldung, sofort.";
  return buildPageMetadata(path, {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", locale: "de_DE" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Gewerbemietvertrag Kündigungsfrist Rechner",
      url: `${siteConfig.url}${path}`,
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any (Web-Browser)",
      inLanguage: "de-DE",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      description:
        "Berechnet die gesetzliche Kündigungsfrist im Gewerbemietvertrag nach § 580a Abs. 2 BGB (Quartalsende, 3. Werktag).",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: siteConfig.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Gewerbemietrecht",
          item: `${siteConfig.url}/gewerbe`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Gewerbemietvertrag Kündigungsfrist Rechner",
          item: `${siteConfig.url}${path}`,
        },
      ],
    },
  ],
};

const stichtage = [
  ["3. Werktag im Januar", "30. Juni", "ca. 6 Monate"],
  ["3. Werktag im April", "30. September", "ca. 6 Monate"],
  ["3. Werktag im Juli", "31. Dezember", "ca. 6 Monate"],
  ["3. Werktag im Oktober", "31. März (Folgejahr)", "ca. 6 Monate"],
];

const faq = [
  {
    frage: "Wie lang ist die Kündigungsfrist im Gewerbemietvertrag?",
    antwort:
      "Gesetzlich (§ 580a Abs. 2 BGB) gilt eine Frist von rund sechs bis neun Monaten zum Quartalsende: Geht die Kündigung spätestens am 3. Werktag eines Quartals zu, endet der Vertrag zum Ende des nächsten Quartals, sonst zum Ende des übernächsten. Steht in Ihrem Gewerbemietvertrag eine andere Frist, gilt diese.",
  },
  {
    frage: "Kann ich einen befristeten Gewerbemietvertrag ordentlich kündigen?",
    antwort:
      "Grundsätzlich nein: Ein befristeter Mietvertrag endet mit Ablauf der vereinbarten Laufzeit (§ 542 Abs. 2 BGB). Eine ordentliche Kündigung ist nur möglich, wenn der Vertrag sie ausdrücklich vorsieht. Eine außerordentliche Kündigung setzt einen wichtigen Grund voraus (§ 543 BGB) — diese wird von diesem Rechner nicht abgebildet.",
  },
  {
    frage: "Zählt der Samstag bei der 3-Werktage-Regel mit?",
    antwort:
      "Ja, der Samstag zählt als Werktag (BGH zur gleichlautenden Wohnraumregel in § 573c BGB). Sonntage und gesetzliche Feiertage zählen nicht. Fällt der 3. Werktag selbst auf einen Samstag, ist offen, ob § 193 BGB die Frist bis Montag verlängert — planen Sie sicherheitshalber mit dem Samstag. Der Rechner berücksichtigt die bundesweit einheitlichen Feiertage; landesspezifische Feiertage können den 3. Werktag in einzelnen Bundesländern um einen Tag verschieben.",
  },
  {
    frage: "Gilt die 3-Werktage-Regel auch für Gewerbemietverträge?",
    antwort:
      "Der 3. Werktag ist auch hier der Stichtag, aber er bezieht sich auf das Kalendervierteljahr statt auf den Monat (§ 580a Abs. 2 BGB): Geht die Kündigung spätestens am 3. Werktag eines Quartals zu, wird sie zum Ende des nächsten Quartals wirksam. Geht sie später zu, verschiebt sich alles um ein Quartal — zum Ende des übernächsten Quartals.",
  },
  {
    frage: "Warum ist die Kündigungsfrist bei Gewerberaum so viel länger als bei einer Wohnung?",
    antwort:
      "Weil das Gesetz bei Geschäftsräumen von mindestens sechs bis zu neun Monaten Vorlauf zum Quartalsende ausgeht statt drei Monaten zum Monatsende bei Wohnraum. Der Gesetzgeber unterstellt, dass Unternehmen mehr Zeit für Standortsuche, Umzug und Kundenkommunikation brauchen — dafür gibt es im Gegenzug keine gestaffelten, wohndauerabhängigen Fristen wie beim Vermieter einer Wohnung.",
  },
  {
    frage: "Kann im Gewerbemietvertrag eine andere Frist vereinbart werden?",
    antwort:
      "Ja, und das ist in der Praxis fast immer der Fall. § 580a BGB ist dispositives Recht — die meisten Gewerbemietverträge regeln Laufzeit, Verlängerungsoptionen und Kündigungsfristen individuell, und diese vertraglichen Regelungen gehen der gesetzlichen Frist vor. Dieser Rechner zeigt den gesetzlichen Auffangfall, der nur greift, wenn Ihr Vertrag dazu schweigt oder sich in ein unbefristetes Mietverhältnis umgewandelt hat.",
  },
  {
    frage: "Gilt diese Frist für Vermieter und Mieter gleichermaßen?",
    antwort:
      "Ja — anders als bei Wohnraum, wo sich die Frist des Vermieters mit der Wohndauer verlängert (§ 573c BGB), gilt die Quartalsfrist nach § 580a Abs. 2 BGB grundsätzlich symmetrisch für beide Vertragsparteien, sofern der Vertrag nichts anderes bestimmt.",
  },
];

export default function GewerbemietkuendigungsfristRechnerPage() {
  return (
    <PageShell
      title="Gewerbemietvertrag Kündigungsfrist Rechner"
      lead={
        <>
          Mit diesem Rechner ermitteln Sie die Kündigungsfrist Ihres
        Gewerbemietvertrags (Laden, Büro, Praxis, Lager) nach § 580a Abs. 2
        BGB: den frühestmöglichen Kündigungstermin zum Quartalsende —
        inklusive korrekter Berücksichtigung von Wochenenden und
        gesetzlichen Feiertagen bei der 3-Werktage-Regel.
        </>
      }
      path={path}
      toolLayout="column"
      tool={<GewerbeMietfristRechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mb-2" aria-labelledby="stichtage-heading">
        <h2 id="stichtage-heading" className="font-serif text-2xl font-bold text-ink-900 mb-4">
          Quartals-Stichtage im Überblick
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-accent-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Gewerbemietvertrag: spätester Kündigungseingang, Vertragsende und Vorlaufzeit je Quartal
            </caption>
            <thead className="bg-accent-50 text-ink-900">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Spätester Kündigungseingang (3. Werktag)
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Wirksamkeit zum (Vertragsende)
                </th>
                <th scope="col" className="px-4 py-2 font-semibold">
                  Vorlaufzeit
                </th>
              </tr>
            </thead>
            <tbody>
              {stichtage.map(([eingang, ende, vorlauf]) => (
                <tr key={eingang} className="border-t border-ink-200">
                  <th scope="row" className="px-4 py-2 font-normal">{eingang}</th>
                  <td className="px-4 py-2 whitespace-nowrap">{ende}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{vorlauf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-ink-600">
          Geht die Kündigung erst nach dem 3. Werktag zu, verschiebt sich das
          Vertragsende um ein Quartal — bis zu ca. 9 Monate Vorlauf
          (Beispiel: Zugang am 15. Januar → Vertragsende 30. September).
        </p>
      </section>

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Kündigungsfrist im Gewerbemietvertrag: die gesetzliche Regel
        </h2>
        <p>
          <strong>Kurz gesagt:</strong> Die gesetzliche Kündigungsfrist im
          Gewerbemietvertrag beträgt je nach Zugangsdatum etwa sechs bis
          neun Monate zum Quartalsende. Bei Geschäftsräumen zählt nicht der
          Monat, sondern das Kalendervierteljahr: Geht Ihre Kündigung
          spätestens am 3. Werktag eines Quartals beim Vertragspartner zu,
          wirkt sie zum Ende des nächsten Quartals. Verpassen Sie diesen
          Stichtag, verschiebt sich der Termin um ein komplettes weiteres
          Quartal. Anders als bei Wohnraum gilt diese Frist symmetrisch für
          Vermieter und Mieter.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Warum meist Ihr Vertrag entscheidet, nicht das Gesetz
        </h2>
        <p>
          § 580a Abs. 2 BGB ist dispositives Recht und greift nur als
          gesetzlicher Auffangfall. Gewerbemietverträge sind in der
          Praxis ganz überwiegend Individualverträge mit eigener
          Laufzeit, Verlängerungsoptionen und einer eigenen
          Kündigungsfrist-Klausel — und diese vertraglichen Regelungen
          gehen der gesetzlichen Frist vor. Es gibt bei Gewerberaum zudem
          keinen gesetzlichen Kündigungsschutz wie bei Wohnraum (keine
          Sozialklausel, kein Widerspruchsrecht). Prüfen Sie deshalb
          zuerst Ihren Vertrag — dieser Rechner zeigt Ihnen nur, welche
          Frist gilt, wenn der Vertrag dazu nichts sagt oder sich in ein
          unbefristetes Mietverhältnis umgewandelt hat (§ 545 BGB).
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Befristeter oder unbefristeter Gewerbemietvertrag?
        </h2>
        <p>
          Ein befristeter Vertrag endet mit Ablauf der Laufzeit und ist
          ordentlich nur kündbar, wenn er das ausdrücklich vorsieht. Die
          Quartalsfrist im Rechner gilt für unbefristete Verträge. Seit dem
          1. Januar 2025 genügt für Gewerbemietverträge mit mehr als einem
          Jahr Laufzeit die Textform; fehlt auch sie, gilt der Vertrag als
          unbefristet und ist mit der gesetzlichen Frist kündbar (§ 578
          Abs. 1 Satz 2, § 550 BGB). Den Gesetzestext finden Sie bei{" "}
          <a
            href="https://www.gesetze-im-internet.de/bgb/__580a.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-700 underline"
          >
            gesetze-im-internet.de (§ 580a BGB)
          </a>
          .
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <ToolCta
          href="/blog/gewerbemietvertrag-kuendigungsfrist"
          title="Vertiefung: Fristen, Beispiele & Textform-Regeln"
          description="Ausführlicher Ratgeber mit Beispielen mit Datum, Werktag-Regeln und den häufigsten Fehlern bei der Kündigung von Gewerberaum."
        />
        <ToolCta
          href="/gewerbe"
          title="Gewerbemietrecht im Überblick"
          description="Quartalsfrist, Form und typische Vertragsklauseln beim Gewerbemietvertrag erklärt."
        />
        <ToolCta
          href="/wohnen/mietkuendigung-rechner"
          title="Wohnung statt Gewerberaum gemietet?"
          description="Für Wohnraum gilt eine andere gesetzliche Frist (§ 573c BGB, 3-Werktage-Regel zum Monatsende) — zum Mietkündigungsfristrechner für Wohnraum."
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
