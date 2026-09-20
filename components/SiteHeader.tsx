"use client";

import { useState } from "react";

const links = [
  { href: "/kuendigungsfristrechner", label: "Fristrechner" },
  { href: "/kuendigungsschreiben-generator", label: "Kündigungsschreiben" },
  { href: "/aufhebungsvertrag-generator", label: "Aufhebungsvertrag" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white relative">
      <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
        <a href="/" className="font-semibold text-slate-900 shrink-0">
          Mein<span className="text-blue-600">Kündigungsschreiben</span>.de
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-4 text-sm text-slate-600">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-blue-600">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 text-slate-700"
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
        <nav className="md:hidden border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-3xl px-4 py-2 flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-slate-700 border-b border-slate-100 last:border-0 min-h-11"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
