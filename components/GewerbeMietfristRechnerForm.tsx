"use client";

import { useMemo, useState } from "react";
import {
  berechneGewerbemietkuendigungsfrist,
  formatDateDE,
  type GewerbeMietkuendigungResult,
} from "@/lib/gewerbemietkuendigung";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function GewerbeMietfristRechnerForm() {
  const [kuendigungsDatum, setKuendigungsDatum] = useState(todayISO());
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo<GewerbeMietkuendigungResult | null>(() => {
    if (!submitted) return null;
    return berechneGewerbemietkuendigungsfrist(new Date(kuendigungsDatum));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, kuendigungsDatum]);

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-4 bg-white rounded-xl border border-ink-200 p-6"
      >
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Geplantes Kündigungsdatum (Zugang beim Vertragspartner)
          </label>
          <input
            type="date"
            required
            value={kuendigungsDatum}
            onChange={(e) => setKuendigungsDatum(e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2 text-ink-900"
          />
          <p className="mt-1 text-xs text-ink-500">
            Gemeint ist das Datum, an dem die Kündigung beim Vermieter bzw.
            Mieter zugeht — nicht das Datum, an dem Sie sie schreiben.
          </p>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-accent-600 px-4 py-2.5 font-medium text-white hover:bg-accent-700"
        >
          Kündigungsfrist berechnen
        </button>
      </form>

      {result && (
        <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 space-y-3">
          <p className="text-sm text-ink-600">
            Gesetzlich frühestmöglicher Termin
          </p>
          <p className="text-3xl font-semibold text-accent-900">
            {formatDateDE(result.fruehesterTermin)}
          </p>
          <p className="text-sm text-ink-700">{result.fristText}</p>
          <p className="text-xs text-ink-500">
            3. Werktag des Kalendervierteljahres ({result.quartalLabel}):{" "}
            {formatDateDE(result.dritterWerktagDesQuartals)} —
            Rechtsgrundlage: {result.rechtsgrundlage}
          </p>
          <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
            {result.hinweis}
          </p>
        </div>
      )}
    </div>
  );
}
