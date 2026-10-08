"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  DocumentIcon,
  KeyIcon,
  CoinIcon,
  BlogIcon,
  GlobeIcon,
  ChevronDownIcon,
} from "@/components/icons";

const categoriesDe = [
  {
    key: "arbeitsvertrag",
    label: "Arbeitsvertrag",
    icon: DocumentIcon,
    links: [
      { href: "/arbeitsrecht/kuendigungsfrist-rechner", label: "Kündigungsfristrechner" },
      { href: "/arbeitsrecht/kuendigungsschreiben-generator", label: "Kündigungsschreiben" },
      { href: "/arbeitsrecht/aufhebungsvertrag-generator", label: "Aufhebungsvertrag" },
    ],
  },
  {
    key: "miete",
    label: "Miete",
    icon: KeyIcon,
    links: [
      { href: "/wohnen/mietkuendigung-rechner", label: "Mietkündigungsfristrechner" },
      { href: "/wohnen/mietkuendigung-generator", label: "Mietkündigung" },
      { href: "/wohnen/gewerbemietvertrag-kuendigen", label: "Gewerbemietvertrag Kündigungsfrist" },
    ],
  },
  {
    key: "gehalt",
    label: "Gehalt",
    icon: CoinIcon,
    links: [
      { href: "/arbeitsrecht/stundenlohn-rechner", label: "Stundenlohnrechner" },
      { href: "/arbeitsrecht/ueberstunden-rechner", label: "Überstundenrechner" },
    ],
  },
];

const categoriesEn = [
  {
    key: "employment",
    label: "Employment",
    icon: DocumentIcon,
    links: [
      { href: "/en/notice-period-calculator", label: "Notice Period Calculator" },
      { href: "/en/resignation-letter-generator", label: "Resignation Letter Generator" },
    ],
  },
];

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

export default function SiteHeader({ siteName }: { siteName: string }) {
  const pathname = usePathname();
  const locale: "de" | "en" = pathname.startsWith("/en") ? "en" : "de";
  const categories = locale === "en" ? categoriesEn : categoriesDe;

  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const otherLocaleHref =
    locale === "en" ? (enToDe[pathname] ?? "/") : (deToEn[pathname] ?? "/en");

  return (
    <header className="border-b border-ink-200 bg-white relative">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        
        {/* Brand Link with Logo */}
        <Link
          href={locale === "en" ? "/en" : "/"}
          className="flex items-center gap-2.5 font-bold text-ink-900 shrink-0 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 rounded-lg"
        >
          <Logo className="w-8 h-8" />
          <span className="text-base sm:text-lg tracking-tight">{siteName}</span>
        </Link>

        {/* Desktop nav */}
        <nav ref={navRef} className="hidden md:flex items-center gap-1 text-sm text-ink-600">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isOpen = openDropdown === cat.key;
            return (
              <div key={cat.key} className="relative">
                <button
                  type="button"
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                    isOpen ? "bg-ink-50 text-accent-700" : "hover:bg-ink-50 hover:text-accent-700"
                  }`}
                  onClick={() => setOpenDropdown(isOpen ? null : cat.key)}
                  aria-expanded={isOpen}
                >
                  <Icon size={16} className="text-accent-600" />
                  {cat.label}
                  <ChevronDownIcon className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div
                  className={`absolute left-0 top-full pt-2 w-64 z-20 transition-all duration-150 ${
                    isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
                >
                  <div className="rounded-xl border border-ink-200 bg-white shadow-lg shadow-ink-900/5 p-2">
                    {cat.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3 py-2.5 rounded-lg text-ink-700 hover:bg-accent-50 hover:text-accent-800 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {locale === "de" && (
            <Link
              href="/blog"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-ink-50 hover:text-accent-700"
            >
              <BlogIcon size={16} className="text-accent-600" />
              Blog
            </Link>
          )}

          {/* Language switcher */}
          <div className="relative ml-2 pl-2 border-l border-ink-200">
            <button
              type="button"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border transition-colors ${
                openDropdown === "lang" ? "border-accent-300 bg-accent-50" : "border-ink-200 hover:bg-ink-50"
              }`}
              onClick={() => setOpenDropdown(openDropdown === "lang" ? null : "lang")}
              aria-expanded={openDropdown === "lang"}
            >
              <GlobeIcon />
              {locale.toUpperCase()}
              <ChevronDownIcon className={`transition-transform ${openDropdown === "lang" ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`absolute right-0 top-full pt-2 w-44 z-20 transition-all duration-150 ${
                openDropdown === "lang" ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="rounded-xl border border-ink-200 bg-white shadow-lg shadow-ink-900/5 p-2">
                <Link
                  href="/"
                  onClick={() => setOpenDropdown(null)}
                  className={`block px-3 py-2.5 rounded-lg transition-colors ${
                    locale === "de" ? "bg-accent-50 text-accent-800 font-medium" : "text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  Deutsch
                </Link>
                <Link
                  href={locale === "de" ? otherLocaleHref : "/en"}
                  onClick={() => setOpenDropdown(null)}
                  className={`block px-3 py-2.5 rounded-lg transition-colors ${
                    locale === "en" ? "bg-accent-50 text-accent-800 font-medium" : "text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  English
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 text-ink-700"
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav className="md:hidden border-t border-ink-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-2 flex flex-col">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.key} className="py-2">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-accent-700">
                    <Icon size={14} className="text-accent-600" />
                    {cat.label}
                  </p>
                  {cat.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 pl-1 text-ink-700 border-b border-ink-100 last:border-0 min-h-11"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              );
            })}
            {locale === "de" && (
              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="flex items-center gap-1.5 py-3 text-ink-700 min-h-11"
              >
                <BlogIcon size={16} className="text-accent-600" />
                Blog
              </Link>
            )}
            <div className="py-3 flex items-center gap-4 text-sm border-t border-ink-100">
              <GlobeIcon size={16} className="text-ink-500" />
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={locale === "de" ? "font-semibold text-accent-700" : "text-ink-600"}
              >
                Deutsch
              </Link>
              <Link
                href={locale === "de" ? otherLocaleHref : "/en"}
                onClick={() => setOpen(false)}
                className={locale === "en" ? "font-semibold text-accent-700" : "text-ink-600"}
              >
                English
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}