import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import ElternzeitrechnerForm from "@/components/ElternzeitrechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/elternzeitrechner");
  return buildPageMetadata("/arbeitsrecht/elternzeitrechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Elternzeitrechner 2026 – Beginn, Ende & Antragsfrist",
    },
    description:
      override?.metaDescription?.trim() ||
      "Elternzeit berechnen: Enddatum, Antragsfrist von 7 oder 13 Wochen, Restanspruch und 24-Monats-Grenze nach dem 3. Geburtstag. Kostenlos, ohne Anmeldung.",
    alternates: { canonical: "/arbeitsrecht/elternzeitrechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Elternzeitrechner",
  url: `${siteConfig.url}/arbeitsrecht/elternzeitrechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet Enddatum, Antragsfrist und verbleibende Elternzeit nach dem Bundeselterngeld- und Elternzeitgesetz.",
};

const faq = [
  {
    frage: "Wie lange kann ich Elternzeit nehmen?",
    antwort:
      "Grundsätzlich bis zu 36 Monate je Kind und Elternteil, längstens bis zum Tag vor dem 8. Geburtstag. Bis zu 24 Monate können auf die Zeit zwischen dem 3. und 8. Geburtstag übertragen werden; die Mutterschutzfrist nach der Geburt wird bei der Mutter auf die Elternzeit angerechnet (§ 15 BEEG).",
  },
  {
    frage: "Wann muss ich Elternzeit beantragen?",
    antwort:
      "Für einen Abschnitt bis zum 3. Geburtstag spätestens 7 Wochen vor Beginn, für einen Abschnitt zwischen dem 3. und 8. Geburtstag spätestens 13 Wochen vor Beginn (§ 16 BEEG).",
  },
  {
    frage: "Berechnet der Elternzeitrechner auch Elterngeld?",
    antwort:
      "Nein. Elternzeit ist die Freistellung vom Arbeitsverhältnis; Elterngeld ist eine gesonderte Geldleistung mit eigenen Anspruchs- und Bezugsregeln. Die Zeiträume sind nicht automatisch deckungsgleich.",
  },
  {
    frage: "Kann ich die Elternzeit in Abschnitte teilen?",
    antwort:
      "Ja. Jeder Elternteil kann seine Elternzeit grundsätzlich auf drei Zeitabschnitte verteilen. Liegt der dritte Abschnitt zwischen dem 3. und 8. Geburtstag, kann der Arbeitgeber ihn innerhalb von acht Wochen nach Zugang des Antrags aus dringenden betrieblichen Gründen ablehnen (§ 16 BEEG).",
  },
  {
    frage: "Darf ich während der Elternzeit arbeiten?",
    antwort:
      "Teilzeitarbeit ist grundsätzlich bis zu 32 Wochenstunden im Durchschnitt des Monats möglich. Für eine Tätigkeit bei einem anderen Arbeitgeber oder eine selbstständige Tätigkeit ist in der Regel die Zustimmung des Arbeitgebers erforderlich.",
  },
];

export default function ElternzeitrechnerPage() {
  return (
    <PageShell
      title="Elternzeitrechner"
      lead={
        <>
          Planen Sie Beginn, Ende und Antragsfrist Ihrer Elternzeit und
          prüfen Sie, wie viel Anspruch nach einem Abschnitt verbleibt.
        </>
      }
      path="/arbeitsrecht/elternzeitrechner"
      toolLayout="column"
      tool={<ElternzeitrechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2>36 Monate, aber nicht beliebig verteilt</h2>
        <p>
          Jeder Elternteil hat grundsätzlich Anspruch auf bis zu 36 Monate
          Elternzeit je Kind. Sie endet spätestens am Tag vor dem
          8. Geburtstag. Höchstens 24 Monate dürfen auf die Zeit zwischen
          dem 3. und 8. Geburtstag übertragen werden. Der Rechner prüft diese
          Grenzen für einen geplanten Abschnitt und bereits genommene Zeiten.
        </p>

        <h2>Antragsfristen: 7 oder 13 Wochen</h2>
        <div className="overflow-x-auto rounded-xl border border-ink-200">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Antragsfristen für Elternzeit</caption>
            <thead className="bg-ink-50">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">Beginn des Abschnitts</th>
                <th scope="col" className="px-4 py-2 font-semibold">Antrag spätestens</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-ink-200">
                <td className="px-4 py-2">Vor dem 3. Geburtstag</td>
                <td className="px-4 py-2">7 Wochen vor Beginn</td>
              </tr>
              <tr className="border-t border-ink-200">
                <td className="px-4 py-2">Zwischen 3. und 8. Geburtstag</td>
                <td className="px-4 py-2">13 Wochen vor Beginn</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Die Elternzeit wird in Textform verlangt. Für einen Abschnitt bis
          zum 3. Geburtstag müssen Sie zugleich erklären, für welche Zeiten
          innerhalb von zwei Jahren Sie Elternzeit nehmen. Bewahren Sie einen
          Zugangsnachweis auf. Reicht ein Abschnitt über den 3. Geburtstag
          hinaus, zeigt der Rechner zusätzlich den rechnerischen
          13-Wochen-Stichtag für den späteren Anteil.
        </p>

        <h2>Rechenbeispiel</h2>
        <p>
          Wird ein Kind am 1. Januar 2027 geboren und beginnt ein
          zwölfmonatiger Abschnitt am selben Tag, endet er am
          31. Dezember 2027. Der Antrag muss spätestens sieben Wochen vorher
          beim Arbeitgeber eingehen. Nach diesem Abschnitt verbleiben
          rechnerisch 24 Monate, die aber nur innerhalb der gesetzlichen
          Altersgrenzen und Abschnittregeln genommen werden können.
        </p>

        <h2>Elternzeit ist nicht Elterngeld</h2>
        <p>
          Elternzeit regelt die Freistellung und den Kündigungsschutz im
          Arbeitsverhältnis. Elterngeld ist eine eigene Leistung mit
          Einkommensgrenzen, Bezugsmonaten und Antrag bei der Elterngeldstelle.
          Wer 36 Monate Elternzeit plant, erhält deshalb nicht automatisch
          36 Monate Elterngeld.
        </p>

        <h2>Grenzen des Rechners</h2>
        <ul>
          <li>Er plant einen Abschnitt; mehrere Abschnitte müssen einzeln geprüft werden.</li>
          <li>Mutterschutz, Adoption, Pflegekind und besondere Familienkonstellationen können abweichen.</li>
          <li>Teilzeitwünsche und Zustimmung des Arbeitgebers werden nicht entschieden.</li>
          <li>Das Ergebnis ersetzt keine Bestätigung durch den Arbeitgeber.</li>
        </ul>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
