import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import { submitContact } from "./actions";
import PageShell from "@/components/PageShell";
import ToolSidebar from "@/components/ToolSidebar";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/kontakt");
  return buildPageMetadata("/kontakt", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Kontakt – Ihre Nachricht an uns",
    },
    description:
      override?.metaDescription?.trim() ||
      "Fragen, Feedback oder Fehler gefunden? Schreiben Sie uns über das Formular. Hinweis: Wir bieten keine Rechtsberatung an, antworten aber persönlich.",
    alternates: { canonical: "/kontakt" },
  });
}

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const params = await searchParams;

  return (
    <PageShell
      adScope="none"
      title="Kontakt"
      lead="Frage, Fehler gefunden, oder Feedback? Schreiben Sie uns."
      aside={
        <>
          <p className="rounded-xl border border-ink-200 bg-white p-5 text-sm leading-relaxed text-ink-700">
            <strong className="block font-serif text-lg text-ink-900 mb-2">Bevor Sie schreiben</strong>
            Auf den Seiten der Rechner und Generatoren finden Sie die jeweilige Rechtsgrundlage und häufige Fragen. Die Texte ersetzen keine Rechtsberatung.
          </p>
          <ToolSidebar current="/kontakt" />
        </>
      }
    >
      {params.sent && (
        <p className="mb-4 rounded-lg bg-accent-50 border border-accent-200 text-accent-900 px-4 py-3 text-sm">
          Danke — Ihre Nachricht ist angekommen.
        </p>
      )}
      {params.error && (
        <p className="mb-4 rounded-lg bg-danger-50 border border-danger-300 text-danger-900 px-4 py-3 text-sm">
          Bitte füllen Sie alle Felder mit einer gültigen E-Mail-Adresse aus.
        </p>
      )}

      <form action={submitContact} className="max-w-2xl space-y-4 bg-white rounded-xl border border-ink-200 p-6">
        {/* Honeypot field — hidden from real users via CSS, bots often fill it */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
        <input
          name="name"
          placeholder="Name"
          required
          className="w-full rounded-lg border border-ink-300 px-3 py-2"
        />
        <input
          name="email"
          type="email"
          placeholder="E-Mail"
          required
          className="w-full rounded-lg border border-ink-300 px-3 py-2"
        />
        <textarea
          name="message"
          placeholder="Ihre Nachricht"
          required
          rows={5}
          className="w-full rounded-lg border border-ink-300 px-3 py-2"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-accent-600 px-4 py-2.5 font-medium text-white hover:bg-accent-700"
        >
          Absenden
        </button>
      </form>
    </PageShell>
  );
}
