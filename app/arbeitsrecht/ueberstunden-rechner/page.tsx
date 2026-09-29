import type { Metadata } from "next";
import { Suspense } from "react";
import UeberstundenRechnerForm from "@/components/UeberstundenRechnerForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Überstunden berechnen — Vergütung kostenlos ermitteln",
  description:
    "Kostenloser Überstundenrechner: Vergütung für Überstunden berechnen, inklusive optionalem Zuschlag. Mit Hinweisen zur Rechtslage in Deutschland.",
  alternates: { canonical: "/arbeitsrecht/ueberstunden-rechner" },
};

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
    <div className="mx-auto max-w-xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Überstunden berechnen
      </h1>
      <p className="text-ink-600 mb-8">
        Ermitteln Sie, wie viel Ihre Überstunden wert sind — mit oder ohne
        vertraglich vereinbarten Zuschlag.
      </p>
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <UeberstundenRechnerForm />
      </Suspense>

      <div className="mt-12 space-y-4 text-sm text-ink-700">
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
    </div>
  );
}
