import type { Metadata } from "next";
import Link from "next/link";
import { DocumentIcon, KeyIcon, CoinIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      de: `${siteConfig.url}/`,
      en: `${siteConfig.url}/en`,
    },
  },
};

const arbeitsvertragTools = [
  {
    href: "/arbeitsrecht/kuendigungsfrist-rechner",
    title: "Kündigungsfrist berechnen",
    description: "Ordentlich, fristlos oder als Azubi — finden Sie Ihren frühestmöglichen Termin.",
  },
  {
    href: "/arbeitsrecht/kuendigungsschreiben-generator",
    title: "Kündigungsschreiben erstellen",
    description: "Formal korrektes PDF zum Herunterladen und Ausdrucken.",
  },
];

const mieteTools = [
  {
    href: "/wohnen/mietkuendigung-rechner",
    title: "Mietkündigungsfrist berechnen",
    description: "Die 3-Werktage-Regel nach § 573c BGB korrekt angewendet.",
  },
  {
    href: "/wohnen/mietkuendigung-generator",
    title: "Mietkündigung erstellen",
    description: "Formal korrektes PDF für Ihre Wohnungskündigung.",
  },
];

const gehaltTools = [
  {
    href: "/arbeitsrecht/stundenlohn-rechner",
    title: "Stundenlohn berechnen",
    description: "Monatsgehalt in Stundenlohn umrechnen — inklusive Mindestlohn-Vergleich.",
  },
  {
    href: "/arbeitsrecht/ueberstunden-rechner",
    title: "Überstunden berechnen",
    description: "Vergütung für geleistete Überstunden ermitteln.",
  },
];

const ratgeberLinks = [
  { href: "/arbeitsrecht/kuendigungsschreiben-muster", label: "Kündigungsschreiben Muster — was wirklich rein muss" },
  { href: "/kuendigung-probezeit", label: "Kündigung in der Probezeit" },
  { href: "/kuendigung-minijob", label: "Kündigungsfrist beim Minijob" },
  { href: "/fristlose-kuendigung", label: "Fristlose Kündigung als Arbeitnehmer" },
  { href: "/aufhebungsvertrag-muster", label: "Aufhebungsvertrag: Worauf Sie achten sollten" },
  { href: "/wohnen/mietkuendigung-muster", label: "Mietkündigung Muster — was wirklich rein muss" },
];

const homeFaq = [
  {
    frage: "Sind die Rechner und Generatoren wirklich kostenlos?",
    antwort:
      "Ja, vollständig und ohne Registrierung. Alle Berechnungen laufen direkt in Ihrem Browser.",
  },
  {
    frage: "Ersetzen die Ergebnisse eine anwaltliche Beratung?",
    antwort:
      "Nein. Die Rechner bilden die gesetzliche Regel für den Standardfall ab und nennen die jeweilige Rechtsgrundlage — bei komplexeren Situationen oder Streitfällen empfiehlt sich zusätzlich anwaltlicher Rat.",
  },
  {
    frage: "Werden meine eingegebenen Daten gespeichert?",
    antwort:
      "Nein. Die Berechnung und PDF-Erstellung erfolgt clientseitig in Ihrem Browser — Ihre Angaben wie Name und Adresse werden nicht an einen Server übertragen.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink-200 bg-paper-dark">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20 grid gap-10 md:grid-cols-[3fr_2fr] items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-ink-900 leading-tight mb-5 text-balance">
              Kündigen, richtig und rechtzeitig.
            </h1>
            <p className="text-lg text-ink-600 mb-8 max-w-lg">
              Berechnen Sie Ihre gesetzliche Kündigungsfrist und erstellen
              Sie im Anschluss direkt ein formal korrektes Kündigungsschreiben
              — kostenlos, in unter drei Minuten.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/arbeitsrecht/kuendigungsfrist-rechner"
                className="rounded-lg bg-ink-900 px-5 py-3 font-medium text-white hover:bg-ink-800"
              >
                Kündigungsfrist berechnen
              </Link>
              <Link
                href="/wohnen/mietkuendigung-rechner"
                className="rounded-lg border border-ink-300 bg-white px-5 py-3 font-medium text-ink-800 hover:border-ink-400"
              >
                Mietkündigung berechnen
              </Link>
            </div>
          </div>

          <div className="hidden md:flex justify-center">
            <svg width="220" height="260" viewBox="0 0 220 260" fill="none" aria-hidden="true">
              <rect x="20" y="10" width="160" height="220" rx="6" fill="white" stroke="var(--color-ink-300)" strokeWidth="1.5" />
              <path d="M45 55h110M45 75h110M45 95h70" stroke="var(--color-ink-200)" strokeWidth="2" strokeLinecap="round" />
              <path d="M45 150h60M45 168h90" stroke="var(--color-ink-200)" strokeWidth="2" strokeLinecap="round" />
              <path d="M45 195c15 8 30 8 45 0" stroke="var(--color-ink-500)" strokeWidth="2" strokeLinecap="round" />
              <circle cx="165" cy="205" r="38" fill="var(--color-accent-600)" />
              <path d="M148 206l11 11 22-24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14">
        <div className="max-w-3xl mb-14">
          <p className="text-ink-700 leading-relaxed mb-4">
            Eine Kündigung oder ein Auszug ist selten der einfache Teil —
            die eigentliche Unsicherheit liegt meist bei der Frist und der
            korrekten Form. Diese Seite bietet kostenlose Rechner und
            Generatoren für die häufigsten Situationen: die Kündigung
            eines Arbeitsvertrags, die Kündigung einer Mietwohnung, und
            die Berechnung von Stundenlohn und Überstunden — jeweils mit
            der zugrunde liegenden gesetzlichen Regelung genannt, nicht
            nur mit einem fertigen Ergebnis.
          </p>
          <p className="text-ink-700 leading-relaxed">
            Für Arbeitnehmer gilt in der Regel eine gesetzliche
            Kündigungsfrist von vier Wochen zum 15. oder zum Ende eines
            Kalendermonats (§ 622 Abs. 1 BGB), unabhängig von der
            Beschäftigungsdauer. Für Mieter gilt eine Frist von drei
            Monaten, konkret bemessen an einem Stichtag — dem dritten
            Werktag des Monats (§ 573c BGB). Beide Fristen berechnet diese
            Seite automatisch und korrekt, inklusive Sonderfällen wie
            Probezeit, Ausbildungsverhältnis oder fristloser Kündigung.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-sm font-medium text-accent-700 mb-4">Arbeitsvertrag</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {arbeitsvertragTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors"
              >
                <div className="mb-3"><DocumentIcon /></div>
                <p className="font-semibold text-ink-900 mb-1">{tool.title}</p>
                <p className="text-sm text-ink-600">{tool.description}</p>
              </Link>
            ))}
            <Link
              href="/arbeitsrecht/aufhebungsvertrag-generator"
              className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors sm:col-span-2"
            >
              <div className="mb-3"><DocumentIcon /></div>
              <p className="font-semibold text-ink-900 mb-1">Alternative: Aufhebungsvertrag</p>
              <p className="text-sm text-ink-600">
                Einvernehmliche Beendigung statt einseitiger Kündigung —
                inklusive Hinweis auf das Sperrzeit-Risiko.
              </p>
            </Link>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-sm font-medium text-accent-700 mb-4">Miete</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {mieteTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors"
              >
                <div className="mb-3"><KeyIcon /></div>
                <p className="font-semibold text-ink-900 mb-1">{tool.title}</p>
                <p className="text-sm text-ink-600">{tool.description}</p>
              </Link>
            ))}
            <Link
              href="/wohnen/gewerbemietvertrag-kuendigen"
              className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors sm:col-span-2"
            >
              <div className="mb-3"><KeyIcon /></div>
              <p className="font-semibold text-ink-900 mb-1">Gewerberaum: Kündigungsfrist berechnen</p>
              <p className="text-sm text-ink-600">
                Geschäftsräume statt Wohnung gemietet? Die Quartalsfrist
                nach § 580a Abs. 2 BGB, mit eigenem Rechner.
              </p>
            </Link>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-sm font-medium text-accent-700 mb-4">Gehalt</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {gehaltTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors"
              >
                <div className="mb-3"><CoinIcon /></div>
                <p className="font-semibold text-ink-900 mb-1">{tool.title}</p>
                <p className="text-sm text-ink-600">{tool.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-14 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold text-accent-700 mb-2">1</p>
            <p className="font-semibold text-ink-900 mb-1">Frist berechnen</p>
            <p className="text-sm text-ink-600">
              Angaben zu Ihrem Vertrag eingeben, frühestmöglichen Termin
              in Sekunden erhalten.
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-accent-700 mb-2">2</p>
            <p className="font-semibold text-ink-900 mb-1">Dokument erstellen</p>
            <p className="text-sm text-ink-600">
              Der berechnete Termin fließt direkt in den passenden
              Generator ein.
            </p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-accent-700 mb-2">3</p>
            <p className="font-semibold text-ink-900 mb-1">Ausdrucken &amp; unterschreiben</p>
            <p className="text-sm text-ink-600">
              PDF herunterladen, von Hand unterschreiben — Schriftform ist
              gesetzlich vorgeschrieben (§ 623 BGB bzw. § 568 BGB).
            </p>
          </div>
        </div>

        <div className="mb-14 max-w-3xl">
          <h2 className="text-lg font-semibold text-ink-900 mb-4">
            Warum diese Seite
          </h2>
          <ul className="space-y-2 text-sm text-ink-700 list-disc list-inside">
            <li>Kostenlos und ohne Registrierung nutzbar</li>
            <li>Jedes Ergebnis nennt die konkrete Rechtsgrundlage (§-Angabe)</li>
            <li>Berechnung und PDF-Erstellung laufen im Browser — keine Übertragung Ihrer Daten an einen Server</li>
            <li>Dokumente im DIN 5008-Format, direkt druckfertig</li>
            <li>Deckt auch Sonderfälle ab: Probezeit, Ausbildung, fristlose Kündigung</li>
          </ul>
        </div>

        <FaqSection items={homeFaq} />

        <div className="mt-14">
          <h2 className="text-lg font-semibold text-ink-900 mb-4">Ratgeber</h2>
          <ul className="space-y-2 text-sm">
            {ratgeberLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-accent-700 hover:text-accent-800 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
