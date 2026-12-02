"use client";

import { useState } from "react";
import { calculateVacationCompensation } from "@/lib/keyword-calculators";
import { formatEUR } from "@/lib/stundenlohn";
import {
  Callout,
  Field,
  LocalNote,
  NextStepLink,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
} from "@/components/tool/form";

const numberValue = (value: string) => Number.parseFloat(value.replace(",", ".")) || 0;

export default function UrlaubsabgeltungRechnerForm() {
  const [openDays, setOpenDays] = useState("10");
  const [earnings, setEarnings] = useState("11700");
  const [overtimePay, setOvertimePay] = useState("0");
  const [workdaysPerWeek, setWorkdaysPerWeek] = useState("5");

  const result = calculateVacationCompensation({
    openDays: numberValue(openDays),
    earningsLast13Weeks: numberValue(earnings),
    includedOvertimePay: numberValue(overtimePay),
    regularWorkdaysPerWeek: numberValue(workdaysPerWeek),
  });

  return (
    <div className="space-y-6">
      <ToolCard
        group="gehalt"
        step={1}
        title="Offene Tage und Verdienst"
        description="Grundlage ist der durchschnittliche Verdienst der letzten 13 Wochen vor dem Ende des Arbeitsverhältnisses."
      >
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Offene Urlaubstage" htmlFor="abgeltung-tage">
              <input
                id="abgeltung-tage"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.5"
                value={openDays}
                onChange={(event) => setOpenDays(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Regelmäßige Arbeitstage pro Woche" htmlFor="abgeltung-wochentage">
              <input
                id="abgeltung-wochentage"
                type="number"
                inputMode="decimal"
                min="0"
                max="7"
                step="0.5"
                value={workdaysPerWeek}
                onChange={(event) => setWorkdaysPerWeek(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field
              label="Bruttoverdienst letzte 13 Wochen (EUR)"
              htmlFor="abgeltung-verdienst"
              hint="Bei gleichbleibendem Monatsgehalt sind das ungefähr drei Monatsgehälter."
            >
              <input
                id="abgeltung-verdienst"
                type="number"
                inputMode="decimal"
                min="0"
                step="50"
                value={earnings}
                onChange={(event) => setEarnings(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field
              label="Darin enthaltene zusätzliche Überstundenvergütung (EUR)"
              htmlFor="abgeltung-zuschlag"
              optional
              hint="Grundvergütung und Zuschlag für Überstunden; beides bleibt im gesetzlichen Modell außer Betracht."
            >
              <input
                id="abgeltung-zuschlag"
                type="number"
                inputMode="decimal"
                min="0"
                step="10"
                value={overtimePay}
                onChange={(event) => setOvertimePay(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <LocalNote />
        </div>
      </ToolCard>

      <ResultPanel
        group="gehalt"
        label="Urlaubsabgeltung brutto"
        value={formatEUR(result.grossTotal)}
      >
        <ResultMeta>
          {formatEUR(result.relevantEarnings)} relevanter Verdienst ÷ {result.divisorWorkdays.toLocaleString("de-DE")} Arbeitstage
          = {formatEUR(result.grossPerDay)} je Urlaubstag.
        </ResultMeta>
        <Callout tone="warning" title="Bruttobetrag">
          Steuern und Sozialabgaben sind noch nicht abgezogen. Ob die offenen Tage tatsächlich
          abzugelten sind, hängt außerdem von Anspruch, Verfall und Arbeitsverhältnis ab.
        </Callout>
        <NextStepLink href="/arbeitsrecht/resturlaubsrechner">
          Zuerst Resturlaub berechnen
        </NextStepLink>
      </ResultPanel>
    </div>
  );
}
