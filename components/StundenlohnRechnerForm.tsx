"use client";

import { useState } from "react";
import {
  monatsgehaltZuStundenlohn,
  stundenlohnZuMonatsgehalt,
  AKTUELLER_MINDESTLOHN,
  formatEUR,
} from "@/lib/stundenlohn";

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
      <div className="bg-white rounded-xl border border-ink-200 p-6 space-y-4">
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={richtung === "monatToStunde"}
              onChange={() => setRichtung("monatToStunde")}
            />
            Monatsgehalt → Stundenlohn
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={richtung === "stundeToMonat"}
              onChange={() => setRichtung("stundeToMonat")}
            />
            Stundenlohn → Monatsgehalt
          </label>
        </div>

        {richtung === "monatToStunde" ? (
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1">
              Bruttomonatsgehalt (EUR)
            </label>
            <input
              type="number"
              value={monatsgehalt}
              onChange={(e) => setMonatsgehalt(e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-ink-700 mb-1">
              Bruttostundenlohn (EUR)
            </label>
            <input
              type="number"
              step="0.01"
              value={stundenlohn}
              onChange={(e) => setStundenlohn(e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Wochenarbeitsstunden
          </label>
          <input
            type="number"
            value={wochenstunden}
            onChange={(e) => setWochenstunden(e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
        </div>
      </div>

      <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 space-y-2">
        {richtung === "monatToStunde" ? (
          <>
            <p className="text-sm text-ink-600">Ihr Bruttostundenlohn</p>
            <p className="text-3xl font-semibold text-accent-900">
              {formatEUR(ergebnisStundenlohn)}
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-ink-600">Ihr Bruttomonatsgehalt</p>
            <p className="text-3xl font-semibold text-accent-900">
              {formatEUR(ergebnisMonatsgehalt)}
            </p>
          </>
        )}
        {unterMindestlohn && (
          <p className="text-xs text-red-800 bg-red-100 rounded-lg p-3">
            Das liegt unter dem gesetzlichen Mindestlohn von aktuell{" "}
            {formatEUR(AKTUELLER_MINDESTLOHN)} pro Stunde (MiLoG).
          </p>
        )}
        <a
          href="/arbeitsrecht/ueberstunden-rechner"
          className="inline-block mt-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800"
        >
          Weiter zum Überstundenrechner
        </a>
      </div>
    </div>
  );
}
