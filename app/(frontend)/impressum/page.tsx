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
      <p className="text-sm text-amber-800 bg-amber-100 rounded-lg p-4 mb-6">
        ⚠️ Platzhalter — vor dem Launch mit den echten Angaben ersetzen. Ein
        unvollständiges Impressum ist einer der häufigsten Abmahngründe für
        deutsche Websites. Im Zweifel einen Generator wie e-recht24.de nutzen
        oder anwaltlich prüfen lassen.
      </p>

      <h2 className="font-semibold mt-6 mb-2">Angaben gemäß § 5 TMG / DDG</h2>
      <p>
        [Vor- und Nachname bzw. Firmenname]
        <br />
        [Straße und Hausnummer]
        <br />
        [PLZ und Ort]
        <br />
        [Land]
      </p>

      <h2 className="font-semibold mt-6 mb-2">Kontakt</h2>
      <p>
        Telefon: [Telefonnummer]
        <br />
        E-Mail: [E-Mail-Adresse]
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        Umsatzsteuer-ID (falls vorhanden)
      </h2>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
        [USt-IdNr. oder entfernen, falls nicht vorhanden]
      </p>

      <h2 className="font-semibold mt-6 mb-2">
        Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
      </h2>
      <p>[Name, Anschrift wie oben — falls redaktionelle Inhalte wie ein Blog angeboten werden]</p>

      <h2 className="font-semibold mt-6 mb-2">EU-Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/.
        Wir sind nicht verpflichtet und nicht bereit, an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>
      </div>
    </PageShell>
  );
}
