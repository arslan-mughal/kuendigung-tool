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
import {
  Callout,
  Field,
  LocalNote,
  ResultMeta,
  ResultPanel,
  ToolCard,
  darkButtonClass,
  inputClass,
  primaryButtonClass,
} from "@/components/tool/form";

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
      <ToolCard
        group="miete"
        step={1}
        title="Ihre Angaben"
        description="Ein Datum genügt: wann die Kündigung beim Vertragspartner eingeht."
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field
            label="Geplantes Kündigungsdatum (Zugang beim Vertragspartner)"
            htmlFor="kuendigungsdatum"
            hint={
              error
                ? undefined
                : "Format TT.MM.JJJJ. Gemeint ist das Datum, an dem die Kündigung beim Vermieter bzw. Mieter zugeht — nicht das Datum, an dem Sie sie schreiben."
            }
          >
            <DateInputDE
              id="kuendigungsdatum"
              required
              className={inputClass}
              value={kuendigungsDatum}
              onChange={setKuendigungsDatum}
            />
            {error && (
              <p role="alert" className="mt-1.5 text-sm text-danger-700">
                {error}
              </p>
            )}
          </Field>

          <button type="submit" className={primaryButtonClass("miete")}>
            Kündigungsfrist berechnen
          </button>
          <LocalNote />
        </form>
      </ToolCard>

      {result && (
        <ResultPanel
          group="miete"
          label="Gesetzlich frühestmögliches Vertragsende"
          value={formatDateDE(result.fruehesterTermin)}
        >
          <ResultMeta>{formatDateLongDE(result.fruehesterTermin)}</ResultMeta>
          <ResultMeta>{result.fristText}</ResultMeta>
          <p className="text-sm text-ink-600">
            3. Werktag des Kalendervierteljahres ({result.quartalLabel}):{" "}
            {formatDateLongDE(result.dritterWerktagDesQuartals)} — Rechtsgrundlage: {result.rechtsgrundlage}
          </p>
          {result.samstagHinweis && (
            <Callout tone="info" title="Sonderfall Samstag">
              {result.samstagHinweis}
            </Callout>
          )}
          <Callout tone="warning">{result.hinweis}</Callout>
          <div>
            <Link
              href={`/wohnen/mietkuendigung-generator?objektart=gewerbe&kuendigungstermin=${formatDateISO(result.fruehesterTermin)}`}
              className={`${darkButtonClass} w-full sm:w-auto`}
            >
              Passendes Kündigungsschreiben direkt erstellen (PDF)
            </Link>
            <p className="mt-2 text-xs text-ink-600">Der berechnete Termin wird automatisch übernommen.</p>
          </div>
        </ResultPanel>
      )}
    </div>
  );
}
