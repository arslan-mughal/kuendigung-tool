import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

const path = "/ueber-uns";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride(path);
  return buildPageMetadata(path, {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Über uns – kostenlose Kündigungstools im Browser",
    },
    description:
      override?.metaDescription?.trim() ||
      "Wer hinter den kostenlosen Kündigungstools steht: Methodik nach BGB-Quellen, Datenschutz durch Browser-Verarbeitung und klare Grenzen. 100 % kostenlos.",
    alternates: { canonical: path },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${siteConfig.url}${path}#webpage`,
  url: `${siteConfig.url}${path}`,
  name: "Über uns – kostenlose Kündigungstools im Browser",
  inLanguage: "de-DE",
  isPartOf: { "@id": `${siteConfig.url}/#website` },
};

const faq = [
  {
    frage: "Warum ist alles kostenlos?",
    antwort:
      "Weil die Werkzeuge bewusst schlank gebaut sind: Es gibt keinen Versandservice, kein Kundenkonto und keine bezahlte Zusatzleistung, die querfinanziert werden müsste. Die Seite finanziert sich — sofern Werbung geschaltet ist — über dezente Anzeigen, nicht über Ihre Daten oder Gebühren.",
  },
  {
    frage: "Wer prüft die Inhalte?",
    antwort:
      "Die Rechner und Ratgeber bilden die gesetzlichen Regelfälle des Bürgerlichen Gesetzbuchs ab und nennen jeweils die Rechtsgrundlage, damit Sie jedes Ergebnis selbst nachprüfen können. Eine individuelle Prüfung durch eine Rechtsanwältin oder einen Rechtsanwalt ersetzen sie nicht — bei komplexen Fällen empfehlen wir, rechtlichen Rat einzuholen.",
  },
  {
    frage: "Speichern Sie meine eingegebenen Daten?",
    antwort:
      "Nein. Berechnungen und die PDF-Erstellung laufen vollständig in Ihrem Browser ab. Name, Adresse und alle anderen Angaben, die Sie in ein Formular eintragen, werden nicht an einen Server übertragen und nicht gespeichert. Details stehen in unserer Datenschutzerklärung.",
  },
];

export default function UeberUnsPage() {
  return (
    <PageShell
      adScope="none"
      eyebrow="Über uns"
      title="Kostenlose Kündigungstools — ohne Anmeldung, ohne Datenspeicherung"
      lead={
        <>
          Diese Seite hilft Menschen, Kündigungen formal korrekt und
        fristgerecht umzusetzen: mit Rechnern für Kündigungsfristen und
        Generatoren für Kündigungsschreiben als PDF. Alles kostenlos,
        alles direkt im Browser.
        </>
      }
      path={path}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">Was diese Seite bietet</h2>
        <p>
          Eine Kündigung scheitert selten am Willen, sondern an Frist und
        Form. Deshalb gibt es hier zwei Arten von Werkzeugen:{" "}
          <strong>Rechner</strong>, die Ihren frühestmöglichen
        Kündigungstermin ermitteln — für Arbeitsverträge, Mietwohnungen,
        Gewerbemietverträge, dazu Stundenlohn und Überstunden — und{" "}
          <strong>Generatoren</strong>, die aus Ihren Angaben ein formal
        korrektes Kündigungsschreiben oder einen Aufhebungsvertrag-Entwurf
        als PDF erzeugen. Ergänzt werden sie durch Ratgeber und Muster, die
        die rechtlichen Grundlagen erklären.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          So arbeiten wir: Methodik und Quellen
        </h2>
        <p>
          Kündigungsfristen sind Rechtsfragen — deshalb legen wir offen,
        woher jede Regel stammt. Grundlage der Rechner und Ratgeber sind
        die Gesetze selbst, insbesondere:
        </p>
        <ul className="list-disc list-inside space-y-1 text-ink-700">
          <li>§ 622 BGB — Kündigungsfristen im Arbeitsverhältnis</li>
          <li>§ 623 BGB — Schriftform der Kündigung</li>
          <li>§ 626 BGB — außerordentliche Kündigung aus wichtigem Grund</li>
          <li>§ 568 und § 573c BGB — Form und Frist bei Wohnraummiete</li>
          <li>§ 580a BGB — Kündigungsfrist bei Gewerberaummiete</li>
        </ul>
        <p>
          Jeder Rechner zeigt Stichtag, Frist und Norm an und berücksichtigt
        Wochenenden sowie gesetzliche Feiertage — damit Sie das Ergebnis
        selbst prüfen können. Die Gesetzestexte verlinken wir auf{" "}
          <a
            href="https://www.gesetze-im-internet.de/bgb/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-700 underline"
          >
            gesetze-im-internet.de
          </a>
          , das Portal des Bundesministeriums der Justiz. Die Inhalte werden
        regelmäßig gegen den aktuellen Rechtsstand geprüft — Stand: Oktober
        2026.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Datenschutz durch Technik, nicht durch Versprechen
        </h2>
        <p>
          Ein Kündigungsschreiben enthält Ihre sensibelsten Daten. Deshalb
        ist diese Seite nach dem Prinzip <strong>Privacy by Design</strong>{" "}
        gebaut: Berechnung und PDF-Erstellung laufen vollständig in Ihrem
        Browser ab. Es gibt keine Registrierung, kein Kundenkonto und keine
        Server-Speicherung Ihrer Eingaben — was Sie eintippen, verlässt Ihr
        Gerät nicht. Mehr dazu in der{" "}
          <Link href="/datenschutz" className="text-accent-700 underline">
            Datenschutzerklärung
          </Link>
          .
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Unsere Grenzen — offen ausgesprochen
        </h2>
        <p>
          Die Werkzeuge bilden die <strong>gesetzliche Regel für den
        Standardfall</strong> ab. Sie erkennen keine abweichenden
        Vertragsklauseln, keine Tarifverträge und keine Sonderfälle — und
        sie sind <strong>keine Rechtsberatung</strong>. Bei Streitfällen,
        komplexen Vertragskonstellationen oder wenn viel auf dem Spiel
        steht, empfehlen wir die Beratung durch eine Fachanwältin oder einen
        Fachanwalt für Arbeits- bzw. Mietrecht. Hinweise auf Fehler in
        unseren Inhalten nehmen wir über das{" "}
          <Link href="/kontakt" className="text-accent-700 underline">
            Kontaktformular
          </Link>{" "}
        dankbar entgegen.
        </p>
      </div>

      <FaqSection items={faq} />

      <p className="mt-10 text-sm text-ink-600">
        Zuletzt aktualisiert: Oktober 2026 · Verantwortlich für den Inhalt:{" "}
        [PLATZHALTER: Name / Betreiber wie im{" "}
        <Link href="/impressum" className="underline">
          Impressum
        </Link>
        ]
      </p>
    </PageShell>
  );
}
