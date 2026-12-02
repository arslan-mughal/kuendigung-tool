import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/handyvertrag-kuendigen");
  return buildPageMetadata("/handyvertrag-kuendigen", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Handyvertrag kündigen 2026 – Fristen & Vorlage",
    },
    description:
      override?.metaDescription?.trim() ||
      "Handyvertrag kündigen: Mindestlaufzeit, Verlängerung, Preiserhöhung, Umzug, Rufnummernmitnahme und Gerätevertrag. Mit Vorlage für Telekom, o2 und andere Anbieter.",
    alternates: { canonical: "/handyvertrag-kuendigen" },
  });
}

const faq = [
  {
    frage: "Wie lange ist die Kündigungsfrist beim Handyvertrag?",
    antwort:
      "Zum Ende der Mindestlaufzeit entscheidet der Vertrag; bei Verträgen ab dem 1. März 2022 darf die Frist in AGB höchstens einen Monat betragen. Nach stillschweigender Verlängerung ist der Vertrag nach § 56 TKG jederzeit mit einem Monat Frist und ohne Kosten kündbar.",
  },
  {
    frage: "Verlängert sich der Handyvertrag um weitere 12 Monate?",
    antwort:
      "Nach Ablauf der Mindestlaufzeit darf er sich nur auf unbestimmte Zeit verlängern und ist dann jederzeit mit einem Monat Frist kündbar (§ 56 TKG). Eine erneute feste Verlängerung um 12 Monate ist damit nicht die gesetzliche Regel.",
  },
  {
    frage: "Kann ich bei einer Preiserhöhung sofort kündigen?",
    antwort:
      "Bei einer einseitigen Vertragsänderung kann § 57 TKG ein Kündigungsrecht ohne Frist und ohne Kosten geben. Es muss innerhalb von drei Monaten nach ordnungsgemäßer Mitteilung erklärt werden und wirkt frühestens zum Änderungszeitpunkt. Ausnahmen gelten unter anderem für ausschließlich vorteilhafte oder gesetzlich vorgeschriebene Änderungen.",
  },
  {
    frage: "Endet der alte Vertrag durch die Rufnummernmitnahme?",
    antwort:
      "Nein. Die Nummer kann auch vor Vertragsende portiert werden, der alte Vertrag läuft aber bis zu seinem Ende weiter. Nach Vertragsende kann die Portierung noch bis zu einem Monat später verlangt werden (§ 59 TKG).",
  },
  {
    frage: "Enden die Handy-Raten mit der Tarifkündigung?",
    antwort:
      "Nicht automatisch. Ist das Gerät Teil eines Paketangebots, gelten besondere Regeln des § 66 TKG. Bei einem getrennten Raten- oder Kreditvertrag können die Raten weiterlaufen, obwohl der Mobilfunktarif endet.",
  },
];

export default function HandyvertragKuendigenPage() {
  return (
    <PageShell
      title="Handyvertrag kündigen"
      lead={
        <>
          Mindestlaufzeit, Verlängerung und Gerätevertrag sind drei
          verschiedene Fragen. Das TKG begrenzt die Laufzeit und gibt nach
          der Verlängerung ein monatliches Kündigungsrecht.
        </>
      }
      path="/handyvertrag-kuendigen"
    >
      <div className="page-prose page-prose--flush">
        <h2>Mindestlaufzeit und Verlängerung</h2>
        <p>
          Die anfängliche Laufzeit darf bei Verbrauchern höchstens 24 Monate
          betragen; der Anbieter muss auch einen Vertrag mit höchstens
          12 Monaten anbieten (§ 56 TKG). Die Frist zum Ende der
          Mindestlaufzeit steht im Vertrag. Bei Verträgen ab dem 1. März
          2022 darf sie in AGB höchstens einen Monat betragen
          (§ 309 Nr. 9 BGB); ältere Verträge können noch längere Fristen
          enthalten.
        </p>
        <p>
          Verlängert sich der Vertrag stillschweigend, läuft er auf
          unbestimmte Zeit weiter und ist <strong>jederzeit mit einem Monat
          Frist</strong> kündbar. Der Anbieter muss vorher auf einem
          dauerhaften Datenträger über Verlängerung, Vermeidung und dieses
          Kündigungsrecht informieren.
        </p>

        <h2>Kündigung Handyvertrag Vorlage</h2>
        <blockquote>
          <p>
            Betreff: Kündigung meines Mobilfunkvertrags, Kundennummer
            [Nummer], Rufnummer [Nummer]
          </p>
          <p>
            Sehr geehrte Damen und Herren, hiermit kündige ich meinen
            Mobilfunkvertrag fristgerecht zum [Datum], hilfsweise zum
            nächstmöglichen Zeitpunkt. Bitte bestätigen Sie mir den Eingang
            dieser Kündigung und das genaue Vertragsende schriftlich. Eine
            Rufnummernmitnahme behalte ich mir vor. Mit freundlichen Grüßen,
            [Name und Anschrift]
          </p>
        </blockquote>
        <p>
          Nutzen Sie bei einem online abschließbaren Vertrag auch den
          Kündigungsbutton nach § 312k BGB und speichern Sie die
          Eingangsbestätigung. Eine telefonische Kündigung ohne schriftliche
          Bestätigung ist schwer nachzuweisen.
        </p>

        <h2>Telekom Handyvertrag kündigen</h2>
        <p>
          Für Telekom gelten dieselben gesetzlichen Grundregeln wie für
          andere Anbieter; Enddatum und Frist stehen in Ihrer
          Vertragszusammenfassung und den AGB Ihres Tarifs. Adresse und
          Online-Weg finden Sie auf der Seite{" "}
          <Link href="/kuendigung/telekom">Telekom kündigen</Link>.
        </p>

        <h2>o2 Handyvertrag kündigen</h2>
        <p>
          Auch bei o2 entscheiden Vertragszusammenfassung, Rechnung und
          aktuelle AGB über das konkrete Enddatum. Verlassen Sie sich nicht
          auf alte Hilfeseiten mit pauschalen drei Monaten oder einer
          12-monatigen Verlängerung. Die Anbieter-Anleitung steht unter{" "}
          <Link href="/kuendigung/o2">o2 kündigen</Link>. Weitere Anleitungen:{" "}
          <Link href="/kuendigung/vodafone">Vodafone</Link>,{" "}
          <Link href="/kuendigung/1und1">1&amp;1</Link> und{" "}
          <Link href="/kuendigung/congstar">Congstar</Link>.
        </p>

        <h2>Preiserhöhung und Vertragsänderung</h2>
        <p>
          Ändert der Anbieter einseitig Vertragsbedingungen, kann § 57 TKG
          ein Recht zur Kündigung ohne Frist und ohne Kosten geben. Die
          Erklärung muss innerhalb von drei Monaten nach der Mitteilung
          erfolgen und wirkt frühestens zum Änderungsdatum. Prüfen Sie die
          Mitteilung genau: Sie muss Inhalt, Zeitpunkt und Kündigungsrecht
          nennen. Rein vorteilhafte, rein verwaltungstechnische oder
          gesetzlich vorgeschriebene Änderungen lösen dieses Recht nicht aus.
        </p>

        <h2>Umzug, Anbieterwechsel und Rufnummer</h2>
        <ul>
          <li>
            <strong>Umzug:</strong> Der Anbieter muss die Leistung am neuen
            Wohnort fortsetzen, wenn er sie dort anbietet. Nur wenn die
            vertragliche Leistung dort nicht angeboten wird, besteht ein
            Kündigungsrecht mit einem Monat Frist (§ 60 TKG).
          </li>
          <li>
            <strong>Anbieterwechsel:</strong> Der neue Anbieter steuert
            Wechsel und Rufnummernmitnahme (§ 59 TKG).
          </li>
          <li>
            <strong>Portierung:</strong> Sie beendet den Altvertrag nicht.
            Nach Vertragsende bleibt für die Mitnahme noch ein Monat Zeit.
          </li>
          <li>
            <strong>Gerät:</strong> Paketvertrag und getrennter
            Ratenvertrag müssen unterschieden werden; Raten können
            weiterlaufen.
          </li>
        </ul>

        <h2>Checkliste</h2>
        <ol>
          <li>Vertragszusammenfassung, Mindestlaufzeit und Enddatum prüfen.</li>
          <li>Kündigungsbutton oder Textform mit Zugangsnachweis nutzen.</li>
          <li>Eingang und Vertragsende schriftlich bestätigen lassen.</li>
          <li>Portierung beim neuen Anbieter rechtzeitig beauftragen.</li>
          <li>Geräte- oder Ratenvertrag getrennt prüfen.</li>
          <li>Letzte Rechnung und Abbuchungen kontrollieren.</li>
        </ol>

        <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
