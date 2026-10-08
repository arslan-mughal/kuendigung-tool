import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { Suspense } from "react";
import Link from "next/link";
import LetterGeneratorForm from "@/components/LetterGeneratorForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";
import ToolSidebar from "@/components/ToolSidebar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/arbeitsrecht/kuendigungsschreiben-generator", {
    alternates: {
      canonical: "/arbeitsrecht/kuendigungsschreiben-generator",
      languages: {
        de: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
        en: `${siteConfig.url}/en/resignation-letter-generator`,
      },
    },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsschreiben-Generator",
  url: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt ein formal korrektes Kündigungsschreiben als PDF im DIN 5008-Format.",
};

const faq = [
  {
    frage: "Ist das erzeugte Kündigungsschreiben rechtsgültig?",
    antwort:
      "Der Generator erstellt ein formal korrektes Schreiben nach DIN 5008. Rechtsgültig wird es erst durch Ihre eigenhändige Unterschrift auf dem Ausdruck — eine digitale Kündigung reicht nach § 623 BGB nicht aus.",
  },
  {
    frage: "Muss ich einen Kündigungsgrund im Schreiben nennen?",
    antwort:
      "Nein. Für eine ordentliche Kündigung durch den Arbeitnehmer ist keine Begründung erforderlich — der Generator lässt dieses Feld deshalb bewusst weg.",
  },
  {
    frage: "Woher weiß ich, welches Datum ich als Kündigungstermin eintragen soll?",
    antwort:
      "Nutzen Sie zuerst den Kündigungsfristrechner — das Ergebnis lässt sich per Klick direkt in dieses Formular übernehmen.",
  },
];

export default function KuendigungsschreibenGeneratorPage() {
  return (
    <PageShell
      title="Kündigungsschreiben erstellen"
      lead={
        <>
          Füllen Sie das Formular aus und laden Sie Ihr fertiges,
        rechtssicher formatiertes Kündigungsschreiben als PDF herunter —
        wahlweise als ordentliche oder fristlose Kündigung.
        </>
      }
      aside={<ToolSidebar current="/arbeitsrecht/kuendigungsschreiben-generator" />}
      tool={
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <LetterGeneratorForm />
      </Suspense>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Was ein Kündigungsschreiben braucht
        </h2>
        <p>
          Formal reicht ein knapper Text: Absender, Empfänger, Datum, eine
          eindeutige Kündigungserklärung mit Termin und Ihre eigenhändige
          Unterschrift. Details zu Aufbau und der wichtigen
          Schriftform-Regel finden Sie in unserem{" "}
          <Link href="/arbeitsrecht/kuendigungsschreiben-muster" className="text-accent-700 underline">
            Kündigungsschreiben-Muster-Ratgeber
          </Link>
          .
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
