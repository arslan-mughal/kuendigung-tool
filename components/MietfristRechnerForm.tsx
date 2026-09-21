"use client";

import { useMemo, useState } from "react";
import {
  berechneMietkuendigungsfrist,
  formatDateDE,
  type MietkuendigungResult,
} from "@/lib/mietkuendigung";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

interface Props {
  onResult?: (result: MietkuendigungResult, kuendigungsDatum: string) => void;
  hideCallToAction?: boolean;
}

export default function MietfristRechnerForm({ onResult, hideCallToAction }: Props) {
  const [kuendigungsDatum, setKuendigungsDatum] = useState(todayISO());
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => {
    if (!submitted) return null;
    const r = berechneMietkuendigungsfrist(new Date(kuendigungsDatum));
    onResult?.(r, kuendigungsDatum);
    return r;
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
            Geplantes Kündigungsdatum (Zugang beim Vermieter)
          </label>
          <input
            type="date"
            required
            value={kuendigungsDatum}
            onChange={(e) => setKuendigungsDatum(e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2 text-ink-900"
          />
          <p className="mt-1 text-xs text-ink-500">
            Gemeint ist das Datum, an dem der Vermieter die Kündigung
            erhält — nicht das Datum, an dem Sie sie schreiben.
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
          <p className="text-sm text-ink-600">Frühestmöglicher Termin</p>
          <p className="text-3xl font-semibold text-accent-900">
            {formatDateDE(result.fruehesterTermin)}
          </p>
          <p className="text-sm text-ink-700">{result.fristText}</p>
          <p className="text-xs text-ink-500">
            3. Werktag des Monats: {formatDateDE(result.dritterWerktagDesMonats)} — Rechtsgrundlage: {result.rechtsgrundlage}
          </p>
          <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
            {result.hinweis}
          </p>
          {!hideCallToAction && (
            <a
              href={`/mietkuendigungsschreiben-generator?kuendigungstermin=${result.fruehesterTermin.toISOString().slice(0, 10)}`}
              className="inline-block mt-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800"
            >
              Weiter zum Kündigungsschreiben
            </a>
          )}
        </div>
      )}
    </div>
  );
}
