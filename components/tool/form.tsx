import Link from "next/link";
import type { ReactNode } from "react";
import type { ToolGroup } from "@/lib/tools";
import { topicStyles } from "@/lib/tool-meta";
import { ArrowRightIcon } from "@/components/icons";

/**
 * Bausteine für alle Rechner- und Generator-Formulare.
 * Rein darstellend (keine Hooks) — in Server- und Client-Komponenten nutzbar.
 */

/* ------------------------------ Klassen ------------------------------ */

export const inputClass =
  "block w-full rounded-xl border border-ink-300 bg-white px-3.5 py-2.5 text-base text-ink-900 shadow-sm transition-colors placeholder:text-ink-400 hover:border-ink-400 focus:border-accent-600";

export const labelClass = "block text-sm font-semibold text-ink-800";
export const hintClass = "mt-1.5 text-sm leading-snug text-ink-600";

/** Primärer Button (volle Breite auf dem Handy). */
export function primaryButtonClass(group: ToolGroup = "arbeit"): string {
  return `inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${topicStyles[group].button}`;
}

/** Dunkler Folge-Button, z. B. "Weiter zum Kündigungsschreiben". */
export const darkButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ink-700";

/* ------------------------------ ToolCard ------------------------------ */

interface ToolCardProps {
  title?: ReactNode;
  description?: ReactNode;
  /** Schrittnummer im Kopf (1, 2, 3 …). */
  step?: number;
  group?: ToolGroup;
  children: ReactNode;
  className?: string;
  /** "form" macht daraus ein <form>-Element; Props über `formProps`. */
}

/** Weiße Karte mit Themenfarbe als Akzentlinie. */
export function ToolCard({ title, description, step, group = "arbeit", children, className = "" }: ToolCardProps) {
  const t = topicStyles[group];
  return (
    <section className={`overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm ${className}`}>
      <div aria-hidden="true" className={`h-1.5 ${t.bar}`} />
      <div className="p-5 sm:p-7">
        {(title || description) && (
          <header className="mb-5 flex items-start gap-3">
            {step !== undefined && (
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${t.badge}`}
              >
                {step}
              </span>
            )}
            <div>
              {title && <h2 className="font-serif text-xl font-bold leading-snug text-ink-900">{title}</h2>}
              {description && <p className="mt-1 text-sm leading-relaxed text-ink-600">{description}</p>}
            </div>
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/* ------------------------------- Felder ------------------------------- */

interface FieldProps {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, hint, optional, children, className = "" }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={`${labelClass} mb-1.5`}>
        {label}
        {optional && <span className="ml-1.5 text-xs font-normal text-ink-600">(optional)</span>}
      </label>
      {children}
      {hint && <p className={hintClass}>{hint}</p>}
    </div>
  );
}

/** Gruppe zusammengehöriger Felder (fieldset + legend) im Generator. */
export function FieldGroup({
  legend,
  description,
  icon,
  group = "arbeit",
  children,
}: {
  legend: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  group?: ToolGroup;
  children: ReactNode;
}) {
  const t = topicStyles[group];
  return (
    <fieldset className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm sm:p-6">
      <legend className="sr-only">{legend}</legend>
      <div aria-hidden="true" className="mb-4 flex items-start gap-3">
        {icon && <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${t.icon}`}>{icon}</span>}
        <div>
          <p className="font-serif text-lg font-bold leading-snug text-ink-900">{legend}</p>
          {description && <p className="mt-0.5 text-sm text-ink-600">{description}</p>}
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}

/* --------------------------- Auswahl-Karten --------------------------- */

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

interface RadioCardsProps<T extends string> {
  name: string;
  legend: ReactNode;
  value: T;
  options: ChoiceOption<T>[];
  onChange: (value: T) => void;
  group?: ToolGroup;
  /** Spalten ab sm; auf dem Handy immer untereinander. */
  columns?: 2 | 3;
  legendHidden?: boolean;
}

/** Radio-Gruppe als gut tippbare Karten (Tastatur- und Screenreader-tauglich). */
export function RadioCards<T extends string>({
  name,
  legend,
  value,
  options,
  onChange,
  group = "arbeit",
  columns = 2,
  legendHidden = false,
}: RadioCardsProps<T>) {
  const t = topicStyles[group];
  const cols = columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <fieldset>
      <legend className={legendHidden ? "sr-only" : `${labelClass} mb-2`}>{legend}</legend>
      <div className={`grid gap-2.5 ${cols}`}>
        {options.map((o) => (
          <label key={o.value} className="relative block cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span
              className={`flex h-full items-start gap-3 rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm font-medium text-ink-800 transition-colors hover:border-ink-400 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-600 ${t.choice}`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                  value === o.value ? `border-current` : "border-ink-400"
                }`}
              >
                {value === o.value && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
              </span>
              <span>
                <span className="block leading-snug">{o.label}</span>
                {o.hint && <span className="mt-0.5 block text-xs font-normal leading-snug text-ink-600">{o.hint}</span>}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface CheckRowProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  hint?: ReactNode;
  id?: string;
}

/** Checkbox als antippbare Zeile. */
export function CheckRow({ checked, onChange, children, hint, id }: CheckRowProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-800 transition-colors hover:border-ink-300 has-[:checked]:border-accent-300 has-[:checked]:bg-accent-50"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink-400 accent-accent-700"
      />
      <span className="leading-snug">
        <span className="font-medium">{children}</span>
        {hint && <span className="mt-0.5 block text-xs text-ink-600">{hint}</span>}
      </span>
    </label>
  );
}

/* ------------------------------ Ergebnis ------------------------------ */

interface ResultPanelProps {
  label: ReactNode;
  value: ReactNode;
  group?: ToolGroup;
  children?: ReactNode;
}

/** Große Ergebnisfläche mit Kennzahl. */
export function ResultPanel({ label, value, group = "arbeit", children }: ResultPanelProps) {
  const t = topicStyles[group];
  return (
    <section
      role="status"
      aria-live="polite"
      className={`overflow-hidden rounded-2xl border-2 shadow-sm ${t.result}`}
    >
      <div className="p-5 sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-wide text-ink-600">{label}</p>
        <p className={`mt-1 font-serif text-3xl font-bold leading-tight sm:text-4xl ${t.resultValue}`}>{value}</p>
        {children && <div className="mt-4 space-y-3">{children}</div>}
      </div>
    </section>
  );
}

type CalloutTone = "info" | "warning" | "danger" | "success";

const calloutTones: Record<CalloutTone, string> = {
  info: "border-accent-200 bg-accent-50 text-accent-900",
  warning: "border-warn-300 bg-warn-50 text-warn-900",
  danger: "border-danger-300 bg-danger-50 text-danger-900",
  success: "border-accent-200 bg-accent-50 text-accent-900",
};

/** Hinweisbox in Signalfarbe (alle Paare >= 4.5:1). */
export function Callout({
  tone = "info",
  title,
  children,
  className = "",
}: {
  tone?: CalloutTone;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role={tone === "danger" ? "alert" : undefined}
      className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${calloutTones[tone]} ${className}`}
    >
      {title && <p className="mb-0.5 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}

/** Kleine Kennzahl-Zeile im Ergebnis ("Rechtsgrundlage: …"). */
export function ResultMeta({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-ink-700">{children}</p>;
}

/** Folge-Aktion nach dem Ergebnis. */
export function NextStepLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={darkButtonClass}>
      {children}
      <ArrowRightIcon size={16} />
    </Link>
  );
}

/** Datenschutz-Zusicherung unter Formularen. */
export function LocalNote({ children }: { children?: ReactNode }) {
  return (
    <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-600">
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 018 0v4" />
      </svg>
      <span>{children ?? "Ihre Eingaben werden nur in Ihrem Browser verarbeitet und nicht gespeichert."}</span>
    </p>
  );
}

/* ------------------------- Generator: Vorschau ------------------------- */

/** Briefbogen-Vorschau: weißes Blatt mit Schatten, Serifenschrift. */
export function PaperPreview({
  title = "Live-Vorschau",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section aria-label={title} className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-md">
      <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50 px-5 py-2.5">
        <p className="text-xs font-bold uppercase tracking-wide text-ink-700">{title}</p>
        <span aria-hidden="true" className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-ink-300" />
          <span className="h-2 w-2 rounded-full bg-ink-300" />
          <span className="h-2 w-2 rounded-full bg-ink-300" />
        </span>
      </div>
      <div className="min-h-[18rem] px-6 py-6 font-serif text-[0.95rem] leading-relaxed text-ink-800 sm:px-8">
        {children}
      </div>
    </section>
  );
}

/** Platzhalter-Text in der Vorschau (noch nicht ausgefüllt). */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="text-ink-500">{children}</span>;
}

/** Download-Bereich: Fortschritt der Pflichtfelder, dann der PDF-Button. */
export function DownloadPanel({
  ready,
  filled,
  total,
  group = "arbeit",
  children,
  disclaimer,
  lang = "de",
}: {
  lang?: "de" | "en";
  ready: boolean;
  filled: number;
  total: number;
  group?: ToolGroup;
  /** Der PDF-Button (nur sichtbar, wenn alles ausgefüllt ist). */
  children: ReactNode;
  disclaimer?: ReactNode;
}) {
  const t = topicStyles[group];
  const pct = total > 0 ? Math.round((filled / total) * 100) : 0;
  const en = lang === "en";
  return (
    <section aria-label={en ? "Download PDF" : "PDF herunterladen"} className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-sm">
        <p className="font-semibold text-ink-900">{ready ? (en ? "Ready to download" : "Bereit zum Download") : en ? "Required fields" : "Pflichtfelder"}</p>
        <p className="text-ink-700">
          {filled} {en ? "of" : "von"} {total}
        </p>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={filled}
        aria-label={en ? "Required fields completed" : "Ausgefüllte Pflichtfelder"}
        className="mb-4 h-2 overflow-hidden rounded-full bg-ink-100"
      >
        <div className={`h-full rounded-full transition-all ${t.bar}`} style={{ width: `${pct}%` }} />
      </div>
      {ready ? (
        children
      ) : (
        <p className="rounded-xl bg-ink-50 px-4 py-3 text-center text-sm text-ink-700">
          {en
            ? "Fill in all required fields to download the PDF."
            : "Bitte füllen Sie alle Pflichtfelder aus, um das PDF herunterzuladen."}
        </p>
      )}
      {disclaimer && <p className="mt-3 text-xs leading-relaxed text-ink-600">{disclaimer}</p>}
    </section>
  );
}

/** Klassen für den PDF-Download-Link. */
export function downloadButtonClass(group: ToolGroup = "arbeit"): string {
  return `flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-base font-semibold shadow-sm transition-colors ${topicStyles[group].button}`;
}

/** Ladehinweis für das dynamisch geladene PDF-Modul. */
export function PdfLoading() {
  return <p className="py-3 text-center text-sm text-ink-600">PDF-Modul wird geladen…</p>;
}
