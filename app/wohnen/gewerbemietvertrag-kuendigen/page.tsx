import type { Metadata } from "next";
import GewerbeMietfristRechnerForm from "@/components/GewerbeMietfristRechnerForm";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gewerbemietvertrag Kündigungsfrist berechnen (§ 580a BGB) — kostenlos",
  description:
    "Kostenloser Rechner für die Kündigungsfrist im Gewerbemietvertrag nach § 580a Abs. 2 BGB: ermitteln Sie den gesetzlichen Kündigungstermin zum Quartalsende inklusive 3-Werktage-Regel — und warum bei Gewerberaum meist Ihr Vertrag entscheidet, nicht das Gesetz.",
  alternates: { canonical: "/wohnen/gewerbemietvertrag-kuendigen" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Gewerbemietkündigungsfristrechner",
  url: `${siteConfig.url}/wohnen/gewerbemietvertrag-kuendigen`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die gesetzliche Kündigungsfrist für Gewerbemietverträge nach § 580a Abs. 2 BGB.",
};

const faq = [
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

export default function GewerbemietkuendigungsfristrechnerPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Gewerbemietvertrag: Kündigungsfrist berechnen
      </h1>
      <p className="text-ink-600 mb-8">
        Ermitteln Sie den gesetzlich frühestmöglichen Kündigungstermin für
        Ihren Gewerbemietvertrag (Laden, Büro, Praxis, Lager) nach § 580a
        Abs. 2 BGB — inklusive korrekter Berücksichtigung von Wochenenden
        und gesetzlichen Feiertagen bei der Quartals-Stichtagsregel.
      </p>

      <GewerbeMietfristRechnerForm />

      <div className="mt-12 space-y-4 text-sm text-ink-700">
        <h2 className="text-lg font-semibold text-ink-900">
          Die Quartalsfrist nach § 580a Abs. 2 BGB einfach erklärt
        </h2>
        <p>
          Bei Geschäftsräumen zählt nicht der Monat, sondern das
          Kalendervierteljahr: Geht Ihre Kündigung spätestens am 3.
          Werktag eines Quartals beim Vertragspartner zu, wirkt sie zum
          Ende des nächsten Quartals — macht je nach Zugangsdatum gut
          sechs Monate Vorlauf. Verpassen Sie diesen Stichtag, verschiebt
          sich der Termin um ein komplettes weiteres Quartal, also auf bis
          zu neun Monate. Anders als bei Wohnraum gilt diese Frist
          symmetrisch für Vermieter und Mieter.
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
      </div>

      <div className="mt-8">
        <ToolCta
          href="/wohnen/mietkuendigung-rechner"
          title="Wohnung statt Gewerberaum gemietet?"
          description="Für Wohnraum gilt eine andere gesetzliche Frist (§ 573c BGB, 3-Werktage-Regel zum Monatsende) — zum Mietkündigungsfristrechner für Wohnraum."
        />
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
