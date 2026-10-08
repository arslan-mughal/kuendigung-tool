import type { ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/admin/icons";

/**
 * Shared building blocks of the admin. No hooks in here, so everything works
 * in Server and Client Components alike.
 */

/* ---------------------------- class helpers ---------------------------- */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";
const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent-600 text-white shadow-sm hover:bg-accent-700",
  dark: "bg-ink-900 text-white shadow-sm hover:bg-ink-800",
  secondary: "border border-ink-200 bg-white text-ink-800 shadow-sm hover:border-ink-300 hover:bg-ink-50",
  ghost: "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
  danger: "border border-red-200 bg-white text-red-700 hover:bg-red-50",
};
const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base",
};

/** Class string for a <button> or <Link> that should look like a button. */
export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md"): string {
  return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]}`;
}

export const INPUT_CLASS =
  "w-full rounded-xl border border-ink-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 transition-colors hover:border-ink-400 focus:border-accent-600 read-only:cursor-not-allowed read-only:bg-ink-50 read-only:text-ink-500 disabled:cursor-not-allowed disabled:bg-ink-50 aria-[invalid=true]:border-red-400";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/* ------------------------------- layout -------------------------------- */

/** Standard content container of every admin page. */
export function PageContainer({
  children,
  width = "wide",
}: {
  children: ReactNode;
  width?: "narrow" | "default" | "wide";
}) {
  const max = width === "narrow" ? "max-w-3xl" : width === "default" ? "max-w-5xl" : "max-w-7xl";
  return <div className={`mx-auto w-full ${max} px-4 py-6 sm:px-6 sm:py-8 lg:px-8`}>{children}</div>;
}

export function PageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="mb-6 sm:mb-8">
      {back ? (
        <Link
          href={back.href}
          className="mb-3 inline-flex items-center gap-1.5 text-sm text-ink-500 transition-colors hover:text-accent-700"
        >
          <Icon name="arrow-left" size={15} />
          {back.label}
        </Link>
      ) : null}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-ink-900">{title}</h1>
          {description ? <p className="mt-1.5 max-w-2xl text-sm text-ink-500">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </header>
  );
}

export function Card({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-ink-200/80 bg-white shadow-[0_1px_2px_rgba(23,27,21,0.04)]",
        padded && "p-5 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  icon?: IconName;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        {icon ? (
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
            <Icon name={icon} size={16} />
          </span>
        ) : null}
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-ink-900">{title}</h2>
          {description ? <p className="mt-0.5 text-sm text-ink-500">{description}</p> : null}
        </div>
      </div>
      {action}
    </div>
  );
}

/* ------------------------------ small parts ---------------------------- */

export type BadgeTone = "neutral" | "accent" | "green" | "amber" | "red" | "blue";

const BADGE_TONES: Record<BadgeTone, string> = {
  neutral: "bg-ink-100 text-ink-700",
  accent: "bg-accent-50 text-accent-800",
  green: "bg-green-50 text-green-800",
  amber: "bg-amber-50 text-amber-800",
  red: "bg-red-50 text-red-700",
  blue: "bg-blue-50 text-blue-800",
};

export function Badge({
  children,
  tone = "neutral",
  dot = false,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
        BADGE_TONES[tone],
      )}
    >
      {dot ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

export function Notice({
  tone,
  children,
  title,
}: {
  tone: "success" | "error" | "info" | "warning";
  children: ReactNode;
  title?: string;
}) {
  const styles = {
    success: "border-accent-200 bg-accent-50 text-accent-900",
    error: "border-red-200 bg-red-50 text-red-800",
    info: "border-blue-200 bg-blue-50 text-blue-900",
    warning: "border-amber-200 bg-amber-50 text-amber-900",
  }[tone];
  const icon: IconName =
    tone === "success" ? "check-circle" : tone === "error" ? "alert-circle" : tone === "warning" ? "alert-triangle" : "info";
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cx("flex items-start gap-3 rounded-xl border px-4 py-3 text-sm", styles)}
    >
      <Icon name={icon} size={18} className="mt-0.5 shrink-0" />
      <div className="min-w-0">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-ink-300 bg-white px-6 py-14 text-center">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-50 text-accent-700">
        <Icon name={icon} size={22} />
      </span>
      <p className="font-semibold text-ink-900">{title}</p>
      {description ? <p className="mx-auto mt-1 max-w-md text-sm text-ink-500">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  href,
  tone = "accent",
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon: IconName;
  href?: string;
  tone?: "accent" | "amber" | "blue" | "ink";
}) {
  const toneClass = {
    accent: "bg-accent-50 text-accent-700",
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
    ink: "bg-ink-100 text-ink-700",
  }[tone];
  const body = (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink-500">{label}</p>
        <span className={cx("flex h-9 w-9 items-center justify-center rounded-xl", toneClass)}>
          <Icon name={icon} size={18} />
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-ink-900">{value}</p>
      {hint ? <p className="mt-1 text-sm text-ink-500">{hint}</p> : null}
    </>
  );
  const className =
    "block rounded-2xl border border-ink-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(23,27,21,0.04)]";
  return href ? (
    <Link href={href} className={cx(className, "transition-all hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-md")}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

/** Form field wrapper: label, control, hint and error with correct a11y ids. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
  optional,
}: {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink-800">
        {label}
        {optional ? <span className="text-xs font-normal text-ink-400">optional</span> : null}
      </label>
      {children}
      {hint ? (
        <div id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-ink-500">
          {hint}
        </div>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Space-separated ids for aria-describedby. */
export function describedBy(id: string, hasHint: boolean, hasError: boolean): string | undefined {
  const ids = [hasHint ? `${id}-hint` : null, hasError ? `${id}-error` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

/** Progress bar for "n of max characters" with a green recommended range. */
export function LengthMeter({
  length,
  min,
  max,
  hardMax,
}: {
  length: number;
  min: number;
  max: number;
  hardMax?: number;
}) {
  const scaleMax = hardMax ?? Math.round(max * 1.4);
  const pct = Math.min(100, (length / scaleMax) * 100);
  const tone = length === 0 ? "bg-ink-200" : length < min ? "bg-amber-400" : length <= max ? "bg-accent-600" : "bg-red-500";
  return (
    <div className="mt-2 flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100" aria-hidden="true">
        <div className={cx("h-full rounded-full transition-all", tone)} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-24 shrink-0 text-right text-xs tabular-nums text-ink-500">
        {length} / {max}
      </span>
    </div>
  );
}

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const initials =
    name
      .replace(/@.*$/, "")
      .split(/[\s._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "?";
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
      className="inline-flex shrink-0 select-none items-center justify-center rounded-full bg-accent-100 font-semibold text-accent-800"
    >
      {initials}
    </span>
  );
}

/* ------------------------------ formatting ----------------------------- */

export function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function formatDateTimeDE(date: Date): string {
  return date.toLocaleString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** "vor 5 Min.", "vor 3 Std.", "vor 2 Tagen", else the date. */
export function timeAgoDE(date: Date, now: Date = new Date()): string {
  const seconds = Math.max(0, Math.round((now.getTime() - date.getTime()) / 1000));
  if (seconds < 60) return "gerade eben";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `vor ${minutes} Min.`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `vor ${hours} Std.`;
  const days = Math.round(hours / 24);
  if (days < 7) return days === 1 ? "gestern" : `vor ${days} Tagen`;
  return formatDateDE(date);
}

/** Score ring colour classes shared by list, dashboard and editor. */
export function scoreTone(score: number): { text: string; bg: string; badge: BadgeTone; label: string } {
  if (score >= 80) return { text: "text-accent-700", bg: "bg-accent-600", badge: "green", label: "Gut" };
  if (score >= 55) return { text: "text-amber-700", bg: "bg-amber-500", badge: "amber", label: "Ausbaufähig" };
  return { text: "text-red-700", bg: "bg-red-500", badge: "red", label: "Schwach" };
}
