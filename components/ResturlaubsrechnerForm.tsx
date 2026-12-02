"use client";

import { useState } from "react";
import DateInputDE from "@/components/DateInputDE";
import { calculateRemainingVacation } from "@/lib/keyword-calculators";
import {
  Callout,
  Field,
  LocalNote,
  NextStepLink,
  RadioCards,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
} from "@/components/tool/form";

const numberValue = (value: string) => Number.parseFloat(value.replace(",", ".")) || 0;
const daysLabel = (value: number) =>
  `${value.toLocaleString("de-DE", { maximumFractionDigits: 2 })} Tage`;

export default function ResturlaubsrechnerForm() {
  const [annualDays, setAnnualDays] = useState("30");
  const [employmentStart, setEmploymentStart] = useState("2026-01-01");
  const [employmentEnd, setEmploymentEnd] = useState("2026-06-30");
  const [takenDays, setTakenDays] = useState("5");
  const [previousEmployerDays, setPreviousEmployerDays] = useState("0");
  const [dateMeaning, setDateMeaning] = useState<"leaving" | "ongoing">("leaving");

  const result = calculateRemainingVacation({
    annualEntitlementDays: numberValue(annualDays),
    employmentStart,
    employmentEndOrReference: employmentEnd,
    employmentEndsOnDate: dateMeaning === "leaving",
    takenDays: numberValue(takenDays),
    grantedByPreviousEmployerDays: numberValue(previousEmployerDays),
  });

  return (
    <div className="space-y-6">
      <ToolCard
        group="arbeit"
        step={1}
        title="Jahresurlaub und Beschäftigungszeit"
        description="Geben Sie den vertraglichen Jahresurlaub in Arbeitstagen ein, nicht in Werktagen."
      >
        <div className="space-y-5">
          <RadioCards
            name="resturlaub-datumsbedeutung"
            group="arbeit"
            legend="Was bedeutet das zweite Datum?"
            value={dateMeaning}
            onChange={setDateMeaning}
            options={[
              {
                value: "leaving",
                label: "Austritt",
                hint: "Das Arbeitsverhältnis endet an diesem Datum.",
              },
              {
                value: "ongoing",
                label: "Laufende Beschäftigung",
                hint: "Stichtag, ohne dass das Arbeitsverhältnis endet.",
              },
            ]}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Jahresurlaub (Arbeitstage)" htmlFor="resturlaub-jahr">
              <input
                id="resturlaub-jahr"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.5"
                value={annualDays}
                onChange={(event) => setAnnualDays(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Bereits genommene Tage" htmlFor="resturlaub-genommen">
              <input
                id="resturlaub-genommen"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.5"
                value={takenDays}
                onChange={(event) => setTakenDays(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Beschäftigungsbeginn" htmlFor="resturlaub-beginn">
              <DateInputDE
                id="resturlaub-beginn"
                value={employmentStart}
                onChange={setEmploymentStart}
                className={inputClass}
              />
            </Field>
            <Field
              label={dateMeaning === "leaving" ? "Austrittsdatum" : "Stichtag"}
              htmlFor="resturlaub-ende"
              hint={
                dateMeaning === "leaving"
                  ? "Letzter Tag des Arbeitsverhältnisses."
                  : "Datum, für das Sie den Anspruch bei laufender Beschäftigung rechnen."
              }
            >
              <DateInputDE
                id="resturlaub-ende"
                value={employmentEnd}
                onChange={setEmploymentEnd}
                className={inputClass}
              />
            </Field>
            <Field
              label="Beim Vorarbeitgeber gewährte Tage"
              htmlFor="resturlaub-vorarbeitgeber"
              optional
              hint="Nur Tage für dasselbe Kalenderjahr."
            >
              <input
                id="resturlaub-vorarbeitgeber"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.5"
                value={previousEmployerDays}
                onChange={(event) => setPreviousEmployerDays(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <LocalNote />
        </div>
      </ToolCard>

      {result ? (
        <ResultPanel
          group="arbeit"
          label="Verbleibender Resturlaub"
          value={daysLabel(result.remainingAfterStatutoryRoundingDays)}
        >
          <ResultMeta>{result.basis}</ResultMeta>
          <ResultMeta>
            Anspruch {result.calendarYear}: {daysLabel(result.entitlementExactDays)} exakt
            {result.entitlementAfterStatutoryRoundingDays !== result.entitlementExactDays
              ? `, nach § 5 Abs. 2 BUrlG ${daysLabel(result.entitlementAfterStatutoryRoundingDays)}`
              : ""}
            . Volle Beschäftigungsmonate im Jahr: {result.fullMonthsInYear}.
          </ResultMeta>
          {result.warnings.map((warning) => (
            <Callout key={warning} tone="warning" title="Bitte prüfen">
              {warning}
            </Callout>
          ))}
          <NextStepLink href="/arbeitsrecht/urlaubsabgeltung-rechner">
            Resturlaub in Geld umrechnen
          </NextStepLink>
        </ResultPanel>
      ) : (
        <Callout tone="warning" title="Datum fehlt">
          Bitte geben Sie gültige Daten für Beschäftigungsbeginn und Austritt oder Stichtag ein.
        </Callout>
      )}
    </div>
  );
}
