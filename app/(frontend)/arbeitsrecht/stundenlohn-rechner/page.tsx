import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import StundenlohnRechnerForm from "@/components/StundenlohnRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/stundenlohn-rechner");
  return buildPageMetadata("/arbeitsrecht/stundenlohn-rechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Stundenlohn berechnen 2026 – kostenlos, ohne Anmeldung",
    },
    description:
      override?.metaDescription?.trim() ||
      "Monatsgehalt in Stundenlohn umrechnen oder umgekehrt – inklusive Mindestlohn-Vergleich für 2026. Kostenlos, ohne Anmeldung, Ergebnis sofort im Browser.",
    alternates: { canonical: "/arbeitsrecht/stundenlohn-rechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Stundenlohnrechner",
  url: `${siteConfig.url}/arbeitsrecht/stundenlohn-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description: "Rechnet Monatsgehalt in Stundenlohn um und umgekehrt.",
};

const faq = [
  {
    frage: "Wie wird aus dem Monatsgehalt der Stundenlohn berechnet?",
    antwort:
      "Monatsgehalt geteilt durch (Wochenstunden × 52/12). 52/12 sind rund 4,33 Wochen pro Monat; der Rechner verwendet den genauen Bruch statt des gerundeten Werts.",
  },
  {
    frage: "Bezieht sich das Ergebnis auf brutto oder netto?",
    antwort:
      "Auf brutto. Für den Vergleich mit dem gesetzlichen Mindestlohn ist das auch der richtige Wert — der Mindestlohn ist ein Bruttostundenlohn.",
  },
  {
    frage: "Wie hoch ist der aktuelle gesetzliche Mindestlohn?",
    antwort:
      "13,90 Euro brutto pro Stunde seit dem 1. Januar 2026, mit einer weiteren Erhöhung auf 14,60 Euro zum 1. Januar 2027 (Fünfte Mindestlohnanpassungsverordnung).",
  },
  {
    frage: "Wie rechne ich vom Stundenlohn zurück zum Monatsgehalt?",
    antwort:
      "Stundenlohn mal Wochenstunden mal 52/12. Beispiel: 20 Euro Stundenlohn bei 40 Stunden pro Woche ergibt 20 × 40 × 52/12 = 3.466,67 Euro Monatsgehalt (brutto).",
  },
  {
    frage: "Wie berechne ich meinen Stundenlohn aus dem Jahresgehalt?",
    antwort:
      "Teilen Sie zuerst das Bruttojahresgehalt durch 12 und wenden Sie dann die Monatsformel an: (Jahresgehalt ÷ 12) ÷ (Wochenstunden × 52/12). Regelmäßige Sonderzahlungen sollten Sie nur einrechnen, wenn Sie einen durchschnittlichen Stundenlohn inklusive dieser Zahlungen suchen.",
  },
  {
    frage: "Gilt die Formel auch in Teilzeit oder im Minijob?",
    antwort:
      "Ja. Entscheidend sind die vertraglich vereinbarten Wochenstunden. Bei schwankenden Stunden ist das Ergebnis ein Durchschnittswert; für die Mindestlohnprüfung zählen die tatsächlich geleisteten Stunden des jeweiligen Monats.",
  },
  {
    frage: "Warum 4,33 Wochen und nicht einfach 4?",
    antwort:
      "Weil ein Monat im Schnitt 52/12, also rund 4,33 Wochen hat. Wer einfach durch 4 teilt, überschätzt seinen Stundenlohn um rund 8 Prozent — bei 3.000 Euro Monatsgehalt wären das über 1,40 Euro pro Stunde zu viel.",
  },
];

export default function StundenlohnrechnerPage() {
  return (
    <PageShell
      title="Stundenlohn berechnen"
      lead={
        <>
          Rechnen Sie Ihr Monatsgehalt in einen Stundenlohn um — oder
        umgekehrt — und sehen Sie sofort, ob Sie über dem gesetzlichen
        Mindestlohn liegen.
        </>
      }
      path="/arbeitsrecht/stundenlohn-rechner"
      toolLayout="column"
      tool={<StundenlohnRechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Warum die Umrechnung nicht ganz trivial ist
        </h2>
        <p>
          Ein Monat hat nicht exakt 4 Wochen — im Schnitt sind es 52/12,
          also rund 4,33 Wochen. Wer einfach durch 4 teilt,
          überschätzt seinen Stundenlohn um rund 8 %.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Die Formel mit Beispiel
        </h2>
        <p>
          Die Formel lautet: Monatsgehalt geteilt durch (Wochenstunden
          × 52/12). Beispiel: 3.000 Euro Monatsgehalt bei einer
          40-Stunden-Woche ergibt 3.000 / (40 × 52/12) = 3.000 / 173,33 ≈
          17,31 Euro Stundenlohn (brutto). Umgekehrt gilt: Stundenlohn
          × Wochenstunden × 52/12 = Monatsgehalt — 20 Euro Stundenlohn
          bei 40 Stunden pro Woche sind also 3.466,67 Euro Monatsgehalt.
          Beide Richtungen rechnet der Rechner oben automatisch mit dem
          genauen Faktor 52/12 statt mit gerundeten 4,33.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Stundenlohn berechnen Formel und Vergleichswerte
        </h2>
        <p>
          Die Formel lautet <strong>Monatsgehalt ÷ (Wochenstunden × 52/12)</strong>.
          Die folgenden Bruttowerte zeigen, wie stark die Wochenstundenzahl das
          Ergebnis verändert:
        </p>
        <div className="overflow-x-auto rounded-xl border border-ink-200">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Stundenlohn bei 3.000 Euro Monatsgehalt und unterschiedlicher Wochenarbeitszeit</caption>
            <thead className="bg-ink-50">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">Wochenstunden</th>
                <th scope="col" className="px-4 py-2 font-semibold">Rechnung</th>
                <th scope="col" className="px-4 py-2 font-semibold">Stundenlohn brutto</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-ink-200"><td className="px-4 py-2">20</td><td className="px-4 py-2">3.000 ÷ (20 × 52/12)</td><td className="px-4 py-2">34,62 €</td></tr>
              <tr className="border-t border-ink-200"><td className="px-4 py-2">30</td><td className="px-4 py-2">3.000 ÷ (30 × 52/12)</td><td className="px-4 py-2">23,08 €</td></tr>
              <tr className="border-t border-ink-200"><td className="px-4 py-2">38,5</td><td className="px-4 py-2">3.000 ÷ (38,5 × 52/12)</td><td className="px-4 py-2">17,98 €</td></tr>
              <tr className="border-t border-ink-200"><td className="px-4 py-2">40</td><td className="px-4 py-2">3.000 ÷ (40 × 52/12)</td><td className="px-4 py-2">17,31 €</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Für Überstunden ist dieser Wert nur der Ausgangspunkt: Ob ein Zuschlag
          hinzukommt, steht im Arbeits- oder Tarifvertrag. Den Bruttobetrag für
          konkrete Stunden ermitteln Sie im{" "}
          <Link href="/arbeitsrecht/ueberstunden-rechner" className="text-accent-700 underline">
            Überstunden-Rechner
          </Link>
          .
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Drei Fehler bei der Berechnung
        </h2>
        <ul>
          <li><strong>Nur durch 4 Wochen teilen:</strong> Das überschätzt den Stundenlohn um rund 8 %.</li>
          <li><strong>Netto statt brutto einsetzen:</strong> Mindestlohn und übliche Gehaltsvergleiche sind Bruttowerte.</li>
          <li><strong>Unbezahlte Mehrarbeit vergessen:</strong> Wer regelmäßig länger arbeitet, sollte für den tatsächlichen Stundenlohn auch diese Stunden berücksichtigen.</li>
        </ul>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Mindestlohn-Vergleich: brutto gegen brutto
        </h2>
        <p>
          Der gesetzliche Mindestlohn ist ein Bruttostundenlohn —
          13,90 Euro seit dem 1. Januar 2026, mit einer weiteren
          Erhöhung auf 14,60 Euro zum 1. Januar 2027. Der Vergleich mit
          dem Rechnerergebnis funktioniert deshalb nur brutto gegen
          brutto: Liegt Ihr errechneter Stundenlohn unter dem
          Mindestlohn, stimmt etwas nicht — entweder ist die
          Wochenstundenzahl zu hoch angesetzt oder das Gehalt zu
          niedrig. Beachten Sie, dass der Rechner mit dem
          vertraglichen Bruttogehalt rechnet; Zuschläge, Boni und
          Überstundenvergütung sind darin nicht enthalten und müssen
          getrennt betrachtet werden.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
