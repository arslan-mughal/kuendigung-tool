import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import PageShell from "@/components/PageShell";
import LegalAside from "@/components/LegalAside";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/impressum", {
    robots: { index: false, follow: true },
  });
}

export default function ImpressumPage() {
  return (
    <PageShell adScope="none" title="Impressum" aside={<LegalAside current="/impressum" />}>
      <div className="prose prose-slate max-w-none prose-a:text-accent-700">
      <p className="text-sm text-warn-900 bg-warn-50 border border-warn-300 rounded-lg p-4 mb-6">
        ⚠️ Vorlage — vor dem Launch alle [PLATZHALTER] mit den echten
        Angaben ersetzen. Ein unvollständiges Impressum ist einer der
        häufigsten Abmahngründe für deutsche Websites. Im Zweifel einen
        Impressums-Generator nutzen oder anwaltlich prüfen lassen.
      </p>

      <h2 className="font-semibold mt-6 mb-2">Angaben gemäß § 5 DDG</h2>
      <p>
        [PLATZHALTER: Vor- und Nachname bzw. Firmenname]
        <br />
        [PLATZHALTER: Straße und Hausnummer]
        <br />
        [PLATZHALTER: PLZ und Ort]
        <br />
        [PLATZHALTER: Land]
      </p>
      <p>
        [PLATZHALTER: Bei juristischen Personen — Vertretungsberechtigte/r,
        z. B. Geschäftsführer/in: Name]
        <br />
        [PLATZHALTER: Bei eingetragenen Unternehmen — Registergericht und
        Registernummer, z. B. Amtsgericht Musterstadt, HRB 12345]
      </p>

      <h2 className="font-semibold mt-6 mb-2">Kontakt</h2>
      <p>
        Telefon: [PLATZHALTER: Telefonnummer]
        <br />
        E-Mail: [PLATZHALTER: E-Mail-Adresse]
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        Umsatzsteuer-ID
      </h2>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
        [PLATZHALTER: USt-IdNr. — falls keine erteilt wurde, diesen Abschnitt
        entfernen]
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
      </h2>
      <p>
        [PLATZHALTER: Name und Anschrift der für redaktionelle Inhalte
        (Blog) verantwortlichen Person — kann mit den Angaben oben
        identisch sein]
      </p>

      <h2 className="font-semibold mt-6 mb-2">EU-Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit:{" "}
        <a
          href="https://ec.europa.eu/consumers/odr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://ec.europa.eu/consumers/odr/
        </a>
        . Unsere E-Mail-Adresse finden Sie oben im Impressum.
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        Verbraucherstreitbeilegung / Universalschlichtungsstelle
      </h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
        vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2 className="font-semibold mt-6 mb-2">Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten
        nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht
        verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
        überwachen oder nach Umständen zu forschen, die auf eine
        rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung
        oder Sperrung der Nutzung von Informationen nach den allgemeinen
        Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist
        jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten
        Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
        Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
      </p>
      <p>
        Die Rechner und Ratgeber auf dieser Website bilden die gesetzliche
        Regel für den Standardfall ab und ersetzen keine Rechtsberatung.
        Alle Angaben ohne Gewähr.
      </p>

      <h2 className="font-semibold mt-6 mb-2">Haftung für Links</h2>
      <p>
        Unser Angebot enthält Links zu externen Websites Dritter (z. B.
        Gesetzestexte), auf deren Inhalte wir keinen Einfluss haben. Deshalb
        können wir für diese fremden Inhalte auch keine Gewähr übernehmen.
        Für die Inhalte der verlinkten Seiten ist stets der jeweilige
        Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten
        Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche
        Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt
        der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle
        der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer
        Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
        Rechtsverletzungen werden wir derartige Links umgehend entfernen.
      </p>

      <h2 className="font-semibold mt-6 mb-2">Urheberrecht</h2>
      <p>
        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen
        Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung,
        Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
        Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
        jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite
        sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
        Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt
        wurden, werden die Urheberrechte Dritter beachtet.
      </p>
      </div>
    </PageShell>
  );
}
