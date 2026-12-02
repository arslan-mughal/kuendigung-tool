"use client";

import { useState } from "react";
import DateInputDE from "@/components/DateInputDE";
import { calculateParentalLeave } from "@/lib/keyword-calculators";
import {
  Callout,
  Field,
  LocalNote,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
} from "@/components/tool/form";

const numberValue = (value: string) => Number.parseFloat(value.replace(",", ".")) || 0;
const monthsLabel = (value: number) =>
  `${value.toLocaleString("de-DE", { maximumFractionDigits: 2 })} Monate`;

export default function ElternzeitrechnerForm() {
  const [birthDate, setBirthDate] = useState("2027-01-01");
  const [startDate, setStartDate] = useState("2027-01-01");
  const [durationMonths, setDurationMonths] = useState("12");
  const [extraDays, setExtraDays] = useState("0");
  const [alreadyUsed, setAlreadyUsed] = useState("0");
  const [alreadyUsedAfterThird, setAlreadyUsedAfterThird] = useState("0");

  const result = calculateParentalLeave({
    birthDate,
    startDate,
    durationMonths: numberValue(durationMonths),
    extraDays: numberValue(extraDays),
    alreadyUsedMonths: numberValue(alreadyUsed),
    alreadyUsedAfterThirdBirthdayMonths: numberValue(alreadyUsedAfterThird),
  });

  return (
    <div className="space-y-6">
      <ToolCard
        group="arbeit"
        step={1}
        title="Geburt und geplanter Abschnitt"
        description="Der Rechner plant einen zusammenhängenden Abschnitt und prüft die wichtigsten Höchstgrenzen."
      >
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Geburtsdatum des Kindes" htmlFor="elternzeit-geburt">
              <DateInputDE
                id="elternzeit-geburt"
                value={birthDate}
                onChange={setBirthDate}
                className={inputClass}
              />
            </Field>
            <Field label="Geplanter Beginn" htmlFor="elternzeit-beginn">
              <DateInputDE
                id="elternzeit-beginn"
                value={startDate}
                onChange={setStartDate}
                className={inputClass}
              />
            </Field>
            <Field label="Dauer in vollen Monaten" htmlFor="elternzeit-monate">
              <input
                id="elternzeit-monate"
                type="number"
                inputMode="numeric"
                min="0"
                max="36"
                step="1"
                value={durationMonths}
                onChange={(event) => setDurationMonths(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Zusätzliche Tage" htmlFor="elternzeit-tage" optional>
              <input
                id="elternzeit-tage"
                type="number"
                inputMode="numeric"
                min="0"
                max="31"
                step="1"
                value={extraDays}
                onChange={(event) => setExtraDays(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field
              label="Bereits genommene Elternzeit (Monate)"
              htmlFor="elternzeit-genommen"
              optional
            >
              <input
                id="elternzeit-genommen"
                type="number"
                inputMode="decimal"
                min="0"
                max="36"
                step="0.5"
                value={alreadyUsed}
                onChange={(event) => setAlreadyUsed(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field
              label="Davon nach dem 3. Geburtstag (Monate)"
              htmlFor="elternzeit-genommen-nach-drei"
              optional
            >
              <input
                id="elternzeit-genommen-nach-drei"
                type="number"
                inputMode="decimal"
                min="0"
                max="24"
                step="0.5"
                value={alreadyUsedAfterThird}
                onChange={(event) => setAlreadyUsedAfterThird(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <LocalNote />
        </div>
      </ToolCard>

      {result ? (
        <ResultPanel group="arbeit" label="Geplantes Ende der Elternzeit" value={result.endDate}>
          <ResultMeta>
            Beginn: {result.startDate} · Dauer: {monthsLabel(result.plannedMonths)} · spätestes
            mögliches Ende: {result.latestPossibleEndDate}
          </ResultMeta>
          <ResultMeta>
            <strong>Antrag spätestens bis {result.applicationDeadline}</strong> beim Arbeitgeber
            stellen ({result.applicationWeeks} Wochen vor Beginn).
          </ResultMeta>
          {result.afterThirdBirthdayApplicationDeadline && (
            <ResultMeta>
              Der Abschnitt reicht über den 3. Geburtstag ({result.thirdBirthday}) hinaus. Für den
              Anteil ab dem 3. Geburtstag ist die 13-Wochen-Frist zu beachten; rechnerischer
              Stichtag: {result.afterThirdBirthdayApplicationDeadline}.
            </ResultMeta>
          )}
          <ResultMeta>
            Nach diesem Abschnitt verbleiben rechnerisch {monthsLabel(result.remainingMonths)} von
            insgesamt 36 Monaten; davon nach dem 3. Geburtstag höchstens noch{" "}
            {monthsLabel(result.remainingAfterThirdBirthdayMonths)}.
          </ResultMeta>
          {result.warnings.map((warning) => (
            <Callout key={warning} tone="warning" title="Bitte prüfen">
              {warning}
            </Callout>
          ))}
        </ResultPanel>
      ) : (
        <Callout tone="warning" title="Datum fehlt">
          Bitte geben Sie ein gültiges Geburtsdatum und einen gültigen Beginn ein.
        </Callout>
      )}
    </div>
  );
}
