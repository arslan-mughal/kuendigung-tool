import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import UrlaubsabgeltungRechnerForm from "@/components/UrlaubsabgeltungRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/urlaubsabgeltung-rechner");
  return buildPageMetadata("/arbeitsrecht/urlaubsabgeltung-rechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Urlaubsabgeltung Rechner 2026 – Resturlaub auszahlen",
    },
    description:
      override?.metaDescription?.trim() ||
      "Urlaubsabgeltung berechnen: offene Urlaubstage mit dem Durchschnittsverdienst der letzten 13 Wochen in einen Bruttobetrag umrechnen. Kostenlos, ohne Anmeldung.",
    alternates: { canonical: "/arbeitsrecht/urlaubsabgeltung-rechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Urlaubsabgeltung Rechner",
  url: `${siteConfig.url}/arbeitsrecht/urlaubsabgeltung-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die Brutto-Urlaubsabgeltung aus offenen Urlaubstagen und dem Durchschnittsverdienst der letzten 13 Wochen.",
};

const faq = [
  {
    frage: "Wie wird die Urlaubsabgeltung berechnet?",
    antwort:
      "Relevanter Bruttoverdienst der letzten 13 Wochen geteilt durch die regelmäßigen Arbeitstage in diesem Zeitraum ergibt den Wert je Urlaubstag. Dieser Betrag wird mit den offenen Urlaubstagen multipliziert (§§ 7, 11 BUrlG).",
  },
  {
    frage: "Ist die Urlaubsabgeltung brutto oder netto?",
    antwort:
      "Der Rechner zeigt brutto. Die Abgeltung wird grundsätzlich wie Arbeitsentgelt versteuert und ist sozialversicherungspflichtig, sodass der Auszahlungsbetrag niedriger ist.",
  },
  {
    frage: "Kann ich mir Urlaub während des Arbeitsverhältnisses auszahlen lassen?",
    antwort:
      "Grundsätzlich nein. Urlaub soll zur Erholung genommen werden. Eine Abgeltung ist nach § 7 Abs. 4 BUrlG vorgesehen, wenn der Urlaub wegen der Beendigung des Arbeitsverhältnisses ganz oder teilweise nicht mehr gewährt werden kann.",
  },
  {
    frage: "Zählen Überstunden in die Berechnung?",
    antwort:
      "Die für Überstunden zusätzlich gezahlte Vergütung bleibt nach § 11 BUrlG außer Betracht — also grundsätzlich Grundvergütung und Zuschlag für diese Überstunden. Deshalb kann sie im Rechner gesondert abgezogen werden; günstigere Tarif- oder Vertragsregeln können abweichen.",
  },
  {
    frage: "Was ist der Unterschied zwischen Resturlaub und Urlaubsabgeltung?",
    antwort:
      "Resturlaub ist die Zahl offener Urlaubstage. Urlaubsabgeltung ist der Geldbetrag, wenn diese Tage wegen des Endes des Arbeitsverhältnisses nicht mehr genommen werden können.",
  },
];

export default function UrlaubsabgeltungRechnerPage() {
  return (
    <PageShell
      title="Urlaubsabgeltung Rechner"
      lead={
        <>
          Rechnen Sie offene Urlaubstage in einen Bruttobetrag um — auf
          Grundlage des Durchschnittsverdiensts der letzten 13 Wochen.
        </>
      }
      path="/arbeitsrecht/urlaubsabgeltung-rechner"
      toolLayout="column"
      tool={<UrlaubsabgeltungRechnerForm />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2>Formel der Urlaubsabgeltung</h2>
        <p>
          <strong>
            Verdienst der letzten 13 Wochen ÷ Arbeitstage in 13 Wochen ×
            offene Urlaubstage
          </strong>
          . Bei 11.700 Euro Verdienst, fünf Arbeitstagen pro Woche und zehn
          offenen Tagen ergibt das 11.700 ÷ 65 × 10 ={" "}
          <strong>1.800 Euro brutto</strong>.
        </p>

        <h2>Wann Urlaub ausgezahlt werden darf</h2>
        <p>
          Urlaub ist grundsätzlich in Freizeit zu gewähren. Nur wenn er
          wegen der Beendigung des Arbeitsverhältnisses nicht mehr genommen
          werden kann, ist er nach § 7 Abs. 4 BUrlG abzugelten. Die Zahl der
          offenen Tage ermitteln Sie vorher im{" "}
          <Link href="/arbeitsrecht/resturlaubsrechner">
            Resturlaubsrechner
          </Link>
          .
        </p>

        <h2>Was in den 13-Wochen-Verdienst gehört</h2>
        <p>
          Maßgeblich ist der durchschnittliche Verdienst der letzten
          13 Wochen vor Beginn des Urlaubs beziehungsweise vor der
          Beendigung, wenn abgegolten wird. Die zusätzlich für Überstunden gezahlte Vergütung bleibt außen vor. Dauerhafte
          Verdienständerungen und besondere Vergütungsbestandteile können
          eine gesonderte Prüfung erfordern; eine einzige Lohnabrechnung
          reicht bei schwankendem Einkommen oft nicht.
        </p>

        <h2>Brutto netto richtig einordnen</h2>
        <p>
          Die Abgeltung ist kein steuerfreier Bonus. Sie wird grundsätzlich
          wie Arbeitsentgelt behandelt. Der Nettobetrag hängt von
          Steuerklasse, Sozialversicherung und der übrigen Abrechnung ab und
          wird deshalb hier nicht pauschal geschätzt.
        </p>

        <h2>Fehler bei der Berechnung</h2>
        <ul>
          <li>Monatsgehalt durch 30 teilen statt 13 Wochen und Arbeitstage zu verwenden.</li>
          <li>Werktage und tatsächliche Arbeitstage verwechseln.</li>
          <li>Zusätzliche Überstundenvergütung einrechnen, obwohl sie im gesetzlichen Modell außer Betracht bleibt.</li>
          <li>Verfallene oder bereits genommene Tage als offen behandeln.</li>
        </ul>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
