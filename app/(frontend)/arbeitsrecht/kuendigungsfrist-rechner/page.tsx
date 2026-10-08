import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import FristRechnerForm from "@/components/FristRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";
import ToolSidebar from "@/components/ToolSidebar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/arbeitsrecht/kuendigungsfrist-rechner", {
    alternates: {
      canonical: "/arbeitsrecht/kuendigungsfrist-rechner",
      languages: {
        de: `${siteConfig.url}/arbeitsrecht/kuendigungsfrist-rechner`,
        en: `${siteConfig.url}/en/notice-period-calculator`,
      },
    },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsfristrechner",
  url: `${siteConfig.url}/arbeitsrecht/kuendigungsfrist-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die gesetzliche Kündigungsfrist für Arbeitnehmer nach § 622 BGB.",
};

const faq = [
  {
    frage: "Wie berechnet dieser Kündigungsfristrechner meinen Termin?",
    antwort:
      "Der Rechner wendet § 622 BGB auf Ihre Angaben an: Beschäftigt seit, Vertragsart und ob Sie sich in der Probezeit befinden. Für die gesetzliche Grundfrist (4 Wochen zum 15. oder Monatsende) zählt Ihre Beschäftigungsdauer für Arbeitnehmer nicht — anders als landläufig oft angenommen.",
  },
  {
    frage: "Warum ändert sich meine Frist nicht, obwohl ich schon lange dabei bin?",
    antwort:
      "Die gestaffelten, längeren Fristen (1–7 Monate je nach Betriebszugehörigkeit) gelten von Gesetzes wegen nur für Kündigungen durch den Arbeitgeber. Für Arbeitnehmer bleibt es bei 4 Wochen — außer Ihr Vertrag regelt ausdrücklich etwas anderes.",
  },
  {
    frage: "Kann ich mit diesem Rechner auch eine fristlose Kündigung prüfen?",
    antwort:
      "Ja — wählen Sie „Fristlos” und geben Sie optional an, wann Sie vom wichtigen Grund erfahren haben. Der Rechner prüft dann automatisch die 2-Wochen-Ausschlussfrist nach § 626 Abs. 2 BGB.",
  },
];

export default function KuendigungsfristrechnerPage() {
  return (
    <PageShell
      title="Kündigungsfrist berechnen"
      lead={
        <>
          Ermitteln Sie in wenigen Sekunden, zu welchem Datum Sie Ihr
        Arbeitsverhältnis frühestens ordentlich kündigen können — für den
        Standardfall, die Probezeit, ein Ausbildungsverhältnis oder eine
        fristlose Kündigung.
        </>
      }
      aside={<ToolSidebar current="/arbeitsrecht/kuendigungsfrist-rechner" />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FristRechnerForm />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Wie die gesetzliche Kündigungsfrist funktioniert
        </h2>
        <p>
          Für die meisten Arbeitnehmer gilt die gesetzliche Grundfrist aus
          § 622 Abs. 1 BGB: vier Wochen zum 15. oder zum Ende eines
          Kalendermonats — unabhängig davon, wie lange Sie schon im
          Betrieb sind. Die bekannten längeren, gestaffelten Fristen (bis
          zu 7 Monate) betreffen nur Kündigungen durch den Arbeitgeber.
          Während einer vereinbarten Probezeit verkürzt sich Ihre Frist
          auf 2 Wochen, kündbar zu jedem Kalendertag statt nur zum 15.
          oder Monatsende. Mehr Details dazu in unserem Ratgeber zur{" "}
          <Link href="/kuendigung-probezeit" className="text-accent-700 underline">
            Kündigung in der Probezeit
          </Link>
          .
        </p>
        <p>
          Sind Sie in einem Ausbildungsverhältnis, gilt nicht § 622 BGB,
          sondern das Berufsbildungsgesetz — wählen Sie im Rechner
          „Ausbildungsverhältnis”, um die korrekten Fristen zu erhalten.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
