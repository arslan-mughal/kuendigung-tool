"use client";

import { useEffect, useMemo, useState } from "react";
import {
  berechneMietkuendigungsfrist,
  formatDateDE,
  type MietkuendigungResult,
} from "@/lib/mietkuendigung";
import { formatDateISO, parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";
import {
  Callout,
  Field,
  LocalNote,
  NextStepLink,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
  primaryButtonClass,
} from "@/components/tool/form";


interface Props {
  onResult?: (result: MietkuendigungResult, kuendigungsDatum: string) => void;
  hideCallToAction?: boolean;
}

export default function MietfristRechnerForm({ onResult, hideCallToAction }: Props) {
  const [kuendigungsDatum, setKuendigungsDatum] = useState("");
  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setKuendigungsDatum(todayISO());
  }, []);
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => {
    if (!submitted) return null;
    const datum = parseISODate(kuendigungsDatum);
    if (!datum) return null;
    const r = berechneMietkuendigungsfrist(datum);
    onResult?.(r, kuendigungsDatum);
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, kuendigungsDatum]);

  return (
    <div className="space-y-6">
      <ToolCard
        group="miete"
        step={1}
        title="Ihre Angaben"
        description="Ein Datum genügt: wann die Kündigung beim Vermieter eingeht."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-5"
        >
          <Field
            label="Geplantes Kündigungsdatum (Zugang beim Vermieter)"
            htmlFor="mietfrist-datum"
            hint="Gemeint ist das Datum, an dem der Vermieter die Kündigung erhält — nicht das Datum, an dem Sie sie schreiben."
          >
            <DateInputDE
              id="mietfrist-datum"
              required
              className={inputClass}
              value={kuendigungsDatum}
              onChange={setKuendigungsDatum}
            />
          </Field>

          <button type="submit" className={primaryButtonClass("miete")}>
            Kündigungsfrist berechnen
          </button>
          <LocalNote />
        </form>
      </ToolCard>

      {result && (
        <ResultPanel group="miete" label="Frühestmöglicher Termin" value={formatDateDE(result.fruehesterTermin)}>
          <ResultMeta>{result.fristText}</ResultMeta>
          <p className="text-sm text-ink-600">
            3. Werktag des Monats: {formatDateDE(result.dritterWerktagDesMonats)} — Rechtsgrundlage:{" "}
            {result.rechtsgrundlage}
          </p>
          <Callout tone="warning">{result.hinweis}</Callout>
          {!hideCallToAction && (
            <NextStepLink href={`/wohnen/mietkuendigung-generator?kuendigungstermin=${formatDateISO(result.fruehesterTermin)}`}>
              Weiter zum Kündigungsschreiben
            </NextStepLink>
          )}
        </ResultPanel>
      )}
    </div>
  );
}
