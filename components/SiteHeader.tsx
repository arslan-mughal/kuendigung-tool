"use client";

import { useState } from "react";

const toolGroups = [
  {
    label: "Arbeitsvertrag",
    links: [
      { href: "/kuendigungsfristrechner", label: "Kündigungsfristrechner" },
      { href: "/kuendigungsschreiben-generator", label: "Kündigungsschreiben" },
      { href: "/aufhebungsvertrag-generator", label: "Aufhebungsvertrag" },
    ],
  },
  {
    label: "Miete",
    links: [
      { href: "/mietkuendigungsfristrechner", label: "Mietkündigungsfristrechner" },
      { href: "/mietkuendigungsschreiben-generator", label: "Mietkündigung" },
    ],
  },
  {
    label: "Gehalt",
    links: [
      { href: "/stundenlohnrechner", label: "Stundenlohnrechner" },
      { href: "/ueberstunden-rechner", label: "Überstundenrechner" },
    ],
  },
];

export default function SiteHeader({ siteName }: { siteName: string }) {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <header className="border-b border-ink-200 bg-white relative">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <a href="/" className="font-semibold text-ink-900 shrink-0">
          {siteName}
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-ink-600">
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              className="hover:text-accent-600 flex items-center gap-1"
              onClick={() => setToolsOpen((o) => !o)}
              aria-expanded={toolsOpen}
            >
              Werkzeuge
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {toolsOpen && (
              <div className="absolute left-0 top-full pt-2 w-64 z-10">
                <div className="rounded-xl border border-ink-200 bg-white shadow-lg p-2">
                  {toolGroups.map((group) => (
                    <div key={group.label} className="py-1">
                      <p className="px-3 py-1 text-xs font-semibold text-accent-700 font-medium">
                        {group.label}
                      </p>
                      {group.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="block px-3 py-2 rounded-lg text-ink-700 hover:bg-ink-50 hover:text-accent-600"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <a href="/blog" className="hover:text-accent-600">
            Blog
          </a>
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
            {toolGroups.map((group) => (
              <div key={group.label} className="py-2">
                <p className="text-xs font-semibold text-accent-700 font-medium">
                  {group.label}
                </p>
                {group.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-ink-700 border-b border-ink-100 last:border-0 min-h-11"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
            <a
              href="/blog"
              onClick={() => setOpen(false)}
              className="py-3 text-ink-700 min-h-11"
            >
              Blog
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
