import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

const path = "/gewerbe";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride(path);
  return buildPageMetadata(path, {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Gewerbemietvertrag kündigen: Fristen & Muster 2026",
    },
    description:
      override?.metaDescription?.trim() ||
      "Gewerbemietvertrag kündigen: Quartalsfrist nach § 580a BGB, Stichtage, Form und typische Vertragsklauseln erklärt. Kostenlose Rechner und Muster – ohne Anmeldung.",
    alternates: { canonical: path },
    openGraph: {
      title: "Gewerbemietvertrag kündigen: Fristen, Stichtage & Muster",
      url: path,
      type: "website",
      locale: "de_DE",
    },
  });
}

const faq = [
  {
    frage: "Kann ich einen befristeten Gewerbemietvertrag ordentlich kündigen?",
    antwort:
      "Grundsätzlich nein: Ein befristeter Vertrag endet mit Ablauf der vereinbarten Laufzeit (§ 542 Abs. 2 BGB). Eine ordentliche Kündigung ist nur möglich, wenn der Vertrag sie ausdrücklich vorsieht — etwa über eine Verlängerungsoption mit Kündigungsmöglichkeit. Eine außerordentliche Kündigung setzt einen wichtigen Grund voraus (§ 543 BGB).",
  },
  {
    frage: "Gilt die Kündigungsfrist für Mieter und Vermieter gleichermaßen?",
    antwort:
      "Ja. Anders als bei Wohnraum, wo sich die Frist des Vermieters mit der Wohndauer verlängert (§ 573c BGB), gilt die Quartalsfrist nach § 580a Abs. 2 BGB grundsätzlich symmetrisch für beide Vertragsparteien — sofern der Vertrag nichts anderes bestimmt.",
  },
  {
    frage: "Muss die Kündigung eines Gewerbemietvertrags schriftlich erfolgen?",
    antwort:
      "Gesetzlich ist die Kündigung formfrei, aber fast jeder Gewerbemietvertrag verlangt die Schriftform — und diese Klausel bindet Sie. Seit dem 1. Januar 2025 genügt für Verträge mit mehr als einem Jahr Laufzeit die Textform; fehlt auch sie, gilt der Vertrag als unbefristet (§ 578 Abs. 1 Satz 2, § 550 BGB). Versenden Sie die Kündigung in jedem Fall schriftlich und mit Zugangsnachweis.",
  },
];

export default function GewerbePage() {
  return (
    <PageShell
      eyebrow="Gewerbemietrecht"
      title="Gewerbemietvertrag kündigen: Fristen, Stichtage & Muster"
      lead={
        <>
          Laden, Büro, Praxis oder Lager gekündigt? Bei Geschäftsräumen
        gelten andere Regeln als bei einer Wohnung: längere Fristen zum
        Quartalsende, kein gesetzlicher Kündigungsschutz — und fast immer
        entscheidet Ihr Vertrag, nicht das Gesetz.
        </>
      }
      path={path}
    >
      <div className="page-prose">
        <p>
          Wer Geschäftsräume mietet, kündigt unter anderen Vorzeichen als
        ein Wohnungsmieter. Das Gesetz geht davon aus, dass Unternehmen
        mehr Vorlauf für Standortsuche, Umzug und Kundenkommunikation
        brauchen — und räumt ihnen dafür keinen sozialen Kündigungsschutz
        ein: keine Sozialklausel, kein Widerspruchsrecht, keine gestaffelten
        Vermieterfristen. Stattdessen zählt das{" "}
          <strong>Kalendervierteljahr</strong>.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Die gesetzliche Kündigungsfrist: Quartalsende nach § 580a BGB
        </h2>
        <p>
          Greift keine vertragliche Regelung, gilt § 580a Abs. 2 BGB: Geht
        die Kündigung <strong>spätestens am 3. Werktag eines Quartals</strong>{" "}
        zu, endet der Vertrag zum Ende des <strong>nächsten</strong> Quartals
        — geht sie später zu, erst zum Ende des{" "}
          <strong>übernächsten</strong> Quartals. Je nach Zugangsdatum liegen
        damit zwischen Kündigung und Vertragsende rund sechs bis neun
        Monate. Der Samstag zählt als Werktag, Sonntage und Feiertage
        nicht. Ein verpasster Stichtag kostet Sie ein komplettes weiteres
        Quartal Miete.
        </p>
        <p>
          Ermitteln Sie Ihren konkreten Stichtag und das Vertragsende mit
        unserem Rechner — er berücksichtigt Wochenenden und Feiertage bei
        der 3-Werktage-Regel automatisch:
        </p>
      </div>

      <div className="mt-6 mb-8">
        <ToolCta
          href="/gewerbe/gewerbemietkuendigungsfrist-rechner"
          title="Gewerbemietvertrag Kündigungsfrist Rechner"
          description="Stichtag, Vertragsende und Fristwahrung nach § 580a BGB berechnen — kostenlos, ohne Anmeldung."
        />
      </div>

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Warum meist Ihr Vertrag entscheidet, nicht das Gesetz
        </h2>
        <p>
          § 580a BGB ist <strong>dispositives Recht</strong> — ein
        gesetzlicher Auffangfall. Gewerbemietverträge sind in der Praxis
        fast immer Individualverträge mit eigener Laufzeit,
        Verlängerungsoptionen und einer eigenen Kündigungsfrist-Klausel.
        Diese vertraglichen Regelungen gehen der gesetzlichen Frist vor.
        Prüfen Sie deshalb zuerst Ihre Unterlagen: Welche Laufzeit wurde
        vereinbart? Gibt es eine Verlängerungsklausel, die eine Kündigung
        erfordert? Welche Frist steht im Vertrag?
        </p>
        <p>
          Achten Sie außerdem auf die <strong>Form</strong>: Viele Verträge
        verlangen die Schriftform für die Kündigung. Seit dem 1. Januar 2025
        genügt für Gewerbemietverträge mit mehr als einem Jahr Laufzeit die
        Textform; fehlt auch sie, gilt der Vertrag als unbefristet und ist
        mit der gesetzlichen Frist kündbar (§ 578 Abs. 1 Satz 2, § 550
        BGB). Den Gesetzestext finden Sie bei{" "}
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

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Befristeter oder unbefristeter Vertrag?
        </h2>
        <p>
          Ein <strong>befristeter</strong> Gewerbemietvertrag endet mit
        Ablauf der Laufzeit und ist ordentlich nur kündbar, wenn er das
        ausdrücklich vorsieht. Die Quartalsfrist gilt für{" "}
          <strong>unbefristete</strong> Verträge — und für befristete, die
        sich durch stillschweigende Fortsetzung in ein unbefristetes
        Mietverhältnis umgewandelt haben (§ 545 BGB). Im Zweifel klärt ein
        Blick in Ihren Vertrag, zu welcher Gruppe Sie gehören.
        </p>
        <p>
          Eine <strong>Wohnung</strong> statt Geschäftsräume gemietet? Dann
        gelten die kürzeren Wohnraumfristen — drei Monate mit der
        3-Werktage-Regel zum Monatsende (§ 573c BGB):{" "}
          <Link href="/wohnen/mietkuendigung-rechner" className="text-accent-700 underline">
            Mietkündigungsfrist berechnen
          </Link>
          .
        </p>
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
    </PageShell>
  );
}
