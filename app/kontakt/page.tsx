import type { Metadata } from "next";
import { submitContact } from "./actions";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Fragen oder Feedback zu MeinKündigungsschreiben.de?",
  alternates: { canonical: "/kontakt" },
};

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">Kontakt</h1>
      <p className="text-slate-700 mb-6">
        Frage, Fehler gefunden, oder Feedback? Schreiben Sie uns.
      </p>

      {params.sent && (
        <p className="mb-4 rounded-lg bg-green-50 border border-green-200 text-green-800 px-4 py-3 text-sm">
          Danke — Ihre Nachricht ist angekommen.
        </p>
      )}
      {params.error && (
        <p className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
          Bitte füllen Sie alle Felder mit einer gültigen E-Mail-Adresse aus.
        </p>
      )}

      <form action={submitContact} className="space-y-4 bg-white rounded-xl border border-slate-200 p-6">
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
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <input
          name="email"
          type="email"
          placeholder="E-Mail"
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <textarea
          name="message"
          placeholder="Ihre Nachricht"
          required
          rows={5}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          Absenden
        </button>
      </form>
    </div>
  );
}
