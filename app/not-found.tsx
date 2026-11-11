import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import NotFoundContent from "@/components/NotFoundContent";
import { siteConfig } from "@/lib/site-config";

/**
 * Root 404 fallback for URLs outside any route group (e.g. a mistyped
 * /admin/... path). It renders inside the root layout only, so it carries
 * minimal chrome of its own — deliberately no database access here, so the
 * page renders even if the database is down.
 */
export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function RootNotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-ink-200">
        <div className="mx-auto flex max-w-6xl items-center px-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <span className="font-serif text-lg font-bold text-ink-900">{siteConfig.name}</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-800">
          Fehler 404
        </p>
        <h1 className="font-serif text-3xl font-bold leading-tight text-ink-900 sm:text-4xl">
          Diese Seite gibt es leider nicht
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-700">
          Die Adresse, die Sie aufgerufen haben, existiert nicht (mehr) — vielleicht ist sie
          vertippt, oder die Seite wurde verschoben.
        </p>
        <div className="mt-8">
          <NotFoundContent />
        </div>
      </main>
      <footer className="border-t border-ink-200 py-6 text-center text-sm text-ink-500">
        <Link href="/" className="hover:text-ink-900 hover:underline">
          {siteConfig.name}
        </Link>
      </footer>
    </div>
  );
}
