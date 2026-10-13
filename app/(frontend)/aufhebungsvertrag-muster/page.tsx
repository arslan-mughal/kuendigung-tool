import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import FaqSection from "@/components/FaqSection";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/aufhebungsvertrag-muster");
  return buildPageMetadata("/aufhebungsvertrag-muster", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Aufhebungsvertrag Muster 2026 – Sperrzeit erklärt",
    },
    description:
      override?.metaDescription?.trim() ||
      "Aufhebungsvertrag Muster: Inhalte, Sperrzeit-Risiko beim Arbeitslosengeld und fehlendes Widerrufsrecht erklärt. Ratgeber für Arbeitnehmer – kostenlos.",
    alternates: { canonical: "/aufhebungsvertrag-muster" },
  });
}

const faq = [
  {
    frage: "Muss ich einen Aufhebungsvertrag unterschreiben?",
    antwort:
      "Nein, ein Aufhebungsvertrag ist immer freiwillig. Anders als bei einer Kündigung müssen beide Seiten zustimmen — Sie können einen Vorschlag ablehnen oder Änderungen verhandeln.",
  },
  {
    frage: "Droht mir eine Sperrzeit beim Arbeitslosengeld?",
    antwort:
      "Möglich: Die Agentur für Arbeit kann bei einem Aufhebungsvertrag eine Sperrzeit von bis zu 12 Wochen verhängen (§ 159 SGB III), wenn kein wichtiger Grund für die Mitwirkung an der Beendigung vorlag. Drohte ohnehin eine betriebsbedingte Kündigung und wurde eine angemessene Abfindung vereinbart, kann das als wichtiger Grund anerkannt werden — eine Garantie gibt es dafür aber nicht.",
  },
  {
    frage: "Kann ich einen unterschriebenen Aufhebungsvertrag widerrufen?",
    antwort:
      "Grundsätzlich nein. Anders als bei vielen Verbraucherverträgen gibt es keine automatische gesetzliche Bedenkzeit. Das Bundesarbeitsgericht hat lediglich entschieden, dass ein Aufhebungsvertrag unwirksam sein kann, wenn er unter unfairen Umständen erzwungen wurde (z. B. massiver Druck in einer Ausnahmesituation).",
  },
  {
    frage: "Bekomme ich automatisch eine Abfindung?",
    antwort:
      "Nein, ein gesetzlicher Anspruch auf Abfindung besteht bei einem Aufhebungsvertrag nicht automatisch. Die Höhe ist reine Verhandlungssache zwischen den Parteien.",
  },
];

export default function AufhebungsvertragMusterPage() {
  return (
    <PageShell
      title="Aufhebungsvertrag: Worauf Sie achten sollten"
      lead={
        <>
          Ein Aufhebungsvertrag beendet das Arbeitsverhältnis einvernehmlich —
        oft schneller und geräuschloser als eine Kündigung. Das hat aber
        einen Haken, den viele erst zu spät bemerken.
        </>
      }
      path="/aufhebungsvertrag-muster"
    >
      <div className="page-prose page-prose--flush">
      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Das Sperrzeit-Risiko
      </h2>
      <p className="text-ink-700 mb-4">
        Wer aktiv an der Beendigung seines Arbeitsverhältnisses mitwirkt,
        riskiert eine Sperrzeit beim Arbeitslosengeld von bis zu 12 Wochen (§
        159 SGB III). Das gilt auch für einen Aufhebungsvertrag. Ein
        wichtiger Grund — etwa eine ohnehin drohende betriebsbedingte
        Kündigung in Kombination mit einer angemessenen Abfindung — kann das
        Risiko mindern, eine Garantie gibt es aber nicht. Klären Sie diese
        Frage nach Möglichkeit vorab mit der Agentur für Arbeit.
      </p>

      <h2 className="text-lg font-semibold text-ink-900 mt-6 mb-2">
        Keine automatische Bedenkzeit
      </h2>
      <p className="text-ink-700 mb-4">
        Ein Aufhebungsvertrag ist ab beiderseitiger Unterschrift grundsätzlich
        bindend. Es gibt keine gesetzliche 14-Tage-Frist wie bei
        Online-Käufen. Prüfen Sie den Entwurf daher sorgfältig, bevor Sie
        unterschreiben — im Zweifel mit anwaltlicher Beratung.
      </p>

      <div className="my-8">
        <ToolCta
          href="/arbeitsrecht/aufhebungsvertrag-generator"
          title="Aufhebungsvertrag-Entwurf erstellen"
          description="Verhandlungsgrundlage als PDF — inklusive aller wichtigen Hinweise."
        />
      </div>

      <FaqSection items={faq} />
      </div>
    </PageShell>
  );
}
