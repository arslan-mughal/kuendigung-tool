import Link from "next/link";

function DocumentIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-accent-600">
      <path d="M6 2h9l5 5v15a1 1 0 01-1 1H6a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 2v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 12h8M8 15.5h8M8 8.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-accent-600">
      <circle cx="8" cy="15" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11.5 11.5L20 3M17 6l2.5 2.5M14.5 8.5L16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CoinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-accent-600">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v10M9.5 9.5c0-1.1 1.1-2 2.5-2s2.5.7 2.5 1.8-1.1 1.7-2.5 1.7-2.5.6-2.5 1.7S10.6 15 12 15s2.5-.9 2.5-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const arbeitsvertragTools = [
  {
    href: "/kuendigungsfristrechner",
    title: "Kündigungsfrist berechnen",
    description: "Ordentlich, fristlos oder als Azubi — finden Sie Ihren frühestmöglichen Termin.",
  },
  {
    href: "/kuendigungsschreiben-generator",
    title: "Kündigungsschreiben erstellen",
    description: "Formal korrektes PDF zum Herunterladen und Ausdrucken.",
  },
];

const mieteTools = [
  {
    href: "/mietkuendigungsfristrechner",
    title: "Mietkündigungsfrist berechnen",
    description: "Die 3-Werktage-Regel nach § 573c BGB korrekt angewendet.",
  },
  {
    href: "/mietkuendigungsschreiben-generator",
    title: "Mietkündigung erstellen",
    description: "Formal korrektes PDF für Ihre Wohnungskündigung.",
  },
];

const gehaltTools = [
  {
    href: "/stundenlohnrechner",
    title: "Stundenlohn berechnen",
    description: "Monatsgehalt in Stundenlohn umrechnen — inklusive Mindestlohn-Vergleich.",
  },
  {
    href: "/ueberstunden-rechner",
    title: "Überstunden berechnen",
    description: "Vergütung für geleistete Überstunden ermitteln.",
  },
];

const ratgeberLinks = [
  { href: "/kuendigungsschreiben-muster", label: "Kündigungsschreiben Muster — was wirklich rein muss" },
  { href: "/kuendigung-probezeit", label: "Kündigung in der Probezeit" },
  { href: "/kuendigung-minijob", label: "Kündigungsfrist beim Minijob" },
  { href: "/fristlose-kuendigung", label: "Fristlose Kündigung als Arbeitnehmer" },
  { href: "/aufhebungsvertrag-muster", label: "Aufhebungsvertrag: Worauf Sie achten sollten" },
  { href: "/mietkuendigung-muster", label: "Mietkündigung Muster — was wirklich rein muss" },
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
                href="/kuendigungsfristrechner"
                className="rounded-lg bg-ink-900 px-5 py-3 font-medium text-white hover:bg-ink-800"
              >
                Kündigungsfrist berechnen
              </Link>
              <Link
                href="/mietkuendigungsfristrechner"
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
              href="/aufhebungsvertrag-generator"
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

        <div>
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
