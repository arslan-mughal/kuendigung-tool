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
      <p className="text-sm text-amber-800 bg-amber-100 rounded-lg p-4 mb-6">
        ⚠️ Platzhalter-Struktur nach Art. 13 DSGVO — vor Launch mit den
        tatsächlichen Angaben füllen und um jeden Dienst ergänzen, den Sie
        tatsächlich einsetzen (z. B. AdSense, Google Analytics, ein
        Kontaktformular-Backend). Kein Ersatz für rechtliche Prüfung.
      </p>

      <h2 className="font-semibold mt-6 mb-2">1. Verantwortliche Stelle</h2>
      <p>[Name, Anschrift, E-Mail — wie im Impressum]</p>

      <h2 className="font-semibold mt-6 mb-2">
        2. Welche Daten diese Seite verarbeitet
      </h2>
      <p>
        <strong>Server-Logfiles:</strong> Beim Aufruf dieser Website werden
        automatisch Informationen wie IP-Adresse, Datum/Uhrzeit,
        aufgerufene Seite und Browsertyp durch den Hosting-Anbieter
        verarbeitet. [Hosting-Anbieter benennen, z. B. Vercel Inc.]
      </p>
      <p>
        <strong>Eingaben im Kündigungsfristrechner und
        Kündigungsschreiben-Generator:</strong> Die von Ihnen eingegebenen
        Daten (z. B. Name, Adresse, Beschäftigungsbeginn) werden
        ausschließlich lokal in Ihrem Browser verarbeitet, um das PDF zu
        erzeugen. Sie werden nicht an einen Server übertragen oder
        gespeichert. [Nur zutreffend, solange Phase 1 clientseitig bleibt —
        bei Einführung eines Backends/einer Datenbank in einer späteren
        Phase muss dieser Abschnitt aktualisiert werden.]
      </p>
      <p>
        <strong>Cookies / Tracking / Werbung:</strong> [Hier ergänzen,
        sobald Google Analytics, AdSense oder ähnliche Dienste eingebunden
        werden — inklusive Cookie-Consent-Banner, sofern erforderlich.]
      </p>

      <h2 className="font-semibold mt-6 mb-2">3. Zweck und Rechtsgrundlage</h2>
      <p>
        Die Verarbeitung der Server-Logfiles erfolgt zur Sicherstellung
        eines störungsfreien Betriebs auf Grundlage von Art. 6 Abs. 1 lit.
        f DSGVO (berechtigtes Interesse).
      </p>

      <h2 className="font-semibold mt-6 mb-2">4. Speicherdauer</h2>
      <p>[Angaben zur Speicherdauer der Logfiles gemäß Hosting-Anbieter]</p>

      <h2 className="font-semibold mt-6 mb-2">5. Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung,
        Einschränkung der Verarbeitung, Datenübertragbarkeit und
        Widerspruch gemäß Art. 15–21 DSGVO sowie das Recht auf Beschwerde
        bei einer Aufsichtsbehörde.
      </p>
      </div>
    </PageShell>
  );
}
