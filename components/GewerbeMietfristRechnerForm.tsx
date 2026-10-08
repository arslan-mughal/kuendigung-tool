"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  berechneGewerbemietkuendigungsfrist,
  formatDateDE,
  formatDateLongDE,
  type GewerbeMietkuendigungResult,
} from "@/lib/gewerbemietkuendigung";
import { formatDateISO, parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";

export default function GewerbeMietfristRechnerForm() {
  const [kuendigungsDatum, setKuendigungsDatum] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GewerbeMietkuendigungResult | null>(null);

  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setKuendigungsDatum(todayISO());
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const datum = parseISODate(kuendigungsDatum);
    if (!datum) {
      setResult(null);
      setError("Bitte geben Sie ein gültiges Datum im Format TT.MM.JJJJ ein, z. B. 15.03.2026.");
      return;
    }
    setError(null);
    setResult(berechneGewerbemietkuendigungsfrist(datum));
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white rounded-xl border border-ink-200 p-6"
      >
        <div>
          <label
            htmlFor="kuendigungsdatum"
            className="block text-sm font-medium text-ink-700 mb-1"
          >
            Geplantes Kündigungsdatum (Zugang beim Vertragspartner)
          </label>
          <DateInputDE
            id="kuendigungsdatum"
            required
            value={kuendigungsDatum}
            onChange={setKuendigungsDatum}
          />
          {error ? (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {error}
            </p>
          ) : (
            <p className="mt-1 text-xs text-ink-500">
              Format TT.MM.JJJJ. Gemeint ist das Datum, an dem die Kündigung beim
              Vermieter bzw. Mieter zugeht — nicht das Datum, an dem Sie sie schreiben.
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-accent-600 px-4 py-2.5 font-medium text-white hover:bg-accent-700"
        >
          Kündigungsfrist berechnen
        </button>
      </form>

      {result && (
        <div
          className="rounded-xl border border-accent-200 bg-accent-50 p-6 space-y-3"
          aria-live="polite"
        >
          <p className="text-sm text-ink-600">Gesetzlich frühestmögliches Vertragsende</p>
          <p className="text-3xl font-semibold text-accent-900">
            {formatDateDE(result.fruehesterTermin)}
          </p>
          <p className="text-sm text-ink-700">
            {formatDateLongDE(result.fruehesterTermin)}
          </p>
          <p className="text-sm text-ink-700">{result.fristText}</p>
          <p className="text-xs text-ink-500">
            3. Werktag des Kalendervierteljahres ({result.quartalLabel}):{" "}
            {formatDateLongDE(result.dritterWerktagDesQuartals)} — Rechtsgrundlage:{" "}
            {result.rechtsgrundlage}
          </p>
          {result.samstagHinweis && (
            <p className="text-xs text-ink-800 bg-white border border-accent-200 rounded-lg p-3">
              <strong>Sonderfall Samstag:</strong> {result.samstagHinweis}
            </p>
          )}
          <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
            {result.hinweis}
          </p>
          <Link
            href={`/wohnen/mietkuendigung-generator?objektart=gewerbe&kuendigungstermin=${formatDateISO(result.fruehesterTermin)}`}
            className="block w-full text-center rounded-lg bg-accent-600 px-4 py-3 font-medium text-white hover:bg-accent-700"
          >
            Passendes Kündigungsschreiben direkt erstellen (PDF)
          </Link>
          <p className="text-xs text-ink-500 text-center">
            Der berechnete Termin wird automatisch übernommen.
          </p>
        </div>
      )}
    </div>
  );
}
