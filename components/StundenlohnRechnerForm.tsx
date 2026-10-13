"use client";

import { useState } from "react";
import {
  monatsgehaltZuStundenlohn,
  stundenlohnZuMonatsgehalt,
  AKTUELLER_MINDESTLOHN,
  formatEUR,
} from "@/lib/stundenlohn";

import {
  Callout,
  Field,
  LocalNote,
  NextStepLink,
  RadioCards,
  ResultPanel,
  ToolCard,
  inputClass,
} from "@/components/tool/form";

type Richtung = "monatToStunde" | "stundeToMonat";

export default function StundenlohnRechnerForm() {
  const [richtung, setRichtung] = useState<Richtung>("monatToStunde");
  const [monatsgehalt, setMonatsgehalt] = useState("3000");
  const [stundenlohn, setStundenlohn] = useState("17.31");
  const [wochenstunden, setWochenstunden] = useState("40");

  const wochenstundenNum = parseFloat(wochenstunden) || 0;

  const ergebnisStundenlohn =
    richtung === "monatToStunde"
      ? monatsgehaltZuStundenlohn(parseFloat(monatsgehalt) || 0, wochenstundenNum)
      : parseFloat(stundenlohn) || 0;

  const ergebnisMonatsgehalt =
    richtung === "stundeToMonat"
      ? stundenlohnZuMonatsgehalt(parseFloat(stundenlohn) || 0, wochenstundenNum)
      : parseFloat(monatsgehalt) || 0;

  const unterMindestlohn = ergebnisStundenlohn > 0 && ergebnisStundenlohn < AKTUELLER_MINDESTLOHN;

  return (
    <div className="space-y-6">
      <ToolCard
        group="gehalt"
        step={1}
        title="Ihre Angaben"
        description="Das Ergebnis aktualisiert sich bei jeder Eingabe."
      >
        <div className="space-y-5">
          <RadioCards
            name="richtung"
            group="gehalt"
            legend="Was möchten Sie berechnen?"
            value={richtung}
            onChange={setRichtung}
            options={[
              { value: "monatToStunde", label: "Monatsgehalt → Stundenlohn" },
              { value: "stundeToMonat", label: "Stundenlohn → Monatsgehalt" },
            ]}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {richtung === "monatToStunde" ? (
              <Field label="Bruttomonatsgehalt (EUR)" htmlFor="sl-monat">
                <input
                  id="sl-monat"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  value={monatsgehalt}
                  onChange={(e) => setMonatsgehalt(e.target.value)}
                  className={inputClass}
                />
              </Field>
            ) : (
              <Field label="Bruttostundenlohn (EUR)" htmlFor="sl-stunde">
                <input
                  id="sl-stunde"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={stundenlohn}
                  onChange={(e) => setStundenlohn(e.target.value)}
                  className={inputClass}
                />
              </Field>
            )}

            <Field label="Wochenarbeitsstunden" htmlFor="sl-wochenstunden">
              <input
                id="sl-wochenstunden"
                type="number"
                inputMode="decimal"
                min="0"
                value={wochenstunden}
                onChange={(e) => setWochenstunden(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <LocalNote />
        </div>
      </ToolCard>

      <ResultPanel
        group="gehalt"
        label={richtung === "monatToStunde" ? "Ihr Bruttostundenlohn" : "Ihr Bruttomonatsgehalt"}
        value={formatEUR(richtung === "monatToStunde" ? ergebnisStundenlohn : ergebnisMonatsgehalt)}
      >
        {unterMindestlohn && (
          <Callout tone="danger" title="Unter dem gesetzlichen Mindestlohn">
            Das liegt unter dem gesetzlichen Mindestlohn von aktuell {formatEUR(AKTUELLER_MINDESTLOHN)} pro Stunde
            (MiLoG).
          </Callout>
        )}
        <NextStepLink href="/arbeitsrecht/ueberstunden-rechner">Weiter zum Überstundenrechner</NextStepLink>
      </ResultPanel>
    </div>
  );
}
