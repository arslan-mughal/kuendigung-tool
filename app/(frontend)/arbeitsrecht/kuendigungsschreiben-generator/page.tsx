import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import { Suspense } from "react";
import Link from "next/link";
import LetterGeneratorForm from "@/components/LetterGeneratorForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/kuendigungsschreiben-generator");
  return buildPageMetadata("/arbeitsrecht/kuendigungsschreiben-generator", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kündigungsschreiben erstellen: kostenlose Vorlage 2026",
    },
    description:
      override?.metaDescription?.trim() ||
      "Erstellen Sie Ihr Kündigungsschreiben kostenlos online – ohne Anmeldung, 100 % im Browser. DIN-5008-PDF sofort herunterladen, ausdrucken und unterschreiben.",
    alternates: {
      canonical: "/arbeitsrecht/kuendigungsschreiben-generator",
      languages: {
        de: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
        en: `${siteConfig.url}/en/resignation-letter-generator`,
      },
    },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsschreiben-Generator",
  url: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt ein formal korrektes Kündigungsschreiben als PDF im DIN 5008-Format.",
};

const faq = [
  {
    frage: "Ist das erzeugte Kündigungsschreiben rechtsgültig?",
    antwort:
      "Der Generator erstellt ein formal korrektes Schreiben mit allen Pflichtangaben. Rechtswirksam wird es durch Ihre eigenhändige Unterschrift auf dem Ausdruck und die fristgerechte Zustellung beim Arbeitgeber (§ 623 BGB). Eine rein digitale Übermittlung, etwa per E-Mail, genügt der Schriftform nicht.",
  },
  {
    frage: "Muss ich einen Kündigungsgrund im Schreiben nennen?",
    antwort:
      "Nein. Bei einer ordentlichen Kündigung durch den Arbeitnehmer verlangt das Gesetz keine Begründung — der Generator enthält deshalb bewusst kein Begründungsfeld. Was nicht im Schreiben steht, kann Ihnen später nicht ausgelegt werden.",
  },
  {
    frage: "Was bedeutet „hilfsweise zum nächstmöglichen Zeitpunkt“?",
    antwort:
      "Diese Ergänzung schützt Sie, falls der von Ihnen genannte Kündigungstermin rechtlich nicht hält — etwa weil die Frist falsch berechnet war. Dann wirkt die Kündigung automatisch zum nächsten zulässigen Termin, statt unwirksam zu sein. Der Generator fügt die Formulierung auf Wunsch hinzu.",
  },
  {
    frage: "Wie stelle ich das Schreiben am besten zu?",
    antwort:
      "Entscheidend ist der nachweisbare Zugang beim Arbeitgeber. Am sichersten ist die persönliche Übergabe gegen eine schriftliche Empfangsbestätigung. Alternativ dokumentiert ein Einwurfeinschreiben den Einwurf in den Briefkasten. Bewahren Sie immer eine unterschriebene Kopie und den Zustellnachweis auf.",
  },
  {
    frage: "Kann ich eine ausgesprochene Kündigung widerrufen oder zurücknehmen?",
    antwort:
      "Nein. Eine zugegangene Kündigung ist einseitig und endgültig — ein Widerrufsrecht wie bei Online-Käufen gibt es nicht. Nur wenn der Arbeitgeber zustimmt, lässt sich das Arbeitsverhältnis einvernehmlich fortsetzen oder in einen Aufhebungsvertrag umwandeln. Überlegen Sie deshalb vor dem Versand, ob ein Aufhebungsvertrag die bessere Lösung wäre.",
  },
];

export default function KuendigungsschreibenGeneratorPage() {
  return (
    <PageShell
      title="Kündigungsschreiben erstellen – kostenlose Vorlage als PDF"
      lead={
        <>
          Füllen Sie das Formular aus und laden Sie Ihr fertiges,
        rechtssicher formatiertes Kündigungsschreiben als PDF herunter —
        wahlweise als ordentliche oder fristlose Kündigung.
        </>
      }
      path="/arbeitsrecht/kuendigungsschreiben-generator"
      tool={
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <LetterGeneratorForm />
      </Suspense>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-prose">
        <p>
          Ein Kündigungsschreiben zu erstellen ist in wenigen Minuten
        erledigt — vorausgesetzt, Frist und Kündigungstermin stehen fest.
        Dieser kostenlose Generator führt Sie durch die wenigen Angaben,
        die ein wirksames Kündigungsschreiben braucht, und erzeugt daraus
        ein formal korrektes PDF im DIN-5008-Format: bereit zum Ausdrucken,
        Unterschreiben und Zustellen.
        </p>
        <p>
          Der häufigste Fehler bei einer Kündigung ist nicht der Text,
        sondern das Datum. Tragen Sie deshalb zuerst Ihren korrekten
        Kündigungstermin ein — oder berechnen Sie ihn vorher mit unserem{" "}
          <Link href="/arbeitsrecht/kuendigungsfrist-rechner" className="text-accent-700 underline">
            Kündigungsfristrechner
          </Link>{" "}
        und übernehmen Sie das Ergebnis per Klick in dieses Formular. Das
        erspart Rechenfehler und die ärgerliche Folge einer zu spät
        wirksam werdenden Kündigung.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          So funktioniert der Generator in 3 Schritten
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-ink-700">
          <li>
            <strong>Angaben eintragen:</strong> Name und Adresse, Arbeitgeber,
          Kündigungsart (ordentlich oder fristlos) und der Kündigungstermin.
          Auf Wunsch bitten Sie zusätzlich um eine schriftliche
          Kündigungsbestätigung und ein qualifiziertes Arbeitszeugnis.
          </li>
          <li>
            <strong>Vorschau prüfen:</strong> Das Schreiben erscheint sofort
          im korrekten Geschäftsbrief-Format. Kontrollieren Sie Datum und
          Termin — der Termin entscheidet über die Wirksamkeit Ihrer
          Kündigung.
          </li>
          <li>
            <strong>PDF herunterladen und unterschreiben:</strong> Ausdrucken,
          eigenhändig unterschreiben (§ 623 BGB) und zustellen — persönlich
          gegen Empfangsbestätigung oder per Einwurfeinschreiben.
          </li>
        </ol>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Was in ein Kündigungsschreiben gehört
        </h2>
        <p>
          Ein wirksames Kündigungsschreiben ist inhaltlich schlank. Diese
        fünf Bausteine müssen stimmen:
        </p>
        <ul className="list-disc list-inside space-y-2 text-ink-700">
          <li>
            <strong>Absender und Empfänger:</strong> Ihr vollständiger Name
          und Ihre Adresse oben, darunter Name und Adresse des Arbeitgebers.
          Achten Sie auf die korrekte Firmenbezeichnung — im Zweifel steht
          sie in Ihrem Arbeitsvertrag.
          </li>
          <li>
            <strong>Betreff:</strong> Eine eindeutige Betreffzeile, etwa
          „Kündigung meines Arbeitsvertrags zum 31. März 2026“. Das vermeidet
          jede Deutung und ordnet Ihr Schreiben sofort richtig zu.
          </li>
          <li>
            <strong>Kündigungserklärung und Kündigungszeitpunkt:</strong> Der
          Kernsatz lautet sinngemäß: „Hiermit kündige ich mein
          Arbeitsverhältnis ordentlich zum …“ Ergänzen Sie „hilfsweise zum
          nächstmöglichen Zeitpunkt“, falls der genannte Termin rechtlich
          nicht haltbar sein sollte — eine übliche und sinnvolle Absicherung.
          </li>
          <li>
            <strong>Eigenhändige Unterschrift (§ 623 BGB):</strong> Das Gesetz
          verlangt zwingend die Schriftform. Drucken Sie das PDF aus und
          unterschreiben Sie per Hand. Eine eingescannte Unterschrift, ein
          Foto oder eine E-Mail erfüllen die Form nicht — die Kündigung wäre
          unwirksam.
          </li>
          <li>
            <strong>Kündigungsbestätigung:</strong> Bitten Sie schriftlich um
          die Bestätigung des Eingangs und des Beendigungsdatums. Diesen
          Nachweis brauchen Sie unter anderem für die Agentur für Arbeit.
          </li>
        </ul>
        <p>
          Ausführliche Formulierungsbeispiele finden Sie in unserem{" "}
          <Link href="/arbeitsrecht/kuendigungsschreiben-muster" className="text-accent-700 underline">
            Kündigungsschreiben-Muster-Ratgeber
          </Link>
          .
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Warum ohne Anmeldung und direkt im Browser
        </h2>
        <p>
          Ein Kündigungsschreiben enthält Ihre sensibelsten Daten: Name,
        Adresse und Beschäftigungsdetails. Bei uns bleiben diese Angaben
        genau dort, wo sie hingehören — auf Ihrem Gerät. Die PDF-Erstellung
        läuft vollständig in Ihrem Browser ab: Es wird kein Konto angelegt,
        keine E-Mail-Adresse abgefragt und nichts an einen Server gesendet.
        </p>
        <p>
          Viele Anbieter locken mit kostenlosen Vorlagen und verdienen dann
        am Versand oder an Ihren Daten. Dieses Werkzeug ist bewusst anders
        gebaut: ein reines Hilfsmittel ohne Vertriebsstrecke. Wenn Sie das
        Schreiben versenden möchten, drucken Sie es aus und wählen den Weg
        selbst — persönlich, per Boten oder per Einschreiben.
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
