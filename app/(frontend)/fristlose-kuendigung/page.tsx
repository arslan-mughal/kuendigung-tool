import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/fristlose-kuendigung");
  return buildPageMetadata("/fristlose-kuendigung", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Fristlose Kündigung 2026 – wichtiger Grund & Frist",
    },
    description:
      override?.metaDescription?.trim() ||
      "Fristlose Kündigung als Arbeitnehmer: wichtiger Grund, 2-Wochen-Ausschlussfrist nach § 626 BGB und Risiken erklärt. Ratgeber mit Muster – kostenlos.",
    alternates: { canonical: "/fristlose-kuendigung" },
  });
}

const faq = [
  {
    frage: "Was zählt als wichtiger Grund für eine fristlose Kündigung?",
    antwort:
      "Beispiele sind wiederholt ausbleibende Gehaltszahlungen trotz Fristsetzung, sexuelle Belästigung, gesundheitsgefährdende Arbeitsbedingungen oder Straftaten des Arbeitgebers gegen den Arbeitnehmer. Es gibt keine abschließende gesetzliche Liste — entscheidend ist immer eine Abwägung im Einzelfall.",
  },
  {
    frage: "Muss ich den Arbeitgeber vorher abmahnen?",
    antwort:
      "Bei bestimmten Gründen wie Zahlungsverzug ist es üblich und oft erforderlich, dem Arbeitgeber vorher eine Frist zur Nachzahlung gesetzt zu haben, bevor eine fristlose Kündigung Bestand hat.",
  },
  {
    frage: "Was passiert, wenn der wichtige Grund im Streitfall nicht anerkannt wird?",
    antwort:
      "Dann kann die fristlose Kündigung als vertragswidriges Verhalten (unentschuldigtes Fehlen) gewertet werden — mit dem Risiko von Schadensersatzforderungen des Arbeitgebers und Nachteilen beim Arbeitslosengeld.",
  },
  {
    frage: "Wie viel Zeit habe ich für die Erklärung?",
    antwort:
      "Genau 2 Wochen ab dem Zeitpunkt, an dem Sie von den maßgeblichen Tatsachen Kenntnis erlangt haben (§ 626 Abs. 2 BGB). Verstreicht diese Frist, bleibt nur noch die ordentliche Kündigung.",
  },
];

export default function FristloseKuendigungPage() {
  return (
    <PageShell
      title="Fristlose Kündigung als Arbeitnehmer"
      lead={
        <>
          Eine fristlose Kündigung beendet das Arbeitsverhältnis sofort — ohne
        Wartezeit. Das macht sie attraktiv in akuten Situationen, aber auch
        rechtlich riskant, wenn der Grund im Nachhinein nicht standhält.
        </>
      }
      path="/fristlose-kuendigung"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Die 2-Wochen-Frist wird oft übersehen
      </h2>
      <p className="text-ink-700 mb-4">
        § 626 Abs. 2 BGB verlangt, dass die fristlose Kündigung innerhalb von
        2 Wochen erklärt wird, nachdem Sie von dem wichtigen Grund erfahren
        haben. Warten Sie länger, verfällt das Recht zur fristlosen
        Kündigung aus diesem konkreten Grund — übrig bleibt dann nur die
        ordentliche Kündigung mit der regulären Frist.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Das Risiko: Was, wenn der Grund nicht anerkannt wird?
      </h2>
      <p className="text-ink-700 mb-4">
        Ob ein "wichtiger Grund" tatsächlich vorliegt, entscheidet im
        Zweifel ein Arbeitsgericht — nicht Sie selbst. Hält der Grund nicht
        stand, kann Ihr sofortiges Fernbleiben von der Arbeit als
        Vertragsbruch gewertet werden. Lassen Sie sich bei Unsicherheit
        anwaltlich beraten, bevor Sie handeln.
      </p>

      <div className="space-y-4 my-8">
        <ToolCta
          href="/arbeitsrecht/kuendigungsfrist-rechner"
          title="Fristlose Kündigung prüfen"
          description="Erfassen Sie das Datum Ihrer Kenntnis und prüfen Sie die 2-Wochen-Frist."
        />
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben erstellen"
          description="Auch für die fristlose Kündigung als Vorlage verfügbar."
        />
      </div>

      <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
