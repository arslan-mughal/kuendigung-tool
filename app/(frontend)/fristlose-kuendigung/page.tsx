import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import Link from "next/link";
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
      "Fristlose Kündigung als Arbeitnehmer, Arbeitgeber oder Mieter: wichtiger Grund, 2-Wochen-Frist und Gründe nach §§ 626, 543 BGB erklärt. Kostenloser Ratgeber.",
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
    frage: "Welche Gründe für eine fristlose Kündigung durch den Arbeitgeber gibt es?",
    antwort:
      "Mögliche Beispiele sind schwerer Diebstahl, grobe Beleidigung, beharrliche Arbeitsverweigerung oder wiederholtes unentschuldigtes Fehlen. Ob ein wichtiger Grund vorliegt, hängt von Schwere, Abmahnung, Betriebszugehörigkeit und der Interessenabwägung ab.",
  },
  {
    frage: "Wann ist eine fristlose Kündigung der Wohnung möglich?",
    antwort:
      "Bei Wohnraum kommt sie nur aus wichtigem Grund nach §§ 543, 569 BGB in Betracht, zum Beispiel bei erheblichem Mietrückstand oder schwerer Vertragsverletzung. Der Grund muss nach § 569 Abs. 4 BGB im Kündigungsschreiben angegeben werden; die arbeitsrechtliche 2-Wochen-Frist des § 626 BGB gilt dort nicht.",
  },
  {
    frage: "Wie viel Zeit habe ich für die Erklärung?",
    antwort:
      "Im Arbeitsverhältnis genau 2 Wochen ab dem Zeitpunkt, an dem Sie von den maßgeblichen Tatsachen Kenntnis erlangt haben (§ 626 Abs. 2 BGB). Verstreicht diese Frist, kann derselbe Grund die fristlose Kündigung nicht mehr tragen; eine ordentliche Kündigung bleibt gegebenenfalls möglich.",
  },
];

export default function FristloseKuendigungPage() {
  return (
    <PageShell
      title="Fristlose Kündigung"
      lead={
        <>
          Eine fristlose Kündigung beendet einen Vertrag sofort — im
        Arbeitsverhältnis nur aus wichtigem Grund nach § 626 BGB. Auch bei
        einer Wohnung gibt es enge gesetzliche Voraussetzungen. Entscheidend
        ist immer, wer kündigt und welcher konkrete Grund vorliegt.
        </>
      }
      path="/fristlose-kuendigung"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Die 2-Wochen-Frist wird oft übersehen
      </h2>
      <p className="text-ink-700 mb-4">
        Im Arbeitsverhältnis verlangt § 626 Abs. 2 BGB, dass die fristlose
        Kündigung innerhalb von 2 Wochen erklärt wird, nachdem Sie von dem
        wichtigen Grund erfahren haben. Warten Sie länger, kann dieser
        konkrete Grund die fristlose Kündigung nicht mehr tragen; eine
        ordentliche Kündigung mit der regulären Frist bleibt gegebenenfalls
        möglich.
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

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Fristlose Kündigung Arbeitnehmer: Gründe
      </h2>
      <p className="text-ink-700 mb-4">
        In Betracht kommen etwa wiederholt nicht gezahltes Gehalt trotz
        Fristsetzung, sexuelle Belästigung, erhebliche Gesundheitsgefahren
        oder Straftaten des Arbeitgebers. Ein einzelner Streit oder ein
        besseres Jobangebot reicht dagegen nicht. Vor der Erklärung sollten
        Sie den Sachverhalt dokumentieren und prüfen, ob eine Abmahnung oder
        Zahlungsfrist erforderlich ist.
      </p>
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Fristlose Kündigung Arbeitgeber
      </h2>
      <p className="text-ink-700 mb-4">
        Arbeitgeber nennen häufig Diebstahl, Arbeitszeitbetrug, grobe
        Beleidigungen, beharrliche Arbeitsverweigerung oder wiederholtes
        unentschuldigtes Fehlen. Nicht jeder Vorwurf trägt automatisch: Bei
        steuerbarem Fehlverhalten ist häufig zuerst eine Abmahnung nötig,
        und auch dann bleibt eine Interessenabwägung erforderlich. Wer eine
        solche Kündigung erhält, sollte die dreiwöchige Klagefrist des
        § 4 KSchG nicht verstreichen lassen und sofort Beratung suchen.
      </p>
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Fristlose Kündigung Wohnung
      </h2>
      <p className="text-ink-700 mb-4">
        Für Mietwohnungen gelten §§ 543 und 569 BGB, nicht § 626 BGB.
        Beispiele sind erheblicher Mietrückstand, unerlaubte Überlassung
        oder eine schwerwiegende Störung des Hausfriedens. Bei Mietrückstand
        gelten genaue Schwellen; außerdem kann eine fristlose Kündigung
        durch rechtzeitige Zahlung unter den Voraussetzungen des § 569
        Abs. 3 BGB unwirksam werden. Der Kündigungsgrund muss nach § 569
        Abs. 4 BGB im Schreiben stehen. Für die normale Mietkündigung nutzen Sie
        dagegen den{" "}
        <Link href="/wohnen/mietkuendigung-rechner" className="text-accent-700 underline">
          Rechner für die Kündigungsfrist der Mietwohnung
        </Link>
        .
      </p>
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Checkliste vor der Erklärung
      </h2>
      <ol>
        <li>Konkreten wichtigen Grund mit Datum und Beweisen festhalten.</li>
        <li>Prüfen, ob Abmahnung oder Fristsetzung vorher erforderlich ist.</li>
        <li>Im Arbeitsverhältnis die 2-Wochen-Frist ab Kenntnis einhalten.</li>
        <li>Schriftlich erklären und den Zugang nachweisbar machen.</li>
        <li>Ordentliche Kündigung hilfsweise prüfen, falls der Grund nicht trägt.</li>
      </ol>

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
