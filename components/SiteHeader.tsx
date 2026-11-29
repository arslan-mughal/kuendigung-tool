"use client";

import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  ArrowRightIcon,
  BlogIcon,
  BookIcon,
  CheckIcon,
  ChevronDownIcon,
  CoinIcon,
  DocumentIcon,
  KeyIcon,
  LockIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { enTools, guides, tools, type SiteLink, type ToolGroup } from "@/lib/tools";

type Locale = "de" | "en";
type IconType = ComponentType<{ size?: number; className?: string }>;

interface Category {
  key: ToolGroup;
  label: string;
  icon: IconType;
  items: SiteLink[];
  /** Ratgeber-Links für die Spalte rechts im Menü. */
  more: SiteLink[];
}

const blogLink = guides.find((g) => g.href === "/blog");

function buildDe(): Category[] {
  const base: { key: ToolGroup; label: string; icon: IconType }[] = [
    { key: "arbeit", label: "Arbeitsrecht", icon: DocumentIcon },
    { key: "miete", label: "Mietrecht", icon: KeyIcon },
    { key: "gehalt", label: "Gehalt", icon: CoinIcon },
  ];
  return base.map((c) => ({
    ...c,
    items: tools.filter((t) => t.group === c.key),
    more: [
      ...guides.filter((g) => g.group === c.key && g.href !== "/blog").slice(0, 2),
      ...(blogLink ? [blogLink] : []),
    ],
  }));
}

const categoriesDe = buildDe();
const categoriesEn: Category[] = [
  { key: "arbeit", label: "Employment", icon: DocumentIcon, items: enTools, more: [] },
];

const copy = {
  de: {
    menu: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    main: "Hauptnavigation",
    cta: "Kündigung erstellen",
    ctaShort: "Erstellen",
    ctaHref: "/arbeitsrecht/kuendigungsschreiben-generator",
    blog: "Blog",
    blogHref: "/blog",
    providers: "Anbieter",
    providersHref: "/kuendigung",
    about: "Über uns",
    aboutHref: "/ueber-uns",
    contact: "Kontakt",
    language: "Sprache",
    current: "Aktuell",
    tools: "Rechner und Generatoren",
    guides: "Ratgeber",
    trust: ["Kostenlos, ohne Anmeldung", "Eingaben bleiben im Browser", "Berechnung nach BGB"],
    note: "Kostenlos und ohne Registrierung. Die Ergebnisse ersetzen keine Rechtsberatung.",
    home: "/",
  },
  en: {
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    main: "Main navigation",
    cta: "Create resignation letter",
    ctaShort: "Create",
    ctaHref: "/en/resignation-letter-generator",
    blog: "",
    blogHref: "",
    providers: "",
    providersHref: "",
    about: "",
    aboutHref: "",
    contact: "Contact",
    language: "Language",
    current: "Current",
    tools: "Calculators and generators",
    guides: "Guides",
    trust: ["Free, no sign-up", "Your input stays in your browser", "Based on German law"],
    note: "Free, no registration. Results do not replace legal advice.",
    home: "/en",
  },
} as const;

const deToEn: Record<string, string> = {
  "/": "/en",
  "/arbeitsrecht/kuendigungsfrist-rechner": "/en/notice-period-calculator",
  "/arbeitsrecht/kuendigungsschreiben-generator": "/en/resignation-letter-generator",
};
const enToDe: Record<string, string> = {
  "/en": "/",
  "/en/notice-period-calculator": "/arbeitsrecht/kuendigungsfrist-rechner",
  "/en/resignation-letter-generator": "/arbeitsrecht/kuendigungsschreiben-generator",
};

/** Welcher Themenbereich gehört zur aktuellen Seite? Der Blog zählt zu keinem Bereich. */
function groupOf(pathname: string): ToolGroup | null {
  if (pathname === "/blog" || pathname.startsWith("/blog/")) return null;
  const hit = [...tools, ...enTools, ...guides].find((t) => t.href === pathname);
  return hit?.group ?? null;
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 focus-visible:ring-offset-2";

export default function SiteHeader({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const locale: Locale = pathname.startsWith("/en") ? "en" : "de";
  const t = copy[locale];
  const categories = locale === "en" ? categoriesEn : categoriesDe;
  const currentGroup = groupOf(pathname);

  const [openMenu, setOpenMenu] = useState<ToolGroup | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<ToolGroup | null>(currentGroup);

  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerWasOpen = useRef(false);

  // Bei Seitenwechsel alles schließen.
  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
    setOpenGroup(groupOf(pathname));
  }, [pathname]);

  // Desktop-Menü: Klick außerhalb und Escape schließen.
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  // Drawer: Scroll sperren, Fokus setzen und halten, Escape schließt.
  useEffect(() => {
    if (!drawerOpen) {
      if (drawerWasOpen.current) {
        drawerWasOpen.current = false;
        menuBtnRef.current?.focus();
      }
      return;
    }
    drawerWasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const deHref = locale === "de" ? pathname : (enToDe[pathname] ?? "/");
  const enHref = locale === "en" ? pathname : (deToEn[pathname] ?? "/en");
  const active = categories.find((c) => c.key === openMenu) ?? null;
  const ActiveIcon = active?.icon;

  const langLinkBase = "flex items-center justify-center rounded-[10px] text-sm font-semibold transition-colors";
  const langOn = "bg-white text-ink-900 shadow-sm font-bold";
  const langOff = "text-ink-600 hover:text-ink-900";

  return (
    <>
      {/* Vertrauensleiste mit Sprachumschalter, nur auf Desktop.
          Der Schalter sitzt hier (dunkle Leiste), damit die Hauptnavigation
          Platz für alle Einträge hat — vorher war die Leiste zu eng und
          "Anbieter kündigen" ist in zwei Zeilen umgebrochen. Auf Tablet
          und Mobil liegt der Schalter weiterhin im Menü-Drawer. */}
      <div className="hidden bg-accent-900 text-[12.5px] text-accent-100 lg:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4">
          <ul className="flex items-center gap-6">
            {t.trust.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckIcon size={14} className="text-accent-300" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <Link href="/kontakt" className="font-semibold text-accent-100 hover:text-white hover:underline">
              {t.contact}
            </Link>
            <span aria-hidden="true" className="h-4 w-px bg-white/25" />
            <div
              role="group"
              aria-label={t.language}
              className="flex items-center gap-0.5 rounded-lg border border-white/20 bg-white/10 p-[2px]"
            >
              <Link
                href={deHref}
                lang="de"
                aria-current={locale === "de" ? "true" : undefined}
                className={`flex h-6 w-[34px] items-center justify-center rounded-md text-[12px] font-bold transition-colors ${
                  locale === "de" ? "bg-white text-accent-900" : "text-accent-100 hover:text-white"
                }`}
              >
                DE
              </Link>
              <Link
                href={enHref}
                lang="en"
                aria-current={locale === "en" ? "true" : undefined}
                className={`flex h-6 w-[34px] items-center justify-center rounded-md text-[12px] font-bold transition-colors ${
                  locale === "en" ? "bg-white text-accent-900" : "text-accent-100 hover:text-white"
                }`}
              >
                EN
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky: Navigation und CTA bleiben auf Mobilgeräten beim Scrollen erreichbar. */}
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-ink-200 bg-white">
        <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 lg:h-[72px] lg:gap-8">
          <Link
            href={t.home}
            className={`flex min-w-0 items-center gap-2.5 rounded-lg font-bold lg:shrink-0 text-ink-900 transition-opacity hover:opacity-90 ${focusRing}`}
          >
            <Logo className="h-8 w-8 shrink-0 lg:h-9 lg:w-9" />
            <span className="truncate font-serif text-base tracking-tight sm:text-lg lg:overflow-visible lg:whitespace-nowrap lg:text-xl">{siteName}</span>
          </Link>

          {/* Desktop-Navigation */}
          <nav aria-label={t.main} className="hidden items-center gap-1 lg:flex">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isOpen = openMenu === cat.key;
              const isCurrent = currentGroup === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls="mega-menu"
                  onClick={() => setOpenMenu(isOpen ? null : cat.key)}
                  className={`flex h-11 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-[15px] transition-colors ${focusRing} ${
                    isOpen
                      ? "bg-accent-50 font-bold text-accent-800"
                      : isCurrent
                        ? "font-bold text-accent-800 hover:bg-ink-50"
                        : "font-semibold text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  <Icon size={18} className={isOpen || isCurrent ? "text-accent-700" : "text-accent-600"} />
                  {cat.label}
                  <ChevronDownIcon size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
              );
            })}
            {t.blog && (
              <Link
                href={t.blogHref}
                className={`flex h-11 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-[15px] font-semibold text-ink-700 transition-colors hover:bg-ink-50 ${focusRing}`}
              >
                <BlogIcon size={18} />
                {t.blog}
              </Link>
            )}
            {/* Anbieterverzeichnis: Top-Level-Link wie der Blog — das Verzeichnis
                spannt alle Kategorien (Mobilfunk, Internet, Streaming, Fitness),
                deshalb gehört es nicht in ein einzelnes Mega-Menü. Nur auf
                Deutsch: Die Anbieterseiten gibt es nur auf Deutsch. */}
            {t.providers && (
              <Link
                href={t.providersHref}
                className={`flex h-11 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-[15px] font-semibold text-ink-700 transition-colors hover:bg-ink-50 ${focusRing}`}
              >
                <BookIcon size={18} />
                {t.providers}
              </Link>
            )}
            {t.about && (
              <Link
                href={t.aboutHref}
                aria-current={pathname === t.aboutHref ? "page" : undefined}
                className={`flex h-11 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-[15px] font-semibold text-ink-700 transition-colors hover:bg-ink-50 ${focusRing} ${pathname === t.aboutHref ? "bg-accent-50 font-bold text-accent-800" : ""}`}
              >
                <ShieldCheckIcon size={18} />
                {t.about}
              </Link>
            )}
          </nav>

          <div className="flex-1" />

          {/* Menü-Button, Tablet und Mobil */}
          <button
            ref={menuBtnRef}
            type="button"
            aria-label={t.openMenu}
            aria-expanded={drawerOpen}
            aria-controls="mobile-menu"
            onClick={() => setDrawerOpen(true)}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-paper text-ink-900 transition-colors hover:bg-paper-dark lg:hidden ${focusRing}`}
          >
            <MenuIcon />
          </button>

          {/* Mega-Menü, Desktop */}
          {active && ActiveIcon && (
            <div
              id="mega-menu"
              className={`absolute left-4 top-full z-50 mt-2 hidden w-[46rem] max-w-[calc(100%-2rem)] gap-3 rounded-[20px] border border-ink-200 bg-white p-3 shadow-[0_24px_48px_-16px_rgba(23,27,21,0.22)] lg:left-[17.5rem] lg:grid lg:max-w-[calc(100%-17.5rem)] ${
                active.more.length > 0 ? "lg:grid-cols-[minmax(0,1fr)_15.5rem]" : ""
              }`}
            >
              <div className="flex flex-col gap-1">
                <p className="px-3 pb-1 pt-1.5 text-[11.5px] font-bold uppercase tracking-[0.07em] text-ink-600">{t.tools}</p>
                {active.items.map((item) => {
                  const isHere = item.href === pathname;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isHere ? "page" : undefined}
                      className={`flex items-center gap-3.5 rounded-[14px] p-3 transition-colors ${focusRing} ${isHere ? "bg-accent-50" : "hover:bg-ink-50"}`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${isHere ? "bg-accent-100" : "bg-accent-50"}`}
                      >
                        <ActiveIcon size={20} className="text-accent-700" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2 text-[15px] font-bold text-ink-900">
                          {item.title}
                          {isHere && (
                            <span className="rounded-full border border-accent-200 bg-white px-2 py-0.5 text-[11px] font-bold text-accent-700">
                              {t.current}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-[13px] text-ink-600">{item.text}</span>
                      </span>
                      {!isHere && <ArrowRightIcon size={16} className="text-ink-500" />}
                    </Link>
                  );
                })}
              </div>

              {active.more.length > 0 && (
                <div className="flex flex-col gap-3.5 rounded-[14px] bg-paper p-[18px]">
                  <p className="flex items-center gap-2 font-serif text-[17px] font-bold text-ink-900">
                    <BookIcon size={18} className="text-accent-700" />
                    {t.guides}
                  </p>
                  {active.more.map((g) => (
                    <Link key={g.href} href={g.href} className={`block rounded-md ${focusRing}`}>
                      <span className="block text-sm font-bold text-accent-700 underline underline-offset-[3px]">{g.title}</span>
                      <span className="mt-0.5 block text-[13px] text-ink-600">{g.text}</span>
                    </Link>
                  ))}
                  <p className="mt-auto border-t border-ink-200 pt-3 text-[12.5px] leading-normal text-ink-600">{t.note}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Drawer, Tablet und Mobil */}
      <div className="lg:hidden">
        <div
          aria-hidden="true"
          onClick={() => setDrawerOpen(false)}
          className={`fixed inset-0 z-50 bg-ink-900/55 transition-opacity duration-200 ${drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        />
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.menu}
          aria-hidden={!drawerOpen}
          className={`fixed inset-y-0 right-0 z-50 flex w-[min(21.5rem,calc(100vw-3.5rem))] flex-col bg-white shadow-[-12px_0_40px_rgba(23,27,21,0.28)] transition-all duration-200 sm:w-[26rem] ${
            drawerOpen ? "visible translate-x-0" : "invisible translate-x-full"
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between pl-5 pr-3">
            <span className="font-serif text-[22px] font-bold text-ink-900">{t.menu}</span>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label={t.closeMenu}
              onClick={() => setDrawerOpen(false)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200 bg-paper text-ink-900 hover:bg-paper-dark ${focusRing}`}
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label={t.main} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-3 pb-4 pt-1">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const expanded = openGroup === cat.key;
              const isCurrent = currentGroup === cat.key;
              return (
                <div
                  key={cat.key}
                  className={`rounded-2xl border ${expanded ? "border-accent-200 bg-accent-50" : "border-ink-200 bg-white"}`}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`drawer-${cat.key}`}
                    onClick={() => setOpenGroup(expanded ? null : cat.key)}
                    className={`flex min-h-[60px] w-full items-center gap-3 rounded-2xl pl-3 pr-3.5 text-left ${focusRing} ${
                      expanded || isCurrent ? "text-accent-800" : "text-ink-900"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${expanded ? "bg-accent-100" : "bg-accent-50"}`}
                    >
                      <Icon size={19} className="text-accent-700" />
                    </span>
                    <span className="flex-1 text-base font-bold">{cat.label}</span>
                    <span className="text-[13px] text-ink-600">{cat.items.length}</span>
                    <ChevronDownIcon size={16} className={`text-ink-500 transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  <ul id={`drawer-${cat.key}`} hidden={!expanded} className="flex flex-col gap-1 px-2 pb-2">
                    {cat.items.map((item) => {
                      const isHere = item.href === pathname;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={isHere ? "page" : undefined}
                            className={`flex min-h-[52px] items-center gap-2.5 rounded-xl px-3 py-1.5 text-[15px] leading-snug ${focusRing} ${
                              isHere ? "bg-accent-700 font-bold text-white" : "bg-white font-semibold text-ink-800 hover:bg-ink-50"
                            }`}
                          >
                            <span className="flex-1">{item.title}</span>
                            {isHere ? <CheckIcon size={18} className="text-white" /> : <ArrowRightIcon size={16} className="text-ink-500" />}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}

            {t.blog && (
              <Link
                href={t.blogHref}
                className={`flex min-h-[60px] items-center gap-3 rounded-2xl border border-ink-200 bg-white pl-3 pr-3.5 text-ink-900 ${focusRing}`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-50">
                  <BlogIcon size={19} className="text-accent-700" />
                </span>
                <span className="flex-1 text-base font-bold">{t.blog}</span>
                <ArrowRightIcon size={16} className="text-ink-500" />
              </Link>
            )}
            {t.providers && (
              <Link
                href={t.providersHref}
                className={`flex min-h-[60px] items-center gap-3 rounded-2xl border border-ink-200 bg-white pl-3 pr-3.5 text-ink-900 ${focusRing}`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-50">
                  <BookIcon size={19} className="text-accent-700" />
                </span>
                <span className="flex-1 text-base font-bold">{t.providers}</span>
                <ArrowRightIcon size={16} className="text-ink-500" />
              </Link>
            )}
            {t.about && (
              <Link
                href={t.aboutHref}
                className={`flex min-h-[60px] items-center gap-3 rounded-2xl border border-ink-200 bg-white pl-3 pr-3.5 text-ink-900 ${focusRing}`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-50">
                  <ShieldCheckIcon size={19} className="text-accent-700" />
                </span>
                <span className="flex-1 text-base font-bold">{t.about}</span>
                <ArrowRightIcon size={16} className="text-ink-500" />
              </Link>
            )}
          </nav>

          <div className="flex shrink-0 flex-col gap-3 border-t border-ink-200 bg-white px-5 pb-6 pt-4">
            <p className="text-xs font-bold uppercase tracking-[0.07em] text-ink-600">{t.language}</p>
            <div role="group" aria-label={t.language} className="grid grid-cols-2 gap-1 rounded-[14px] border border-ink-200 bg-paper p-1">
              <Link href={deHref} lang="de" aria-current={locale === "de" ? "true" : undefined} className={`h-11 ${langLinkBase} text-[15px] ${locale === "de" ? langOn : langOff}`}>
                Deutsch
              </Link>
              <Link href={enHref} lang="en" aria-current={locale === "en" ? "true" : undefined} className={`h-11 ${langLinkBase} text-[15px] ${locale === "en" ? langOn : langOff}`}>
                English
              </Link>
            </div>
            <Link
              href={t.ctaHref}
              className={`flex h-[52px] items-center justify-center gap-2 rounded-xl bg-accent-700 text-base font-semibold text-white transition-colors hover:bg-accent-800 ${focusRing}`}
            >
              {t.cta}
              <ArrowRightIcon size={16} />
            </Link>
            <p className="flex items-center justify-center gap-1.5 text-[12.5px] text-ink-600">
              <LockIcon size={14} className="text-ink-600" />
              {t.trust[0]}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
