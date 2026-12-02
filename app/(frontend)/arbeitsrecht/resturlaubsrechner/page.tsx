import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import ResturlaubsrechnerForm from "@/components/ResturlaubsrechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/resturlaubsrechner");
  return buildPageMetadata("/arbeitsrecht/resturlaubsrechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Resturlaubsrechner 2026 – Urlaubsanspruch berechnen",
    },
    description:
      override?.metaDescription?.trim() ||
      "Resturlaub berechnen: Teilurlaub nach § 5 BUrlG, Wartezeit, genommene Tage und Vorarbeitgeber berücksichtigen. Kostenloser Rechner, ohne Anmeldung.",
    alternates: { canonical: "/arbeitsrecht/resturlaubsrechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Resturlaubsrechner",
  url: `${siteConfig.url}/arbeitsrecht/resturlaubsrechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet verbleibenden Urlaubsanspruch und Teilurlaub nach dem Bundesurlaubsgesetz.",
};

const faq = [
  {
    frage: "Wie wird Resturlaub bei Kündigung berechnet?",
    antwort:
      "Zuerst wird der Anspruch für das Kalenderjahr bestimmt, dann werden genommene und gegebenenfalls beim Vorarbeitgeber gewährte Tage abgezogen. Bei Teilurlaub gilt grundsätzlich 1/12 des Jahresurlaubs je vollem Beschäftigungsmonat (§ 5 BUrlG).",
  },
  {
    frage: "Wann habe ich Anspruch auf den vollen Jahresurlaub?",
    antwort:
      "Der volle gesetzliche Urlaubsanspruch entsteht nach sechsmonatigem Bestehen des Arbeitsverhältnisses (§ 4 BUrlG). Wer danach in der zweiten Jahreshälfte ausscheidet, erhält grundsätzlich den vollen Jahresurlaub; vertraglicher Mehrurlaub kann anders geregelt sein.",
  },
  {
    frage: "Werden halbe Urlaubstage gerundet?",
    antwort:
      "Bruchteile von Urlaubstagen, die mindestens einen halben Tag ergeben, werden nach § 5 Abs. 2 BUrlG auf volle Urlaubstage aufgerundet. Kleinere Bruchteile zeigt der Rechner exakt an.",
  },
  {
    frage: "Verfällt Resturlaub automatisch am Jahresende?",
    antwort:
      "Nicht in jedem Fall automatisch. Übertragung und Verfall hängen von § 7 BUrlG, Vertrag, Tarifvertrag, Krankheit und davon ab, ob der Arbeitgeber den Arbeitnehmer rechtzeitig zur Urlaubsnahme aufgefordert und auf Verfall hingewiesen hat.",
  },
  {
    frage: "Was passiert mit Resturlaub bei Kündigung?",
    antwort:
      "Er sollte grundsätzlich vor dem Ende des Arbeitsverhältnisses genommen werden. Ist das wegen der Beendigung nicht möglich, kommt eine Urlaubsabgeltung in Geld in Betracht.",
  },
];

export default function ResturlaubsrechnerPage() {
  return (
    <PageShell
      title="Resturlaubsrechner"
      lead={
        <>
          Berechnen Sie Ihren verbleibenden Urlaubsanspruch für das
          Kalenderjahr — inklusive Teilurlaub, Wartezeit und bereits
          genommenen Tagen.
        </>
      }
      path="/arbeitsrecht/resturlaubsrechner"
      toolLayout="column"
      tool={<ResturlaubsrechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2>Teilurlaub: 1/12 je vollem Monat</h2>
        <p>
          In den Fällen des § 5 BUrlG entsteht für jeden vollen
          Beschäftigungsmonat ein Zwölftel des Jahresurlaubs. Bei 30 Tagen
          Jahresurlaub und sechs vollen Monaten sind das 15 Tage. Wurden
          bereits fünf Tage genommen, verbleiben zehn Tage.
        </p>

        <h2>Wartezeit und zweite Jahreshälfte</h2>
        <p>
          Der volle Urlaubsanspruch wird nach sechsmonatigem Bestehen des
          Arbeitsverhältnisses erworben (§ 4 BUrlG). Wer nach erfüllter
          Wartezeit in der zweiten Jahreshälfte ausscheidet, erhält
          grundsätzlich den vollen Jahresurlaub. Bei laufender Beschäftigung
          besteht nach erfüllter Wartezeit ebenfalls der volle
          Jahresanspruch; die Zwölftelung in der ersten Jahreshälfte betrifft
          den Austritt. Für vertraglichen
          Mehrurlaub kann der Arbeits- oder Tarifvertrag eine Zwölftelung
          vorsehen; der Rechner kann diese Klausel nicht erkennen.
        </p>

        <h2>Arbeitstage statt Werktage eingeben</h2>
        <p>
          Das Bundesurlaubsgesetz nennt 24 Werktage bei einer
          Sechs-Tage-Woche. Bei fünf Arbeitstagen entspricht der gesetzliche
          Mindesturlaub 20 Arbeitstagen. Geben Sie deshalb den Jahresurlaub
          so ein, wie er für Ihre regelmäßige Arbeitswoche im Vertrag steht.
          Bei Teilzeit mit weniger Arbeitstagen muss der Anspruch entsprechend
          umgerechnet sein.
        </p>

        <h2>Resturlaub bei Kündigung</h2>
        <p>
          Offene Tage sollten vor dem Ausscheiden genommen werden. Ist das
          wegen der Beendigung nicht möglich, kann eine Abgeltung in Geld
          anfallen. Den Bruttobetrag berechnen Sie im{" "}
          <Link href="/arbeitsrecht/urlaubsabgeltung-rechner">
            Urlaubsabgeltung Rechner
          </Link>
          .
        </p>

        <h2>Grenzen des Rechners</h2>
        <ul>
          <li>Er prüft keine Verfall- oder Übertragungsklauseln.</li>
          <li>Krankheit, Elternzeit und besondere Schutzzeiten können den Anspruch beeinflussen.</li>
          <li>Vertraglicher Mehrurlaub kann anders gezwölftelt werden als der gesetzliche Mindesturlaub.</li>
          <li>Beim Vorarbeitgeber gewährter Urlaub desselben Jahres muss angegeben werden.</li>
        </ul>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
