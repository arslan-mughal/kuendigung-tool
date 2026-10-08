import type { ReactNode } from "react";

interface Props {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: string;
  /** Rechte Spalte (ab lg, klebt beim Scrollen). Ohne aside: eine lesbare Spalte. */
  aside?: ReactNode;
  /** Werkzeug über die volle Breite (z. B. Formular mit Vorschau); children folgen darunter. */
  tool?: ReactNode;
  children?: ReactNode;
}

/**
 * Gemeinsames Seitengerüst für Rechner, Generatoren, Ratgeber und Blog.
 * Gleiche Breite wie Header/Footer (max-w-6xl) — Inhalt links, Kurzinfos rechts.
 */
export default function PageShell({ title, lead, eyebrow, aside, tool, children }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
      <header className="mb-8 lg:mb-10 max-w-3xl">
        {eyebrow && <p className="text-sm font-medium text-accent-700 mb-2">{eyebrow}</p>}
        <h1 className="font-serif text-3xl lg:text-4xl font-bold leading-tight text-ink-900 text-balance">
          {title}
        </h1>
        {lead && <div className="mt-4 text-lg leading-relaxed text-ink-600">{lead}</div>}
      </header>

      {tool && <div className="mb-12 lg:mb-14">{tool}</div>}

      {!children && !aside ? null : aside ? (
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
          <div className="min-w-0">{children}</div>
          <aside className="space-y-5 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
            {aside}
          </aside>
        </div>
      ) : (
        <div className="max-w-3xl">{children}</div>
      )}
    </div>
  );
}
