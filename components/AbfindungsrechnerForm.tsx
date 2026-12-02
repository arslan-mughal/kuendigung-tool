"use client";

import { useState } from "react";
import { calculateSeverance } from "@/lib/keyword-calculators";
import { formatEUR } from "@/lib/stundenlohn";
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

type Rounding = "kschg" | "exact";

const numberValue = (value: string) => Number.parseFloat(value.replace(",", ".")) || 0;

export default function AbfindungsrechnerForm() {
  const [monthlyGross, setMonthlyGross] = useState("3600");
  const [annualSpecialPayments, setAnnualSpecialPayments] = useState("0");
  const [years, setYears] = useState("6");
  const [months, setMonths] = useState("0");
  const [factor, setFactor] = useState("0.5");
  const [rounding, setRounding] = useState<Rounding>("kschg");

  const result = calculateSeverance({
    monthlyGross: numberValue(monthlyGross),
    annualSpecialPayments: numberValue(annualSpecialPayments),
    years: numberValue(years),
    months: numberValue(months),
    factor: numberValue(factor),
    rounding,
  });

  return (
    <div className="space-y-6">
      <ToolCard
        group="arbeit"
        step={1}
        title="Ihre Angaben"
        description="Das Ergebnis ist ein Brutto-Orientierungswert und aktualisiert sich bei jeder Eingabe."
      >
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Bruttomonatsverdienst (EUR)"
              htmlFor="abfindung-monat"
              hint="Regelmäßiges Bruttogehalt vor Steuern und Sozialabgaben."
            >
              <input
                id="abfindung-monat"
                type="number"
                inputMode="decimal"
                min="0"
                step="50"
                value={monthlyGross}
                onChange={(event) => setMonthlyGross(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field
              label="Regelmäßige Sonderzahlungen pro Jahr (EUR)"
              htmlFor="abfindung-sonder"
              optional
              hint="Zum Beispiel 13. Gehalt oder regelmäßiger Bonus; wird durch 12 geteilt."
            >
              <input
                id="abfindung-sonder"
                type="number"
                inputMode="decimal"
                min="0"
                step="50"
                value={annualSpecialPayments}
                onChange={(event) => setAnnualSpecialPayments(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Beschäftigungsjahre" htmlFor="abfindung-jahre">
              <input
                id="abfindung-jahre"
                type="number"
                inputMode="numeric"
                min="0"
                max="60"
                step="1"
                value={years}
                onChange={(event) => setYears(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Zusätzliche Monate" htmlFor="abfindung-monate">
              <input
                id="abfindung-monate"
                type="number"
                inputMode="numeric"
                min="0"
                max="11"
                step="1"
                value={months}
                onChange={(event) => setMonths(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          <RadioCards
            name="abfindung-rundung"
            group="arbeit"
            legend="Wie soll die Beschäftigungsdauer zählen?"
            value={rounding}
            onChange={setRounding}
            options={[
              {
                value: "kschg",
                label: "Wie § 1a KSchG",
                hint: "Mehr als 6 Monate zählen als volles Jahr.",
              },
              {
                value: "exact",
                label: "Monatsgenau",
                hint: "Jeder Monat zählt als 1/12 Jahr.",
              },
            ]}
          />

          <div>
            <p className="mb-2 text-sm font-semibold text-ink-800">Faktor je Beschäftigungsjahr</p>
            <div className="flex flex-wrap gap-2">
              {["0.25", "0.5", "1"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setFactor(preset)}
                  aria-pressed={factor === preset}
                  className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                    factor === preset
                      ? "border-accent-700 bg-accent-700 text-white"
                      : "border-ink-300 bg-white text-ink-800 hover:border-accent-600"
                  }`}
                >
                  {preset.replace(".", ",")}
                  {preset === "0.5" ? " (Faustformel)" : ""}
                </button>
              ))}
            </div>
            <div className="mt-4 max-w-xs">
              <Field label="Eigener Faktor" htmlFor="abfindung-faktor">
                <input
                  id="abfindung-faktor"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.05"
                  value={factor}
                  onChange={(event) => setFactor(event.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </div>
          <LocalNote />
        </div>
      </ToolCard>

      <ResultPanel
        group="arbeit"
        label="Abfindung brutto nach Ihrer Eingabe"
        value={formatEUR(result.selectedGross)}
      >
        <ResultMeta>
          Monatsverdienst inklusive Sonderzahlungen: {formatEUR(result.monthlyRemuneration)} ·
          gezählte Beschäftigungsdauer: {result.countedYears.toLocaleString("de-DE", { maximumFractionDigits: 2 })} Jahre
        </ResultMeta>
        <div className="overflow-x-auto rounded-xl border border-accent-200 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Abfindung brutto bei drei Faktoren</caption>
            <thead className="bg-accent-50">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">Faktor</th>
                <th scope="col" className="px-4 py-2 font-semibold">Abfindung brutto</th>
              </tr>
            </thead>
            <tbody>
              {result.scenarios.map((scenario) => (
                <tr key={scenario.factor} className="border-t border-accent-100">
                  <td className="px-4 py-2">{scenario.factor.toLocaleString("de-DE")}</td>
                  <td className="px-4 py-2 font-semibold">{formatEUR(scenario.gross)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout tone="warning" title="Brutto ist nicht netto">
          Der Rechner weist bewusst keinen Nettobetrag aus. Die Steuer hängt unter anderem von
          Steuerklasse, weiteren Einkünften, Kirchensteuer und der Fünftelregelung ab.
        </Callout>
        <NextStepLink href="/aufhebungsvertrag-muster">
          Aufhebungsvertrag und Arbeitslosengeld prüfen
        </NextStepLink>
      </ResultPanel>
    </div>
  );
}
