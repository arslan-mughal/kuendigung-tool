import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import { Suspense } from "react";
import UeberstundenRechnerForm from "@/components/UeberstundenRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/arbeitsrecht/ueberstunden-rechner");
  return buildPageMetadata("/arbeitsrecht/ueberstunden-rechner", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Überstunden berechnen 2026 – Vergütung kostenlos",
    },
    description:
      override?.metaDescription?.trim() ||
      "Überstunden-Vergütung berechnen: Stundenlohn mal Stunden, optional mit Zuschlag. Kostenlos online, ohne Anmeldung – Ergebnis sofort, alles im Browser.",
    alternates: { canonical: "/arbeitsrecht/ueberstunden-rechner" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Überstundenrechner",
  url: `${siteConfig.url}/arbeitsrecht/ueberstunden-rechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description: "Berechnet die Vergütung für geleistete Überstunden.",
};

const faq = [
  {
    frage: "Muss mein Arbeitgeber Überstunden extra bezahlen?",
    antwort:
      "Es gibt keinen allgemeinen gesetzlichen Anspruch auf einen Überstundenzuschlag in Deutschland. Ob und wie Überstunden vergütet werden, regelt Ihr Arbeits- oder Tarifvertrag.",
  },
  {
    frage: "Was bedeutet „Überstunden sind mit dem Gehalt abgegolten”?",
    antwort:
      "Solche Pauschalklauseln sind nach der Rechtsprechung des Bundesarbeitsgerichts nur wirksam, wenn sie eine konkrete maximale Stundenzahl nennen — eine unbegrenzte, pauschale Abgeltung ist in der Regel unwirksam.",
  },
  {
    frage: "Muss mein Arbeitgeber meine Überstunden dokumentieren?",
    antwort:
      "Die Arbeitszeit muss grundsätzlich erfasst werden, und Überstunden sollten in dieser Erfassung sichtbar sein — das erleichtert es Ihnen im Streitfall, geleistete Stunden nachzuweisen.",
  },
];

export default function UeberstundenRechnerPage() {
  return (
    <PageShell
      title="Überstunden berechnen"
      lead={
        <>
          Ermitteln Sie, wie viel Ihre Überstunden wert sind — mit oder ohne
        vertraglich vereinbarten Zuschlag.
        </>
      }
      path="/arbeitsrecht/ueberstunden-rechner"
      toolLayout="column"
      tool={
        <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <UeberstundenRechnerForm />
      </Suspense>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Die Rechtslage in Kürze
        </h2>
        <p>
          Anders als etwa in den USA gibt es in Deutschland kein Gesetz,
          das einen pauschalen Überstundenzuschlag vorschreibt. Ob Sie
          zusätzliches Geld, Freizeitausgleich oder gar nichts für
          Überstunden bekommen, hängt allein von Ihrem Vertrag ab —
          prüfen Sie insbesondere, ob eine Abgeltungsklausel eine konkrete
          Stundengrenze nennt.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
