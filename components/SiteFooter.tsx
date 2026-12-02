"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  CoinIcon,
  DocumentIcon,
  KeyIcon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
} from "@/components/icons";

interface Props {
  siteName: string;
  tagline: string;
  contactEmail: string;
}

type IconType = ComponentType<{ size?: number; className?: string }>;

interface FooterGroupData {
  key: string;
  label: string;
  icon: IconType;
  links: { href: string; label: string }[];
}

const groupsDe: FooterGroupData[] = [
  {
    key: "arbeit",
    label: "Arbeitsrecht",
    icon: DocumentIcon,
    links: [
      { href: "/arbeitsrecht/kuendigungsfrist-rechner", label: "Kündigungsfristrechner" },
      { href: "/arbeitsrecht/kuendigungsschreiben-generator", label: "Kündigungsschreiben" },
      { href: "/arbeitsrecht/aufhebungsvertrag-generator", label: "Aufhebungsvertrag" },
      { href: "/kuendigung-probezeit", label: "Kündigung in der Probezeit" },
      { href: "/fristlose-kuendigung", label: "Fristlose Kündigung" },
      { href: "/arbeitsrecht/abfindungsrechner", label: "Abfindungsrechner" },
      { href: "/arbeitsrecht/elternzeitrechner", label: "Elternzeitrechner" },
      { href: "/kuendigung-minijob", label: "Kündigung beim Minijob" },
    ],
  },
  {
    key: "miete",
    label: "Mietrecht",
    icon: KeyIcon,
    links: [
      { href: "/wohnen/mietkuendigung-rechner", label: "Mietkündigungsfristrechner" },
      { href: "/wohnen/mietkuendigung-generator", label: "Mietkündigung" },
      { href: "/gewerbe/gewerbemietkuendigungsfrist-rechner", label: "Gewerbemietvertrag Kündigungsfrist Rechner" },
      { href: "/wohnen/mietkuendigung-muster", label: "Mietkündigung Muster" },
    ],
  },
  {
    key: "gehalt",
    label: "Gehalt, Urlaub und Verträge",
    icon: CoinIcon,
    links: [
      { href: "/arbeitsrecht/stundenlohn-rechner", label: "Stundenlohnrechner" },
      { href: "/arbeitsrecht/ueberstunden-rechner", label: "Überstunden auszahlen" },
      { href: "/arbeitsrecht/urlaubsabgeltung-rechner", label: "Urlaubsabgeltung Rechner" },
      { href: "/arbeitsrecht/resturlaubsrechner", label: "Resturlaubsrechner" },
      { href: "/fitnessstudio-kuendigen", label: "Fitnessstudio kündigen" },
      { href: "/handyvertrag-kuendigen", label: "Handyvertrag kündigen" },
      { href: "/kuendigung", label: "Alle Anbieter im Überblick" },
      { href: "/blog", label: "Ratgeber-Blog" },
    ],
  },
];

const groupsEn: FooterGroupData[] = [
  {
    key: "arbeit",
    label: "Employment",
    icon: DocumentIcon,
    links: [
      { href: "/en/notice-period-calculator", label: "Notice Period Calculator" },
      { href: "/en/resignation-letter-generator", label: "Resignation Letter Generator" },
    ],
  },
];

const copy = {
  de: {
    tagline: null as string | null,
    disclaimer:
      "Alle Angaben ohne Gewähr. Diese Seite bietet keine Rechtsberatung und ersetzt keine anwaltliche Beratung im Einzelfall.",
    bandTitle: "Frist berechnen, Schreiben erstellen, rechtzeitig zustellen.",
    bandText: "Kostenlos, ohne Anmeldung. Ihre Eingaben bleiben im Browser.",
    primary: { href: "/arbeitsrecht/kuendigungsfrist-rechner", label: "Frist berechnen" },
    secondary: { href: "/arbeitsrecht/kuendigungsschreiben-generator", label: "Schreiben erstellen" },
    legal: [
      { href: "/ueber-uns", label: "Über uns" },
      { href: "/kontakt", label: "Kontakt" },
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ],
    legalLabel: "Rechtliches",
    made: "Gemacht in Deutschland",
    badges: [
      { icon: "check", text: "100% kostenlos" },
      { icon: "lock", text: "Ohne Anmeldung" },
      { icon: "shield", text: "Keine Datenspeicherung" },
    ] as const,
  },
  en: {
    tagline: "Free tools for ending a German employment contract, correctly.",
    disclaimer:
      "Provided without guarantee. This site does not offer legal advice and does not replace consultation with a lawyer for your specific situation.",
    bandTitle: "Calculate the notice period, create the letter, deliver it in time.",
    bandText: "Free, no sign-up. Your input stays in your browser.",
    primary: { href: "/en/notice-period-calculator", label: "Calculate notice period" },
    secondary: { href: "/en/resignation-letter-generator", label: "Create letter" },
    legal: [
      { href: "/kontakt", label: "Contact" },
      { href: "/impressum", label: "Legal Notice (Impressum)" },
      { href: "/datenschutz", label: "Privacy Policy (Datenschutz)" },
    ],
    legalLabel: "Legal (German only)",
    made: "Made in Germany",
    badges: [
      { icon: "check", text: "100% free" },
      { icon: "lock", text: "No sign-up" },
      { icon: "shield", text: "No data storage" },
    ] as const,
  },
} as const;

/** Auf diesen Seiten bleibt das Footer-Band weg (die Startseite hat direkt davor einen eigenen Abschluss). */
const NO_BAND = ["/", "/en", "/kontakt", "/impressum", "/datenschutz"];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900";

/** Mobil ein Akkordeon, ab Tablet eine normale Spalte. Die Links stehen immer im HTML. */
function FooterGroup({ group, defaultOpen, first }: { group: FooterGroupData; defaultOpen: boolean; first: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = group.icon;
  const listId = `footer-${group.key}`;
  return (
    <nav
      aria-label={group.label}
      className={`border-b border-ink-700 md:border-0 ${first ? "border-t md:border-t-0" : ""}`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-14 w-full items-center gap-2.5 rounded-md text-left text-accent-300 md:hidden ${focusRing}`}
      >
        <Icon size={18} className="text-accent-300" />
        <span className="flex-1 text-[13px] font-bold uppercase tracking-[0.08em]">{group.label}</span>
        <ChevronDownIcon size={16} className={`text-ink-300 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <h3 className="mb-3.5 hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-accent-300 md:flex">
        <Icon size={16} className="text-accent-300" />
        {group.label}
      </h3>
      <ul id={listId} className={`${open ? "flex" : "hidden"} flex-col pb-3 md:flex md:gap-2.5 md:pb-0`}>
        {group.links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className={`flex min-h-12 items-center rounded-md text-[15px] leading-snug text-ink-200 hover:text-white hover:underline hover:underline-offset-4 md:min-h-0 md:text-[14.5px] ${focusRing}`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function SiteFooter({ siteName, tagline, contactEmail }: Props) {
  const pathname = usePathname();
  const locale: "de" | "en" = pathname.startsWith("/en") ? "en" : "de";
  const t = copy[locale];
  const groups = locale === "en" ? groupsEn : groupsDe;
  const showBand = !NO_BAND.includes(pathname);
  const lineTagline = t.tagline ?? tagline;
  const linkBase = `flex min-h-12 items-center rounded-md text-sm text-ink-200 hover:text-white hover:underline hover:underline-offset-4 md:min-h-0 ${focusRing}`;

  const badgeIcon = (icon: "check" | "lock" | "shield") =>
    icon === "check" ? (
      <CheckIcon size={16} className="text-accent-300" />
    ) : icon === "lock" ? (
      <LockIcon size={16} className="text-accent-300" />
    ) : (
      <ShieldCheckIcon size={16} className="text-accent-300" />
    );

  return (
    <footer className="bg-ink-900 text-ink-200">
      <div className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
        {showBand && (
          <div className="flex flex-col gap-4 rounded-[20px] bg-accent-800 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8 lg:py-7">
            <div>
              <h2 className="font-serif text-[22px] leading-tight text-paper sm:text-2xl lg:text-[26px]">{t.bandTitle}</h2>
              <p className="mt-1.5 text-[14.5px] leading-normal text-accent-100 sm:text-[15px]">{t.bandText}</p>
            </div>
            <div className="grid shrink-0 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:flex lg:items-center">
              <Link
                href={t.primary.href}
                className={`flex h-[52px] items-center justify-center gap-2 rounded-xl bg-paper px-6 text-base font-bold text-accent-900 transition-colors hover:bg-white lg:h-12 lg:text-[15px] ${focusRing}`}
              >
                {t.primary.label}
                <ArrowRightIcon size={16} className="hidden lg:block" />
              </Link>
              <Link
                href={t.secondary.href}
                className={`flex h-[52px] items-center justify-center rounded-xl border border-accent-300 px-6 text-base font-semibold text-paper transition-colors hover:bg-accent-700 lg:h-12 lg:text-[15px] ${focusRing}`}
              >
                {t.secondary.label}
              </Link>
            </div>
          </div>
        )}

        <div className={`grid gap-8 md:grid-cols-3 md:gap-x-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-12 ${showBand ? "mt-7 md:mt-10 lg:mt-12" : ""}`}>
          {/* Marke */}
          <div className="md:col-span-3 md:grid md:grid-cols-2 md:items-start md:gap-8 md:border-b md:border-ink-700 md:pb-8 lg:col-span-1 lg:block lg:border-0 lg:pb-0">
            <div>
              <Link href={locale === "en" ? "/en" : "/"} className={`flex items-center gap-3 rounded-lg ${focusRing}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper lg:h-12 lg:w-12">
                  <Logo className="h-8 w-8 lg:h-9 lg:w-9" />
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-lg font-bold text-white lg:text-xl">{siteName}</span>
                  <span className="mt-0.5 block text-sm text-ink-200 lg:hidden">{lineTagline}</span>
                </span>
              </Link>
              <p className="mt-3.5 hidden text-[15px] text-ink-200 lg:block">{lineTagline}</p>
            </div>
            <div className="mt-4 md:mt-0 lg:mt-3">
              <p className="text-[13px] leading-relaxed text-ink-300">{t.disclaimer}</p>
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className={`mt-1 flex min-h-12 items-center gap-2 rounded-md text-sm font-semibold text-ink-200 hover:text-white md:mt-2 md:min-h-0 ${focusRing}`}
                >
                  <MailIcon size={16} className="text-accent-300" />
                  {contactEmail}
                </a>
              )}
            </div>
          </div>

          {groups.map((g, i) => (
            <FooterGroup key={g.key} group={g} defaultOpen={pathname.startsWith("/wohnen") ? g.key === "miete" : false} first={i === 0} />
          ))}
        </div>

        {/* Vertrauens-Badges: das Alleinstellungsmerkmal gegenüber kostenpflichtigen Versanddiensten */}
        <ul
          aria-label={locale === "en" ? "Our promise" : "Unser Versprechen"}
          className="mt-8 grid grid-cols-3 items-start gap-x-2 gap-y-3 border-t border-ink-700 pt-6 md:mt-10 md:flex md:flex-wrap md:items-center md:gap-x-6 md:gap-y-2.5"
        >
          {t.badges.map((b) => (
            <li key={b.text} className="flex min-w-0 flex-col items-center gap-1.5 text-center text-[11.5px] font-semibold leading-snug text-ink-100 md:flex-row md:text-left md:text-sm">
              {badgeIcon(b.icon)}
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Untere Leiste */}
      <div className="md:mt-10 md:border-t md:border-ink-700">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-[13px] text-ink-300 md:min-h-[72px] md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
          <ul aria-label={t.legalLabel} className="grid grid-cols-2 md:order-2 md:flex md:items-center md:gap-6">
            {t.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkBase}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-ink-700 pt-4 md:order-1 md:mt-0 md:border-0 md:pt-0">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} {siteName}
            </p>
            <p className="md:hidden">{t.made}</p>
          </div>
          <p className="hidden md:order-3 md:block">{t.made}</p>
        </div>
      </div>
    </footer>
  );
}
