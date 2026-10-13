import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import PageShell from "@/components/PageShell";
import LegalAside from "@/components/LegalAside";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/datenschutz", {
    robots: { index: false, follow: true },
  });
}

export default function DatenschutzPage() {
  return (
    <PageShell adScope="none" title="Datenschutzerklärung" aside={<LegalAside current="/datenschutz" />}>
      <div className="prose prose-slate max-w-none prose-a:text-accent-700">
      <p className="text-sm text-warn-900 bg-warn-50 border border-warn-300 rounded-lg p-4 mb-6">
        ⚠️ Vorlage nach Art. 13 DSGVO — vor dem Launch alle [PLATZHALTER]
        mit den tatsächlichen Angaben füllen und um jeden Dienst ergänzen,
        der tatsächlich eingesetzt wird (z. B. Google Analytics, AdSense,
        Cookie-Consent). Kein Ersatz für eine rechtliche Prüfung.
      </p>

      <h2 className="font-semibold mt-6 mb-2">1. Verantwortlicher</h2>
      <p>
        Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO)
        ist:
      </p>
      <p>
        [PLATZHALTER: Name bzw. Firmenname — wie im Impressum]
        <br />
        [PLATZHALTER: Anschrift — wie im Impressum]
        <br />
        E-Mail: [PLATZHALTER: E-Mail-Adresse]
      </p>

      <h2 className="font-semibold mt-6 mb-2">2. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei <strong>Vercel Inc.</strong>, 340 S Lemon
        Ave #4133, Walnut, CA 91789, USA, gehostet. Beim Aufruf unserer
        Seiten erfasst der Hosting-Anbieter automatisch technische
        Zugriffsdaten in sogenannten Server-Logfiles. Dies sind insbesondere:
      </p>
      <ul className="list-disc list-inside">
        <li>IP-Adresse des zugreifenden Geräts (ggf. gekürzt)</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>aufgerufene Seite / Datei und übertragene Datenmenge</li>
        <li>Browsertyp, Browserversion und Betriebssystem</li>
        <li>Referrer-URL (zuvor besuchte Seite)</li>
      </ul>
      <p>
        <strong>Zweck und Rechtsgrundlage:</strong> Die Verarbeitung erfolgt
        zur Sicherstellung eines störungsfreien, sicheren Betriebs der
        Website (z. B. Abwehr von Angriffen, Fehleranalyse) auf Grundlage
        von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse). Eine
        Zusammenführung dieser Daten mit anderen Datenquellen findet nicht
        statt.
      </p>
      <p>
        <strong>Drittlandtransfer:</strong> Vercel Inc. hat seinen Sitz in
        den USA. Für die USA liegt kein Angemessenheitsbeschluss der
        EU-Kommission vor; die Übertragung stützt sich auf einen
        Auftragsverarbeitungsvertrag (Data Processing Addendum) mit den
        EU-Standardvertragsklauseln gemäß Art. 46 Abs. 2 lit. c DSGVO.
        [PLATZHALTER: Prüfen und ggf. anpassen, sobald ein anderer
        Hosting-Anbieter oder CDN eingesetzt wird.]
      </p>
      <p>
        <strong>Speicherdauer:</strong> Logfiles werden [PLATZHALTER:
        Speicherdauer angeben, z. B. „für 30 Tage“] gespeichert und danach
        automatisch gelöscht, sofern keine längere Aufbewahrung zur Abwehr
        oder Verfolgung von Angriffen erforderlich ist.
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        3. Rechner und Generatoren: Verarbeitung in Ihrem Browser
      </h2>
      <p>
        Die Kündigungsfristrechner, Gehaltsrechner und
        Kündigungsschreiben-Generatoren auf dieser Website arbeiten{" "}
        <strong>ausschließlich lokal in Ihrem Browser</strong>. Alle Angaben,
        die Sie in die Formulare eintragen (z. B. Name, Adresse,
        Beschäftigungsbeginn), werden nur auf Ihrem Gerät verarbeitet, um
        das Ergebnis zu berechnen bzw. das PDF zu erzeugen. Diese Daten
        werden <strong>nicht an unsere Server übertragen und nicht
        gespeichert</strong>. Es findet insoweit keine Verarbeitung
        personenbezogener Daten durch uns statt.
      </p>

      <h2 className="font-semibold mt-6 mb-2">4. Kontaktformular</h2>
      <p>
        Wenn Sie uns über das Formular auf der{" "}
        <a href="/kontakt">Kontaktseite</a> schreiben, verarbeiten wir die
        von Ihnen angegebenen Daten (Name, E-Mail-Adresse und
        Nachrichteninhalt), um Ihre Anfrage zu beantworten.
      </p>
      <p>
        <strong>Zweck und Rechtsgrundlage:</strong> Bearbeitung und
        Beantwortung Ihrer Anfrage auf Grundlage von Art. 6 Abs. 1 lit. b
        DSGVO (vorvertragliche Maßnahme / Vertrag) bzw. Art. 6 Abs. 1 lit.
        f DSGVO (berechtigtes Interesse an der Bearbeitung von Anfragen).
      </p>
      <p>
        <strong>Speicherdauer:</strong> Die Nachrichten werden
        [PLATZHALTER: Speicherdauer angeben, z. B. „bis zum Abschluss der
        Bearbeitung Ihrer Anfrage und danach für 12 Monate“] aufbewahrt und
        anschließend gelöscht, sofern keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen. [PLATZHALTER: E-Mail-Dienst
        für den Versand benennen, z. B. Resend, inkl. Auftragsverarbeitung.]
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        5. Cookies, Analyse und Werbung — nur falls eingesetzt
      </h2>
      <p>
        [PLATZHALTER: Diesen Abschnitt nur ausfüllen, wenn tatsächlich
        Dienste wie Google Analytics, Google AdSense oder vergleichbare
        Analyse-/Werbedienste eingebunden sind. Dann jeweils benennen:
        Anbieter mit Anschrift, Zweck, Rechtsgrundlage (in der Regel Art. 6
        Abs. 1 lit. a DSGVO / Einwilligung über ein Consent-Banner),
        Speicherdauer, Drittlandtransfer (USA) und Widerspruchs- bzw.
        Widerrufsmöglichkeit. Solange keine solchen Dienste aktiv sind,
        diesen Abschnitt entfernen.]
      </p>

      <h2 className="font-semibold mt-6 mb-2">6. Empfänger von Daten</h2>
      <p>
        Personenbezogene Daten werden nur an Dritte übermittelt, soweit dies
        für den Betrieb der Website erforderlich ist — insbesondere an den
        Hosting-Anbieter (siehe Ziffer 2) und ggf. den E-Mail-Dienst für das
        Kontaktformular (siehe Ziffer 4). Mit diesen Dienstleistern bestehen
        Auftragsverarbeitungsverträge nach Art. 28 DSGVO. Eine Übermittlung
        an sonstige Dritte oder eine werbliche Nutzung Ihrer Daten findet
        nicht statt.
      </p>

      <h2 className="font-semibold mt-6 mb-2">7. Ihre Rechte</h2>
      <p>
        Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie
        betreffenden personenbezogenen Daten:
      </p>
      <ul className="list-disc list-inside">
        <li>
          <strong>Recht auf Auskunft</strong> (Art. 15 DSGVO): ob und welche
          Daten wir über Sie verarbeiten;
        </li>
        <li>
          <strong>Recht auf Berichtigung</strong> (Art. 16 DSGVO):
          Korrektur unrichtiger oder Vervollständigung unvollständiger
          Daten;
        </li>
        <li>
          <strong>Recht auf Löschung</strong> (Art. 17 DSGVO): Löschung Ihrer
          Daten, soweit keine Aufbewahrungspflichten entgegenstehen;
        </li>
        <li>
          <strong>Recht auf Einschränkung der Verarbeitung</strong> (Art. 18
          DSGVO);
        </li>
        <li>
          <strong>Recht auf Datenübertragbarkeit</strong> (Art. 20 DSGVO):
          Herausgabe Ihrer Daten in einem strukturierten, gängigen Format;
        </li>
        <li>
          <strong>Recht auf Widerspruch</strong> (Art. 21 DSGVO): Widerspruch
          gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO;
        </li>
        <li>
          <strong>Recht auf Widerruf</strong> (Art. 7 Abs. 3 DSGVO): eine
          erteilte Einwilligung können Sie jederzeit mit Wirkung für die
          Zukunft widerrufen.
        </li>
      </ul>
      <p>
        Zur Ausübung Ihrer Rechte genügt eine Nachricht an die unter Ziffer
        1 genannte E-Mail-Adresse.
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        8. Beschwerderecht bei einer Aufsichtsbehörde
      </h2>
      <p>
        Sie haben zudem das Recht, sich bei einer
        Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer
        personenbezogenen Daten durch uns zu beschweren (Art. 77 DSGVO).
        Zuständig ist in der Regel die Aufsichtsbehörde Ihres
        Aufenthaltsorts oder Arbeitsplatzes. Eine Liste der deutschen
        Aufsichtsbehörden finden Sie beim Bundesbeauftragten für den
        Datenschutz:{" "}
        <a
          href="https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.bfdi.bund.de
        </a>
        .
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        9. Aktualität dieser Datenschutzerklärung
      </h2>
      <p>
        Diese Datenschutzerklärung hat den Stand Oktober 2026. Durch die
        Weiterentwicklung unserer Website oder aufgrund geänderter
        gesetzlicher Vorgaben kann eine Anpassung erforderlich werden. Die
        jeweils aktuelle Version finden Sie stets auf dieser Seite.
      </p>
      </div>
    </PageShell>
  );
}
