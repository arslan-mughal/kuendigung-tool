"use client";

import { useState } from "react";
import {
  DocumentIcon,
  KeyIcon,
  CoinIcon,
  BlogIcon,
  GlobeIcon,
  ChevronDownIcon,
} from "@/components/icons";

const categories = [
  {
    key: "arbeitsvertrag",
    label: "Arbeitsvertrag",
    icon: DocumentIcon,
    links: [
      { href: "/kuendigungsfristrechner", label: "Kündigungsfristrechner" },
      { href: "/kuendigungsschreiben-generator", label: "Kündigungsschreiben" },
      { href: "/aufhebungsvertrag-generator", label: "Aufhebungsvertrag" },
    ],
  },
  {
    key: "miete",
    label: "Miete",
    icon: KeyIcon,
    links: [
      { href: "/mietkuendigungsfristrechner", label: "Mietkündigungsfristrechner" },
      { href: "/mietkuendigungsschreiben-generator", label: "Mietkündigung" },
    ],
  },
  {
    key: "gehalt",
    label: "Gehalt",
    icon: CoinIcon,
    links: [
      { href: "/stundenlohnrechner", label: "Stundenlohnrechner" },
      { href: "/ueberstunden-rechner", label: "Überstundenrechner" },
    ],
  },
];

// Only Deutsch is live today — structured so adding AT/CH (same language,
// different rules) or a future locale later is a data change, not a
// rebuild of this component.
const languages = [{ code: "de", label: "Deutsch" }];

export default function SiteHeader({ siteName }: { siteName: string }) {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="border-b border-ink-200 bg-white relative">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <a href="/" className="font-semibold text-ink-900 shrink-0">
          {siteName}
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm text-ink-600">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.key}
                className="relative"
                onMouseEnter={() => setOpenDropdown(cat.key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-ink-50 hover:text-accent-700"
                  onClick={() => setOpenDropdown((k) => (k === cat.key ? null : cat.key))}
                  aria-expanded={openDropdown === cat.key}
                >
                  <Icon size={16} className="text-accent-600" />
                  {cat.label}
                  <ChevronDownIcon />
                </button>
                {openDropdown === cat.key && (
                  <div className="absolute left-0 top-full pt-1 w-60 z-10">
                    <div className="rounded-xl border border-ink-200 bg-white shadow-lg p-2">
                      {cat.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="block px-3 py-2 rounded-lg text-ink-700 hover:bg-ink-50 hover:text-accent-700"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <a href="/blog" className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-ink-50 hover:text-accent-700">
            <BlogIcon size={16} className="text-accent-600" />
            Blog
          </a>

          {/* Language switcher */}
          <div
            className="relative ml-1"
            onMouseEnter={() => setOpenDropdown("lang")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-ink-200 hover:bg-ink-50"
              onClick={() => setOpenDropdown((k) => (k === "lang" ? null : "lang"))}
              aria-expanded={openDropdown === "lang"}
            >
              <GlobeIcon />
              DE
              <ChevronDownIcon />
            </button>
            {openDropdown === "lang" && (
              <div className="absolute right-0 top-full pt-1 w-40 z-10">
                <div className="rounded-xl border border-ink-200 bg-white shadow-lg p-2">
                  {languages.map((lang) => (
                    <span
                      key={lang.code}
                      className="block px-3 py-2 rounded-lg text-ink-900 font-medium bg-accent-50"
                    >
                      {lang.label}
                    </span>
                  ))}
                  <p className="px-3 pt-2 text-xs text-ink-400">
                    Weitere Länder folgen
                  </p>
                </div>
              </div>
            )}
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
          <div className="mx-auto max-w-5xl px-4 py-2 flex flex-col">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.key} className="py-2">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-accent-700">
                    <Icon size={14} className="text-accent-600" />
                    {cat.label}
                  </p>
                  {cat.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 pl-1 text-ink-700 border-b border-ink-100 last:border-0 min-h-11"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              );
            })}
            <a
              href="/blog"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5 py-3 text-ink-700 min-h-11"
            >
              <BlogIcon size={16} className="text-accent-600" />
              Blog
            </a>
            <div className="py-3 flex items-center gap-1.5 text-ink-500 text-sm border-t border-ink-100">
              <GlobeIcon size={16} />
              Deutsch — weitere Länder folgen
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
