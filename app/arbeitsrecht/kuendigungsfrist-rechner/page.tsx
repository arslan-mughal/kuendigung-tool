import type { Metadata } from "next";
import Link from "next/link";
import FristRechnerForm from "@/components/FristRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kündigungsfrist berechnen (§ 622 BGB) — kostenlos",
  description:
    "Kostenloser Kündigungsfristrechner für Arbeitnehmer: Ermitteln Sie in Sekunden Ihren frühestmöglichen Kündigungstermin nach § 622 BGB — auch für Probezeit, Ausbildung und fristlose Kündigung.",
  alternates: {
    canonical: "/arbeitsrecht/kuendigungsfrist-rechner",
    languages: {
      de: `${siteConfig.url}/arbeitsrecht/kuendigungsfrist-rechner`,
      en: `${siteConfig.url}/en/notice-period-calculator`,
    },
  },
};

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
    <div className="mx-auto max-w-xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Kündigungsfrist berechnen
      </h1>
      <p className="text-ink-600 mb-8">
        Ermitteln Sie in wenigen Sekunden, zu welchem Datum Sie Ihr
        Arbeitsverhältnis frühestens ordentlich kündigen können — für den
        Standardfall, die Probezeit, ein Ausbildungsverhältnis oder eine
        fristlose Kündigung.
      </p>
      <FristRechnerForm />

      <div className="mt-12 space-y-4 text-sm text-ink-700">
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
    </div>
  );
}
