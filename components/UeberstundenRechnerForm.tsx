"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  berechneUeberstundenverguetung,
  formatEUR,
} from "@/lib/stundenlohn";

export default function UeberstundenRechnerForm() {
  const searchParams = useSearchParams();
  const [stundenlohn, setStundenlohn] = useState(
    searchParams.get("stundenlohn") ?? "17.31"
  );
  const [anzahlStunden, setAnzahlStunden] = useState("5");
  const [zuschlagProzent, setZuschlagProzent] = useState("0");

  const result = berechneUeberstundenverguetung(
    parseFloat(stundenlohn) || 0,
    parseFloat(anzahlStunden) || 0,
    parseFloat(zuschlagProzent) || 0
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-ink-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Ihr Bruttostundenlohn (EUR)
          </label>
          <input
            type="number"
            step="0.01"
            value={stundenlohn}
            onChange={(e) => setStundenlohn(e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <p className="mt-1 text-xs text-ink-500">
            Noch nicht bekannt?{" "}
            <a href="/arbeitsrecht/stundenlohn-rechner" className="text-accent-700 underline">
              Jetzt aus Monatsgehalt berechnen
            </a>
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Anzahl Überstunden
          </label>
          <input
            type="number"
            step="0.5"
            value={anzahlStunden}
            onChange={(e) => setAnzahlStunden(e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Überstundenzuschlag (%, falls vertraglich vereinbart)
          </label>
          <input
            type="number"
            value={zuschlagProzent}
            onChange={(e) => setZuschlagProzent(e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <p className="mt-1 text-xs text-ink-500">
            0, wenn Ihr Vertrag keinen Zuschlag vorsieht — ein Zuschlag ist
            in Deutschland nicht gesetzlich vorgeschrieben.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 space-y-2">
        <p className="text-sm text-ink-600">Vergütung für Ihre Überstunden</p>
        <p className="text-3xl font-semibold text-accent-900">
          {formatEUR(result.gesamt)}
        </p>
        {parseFloat(zuschlagProzent) > 0 && (
          <p className="text-sm text-ink-700">
            Grundvergütung {formatEUR(result.grundverguetung)} + Zuschlag{" "}
            {formatEUR(result.zuschlag)}
          </p>
        )}
      </div>
    </div>
  );
}
