"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  berechneUeberstundenverguetung,
  formatEUR,
} from "@/lib/stundenlohn";

import Link from "next/link";
import {
  Field,
  LocalNote,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
} from "@/components/tool/form";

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
      <ToolCard
        group="gehalt"
        step={1}
        title="Ihre Angaben"
        description="Das Ergebnis aktualisiert sich bei jeder Eingabe."
      >
        <div className="space-y-5">
          <Field
            label="Ihr Bruttostundenlohn (EUR)"
            htmlFor="ue-lohn"
            hint={
              <>
                Noch nicht bekannt?{" "}
                <Link href="/arbeitsrecht/stundenlohn-rechner" className="font-medium text-accent-800 underline underline-offset-2">
                  Jetzt aus Monatsgehalt berechnen
                </Link>
              </>
            }
          >
            <input
              id="ue-lohn"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={stundenlohn}
              onChange={(e) => setStundenlohn(e.target.value)}
              className={inputClass}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Anzahl Überstunden" htmlFor="ue-stunden">
              <input
                id="ue-stunden"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.5"
                value={anzahlStunden}
                onChange={(e) => setAnzahlStunden(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Überstundenzuschlag (%)" htmlFor="ue-zuschlag" optional>
              <input
                id="ue-zuschlag"
                type="number"
                inputMode="decimal"
                min="0"
                value={zuschlagProzent}
                onChange={(e) => setZuschlagProzent(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
          <p className="-mt-2 text-sm leading-snug text-ink-600">
            0, wenn Ihr Vertrag keinen Zuschlag vorsieht — ein Zuschlag ist in Deutschland nicht gesetzlich
            vorgeschrieben.
          </p>
          <LocalNote />
        </div>
      </ToolCard>

      <ResultPanel group="gehalt" label="Brutto-Vergütung für Ihre Überstunden" value={formatEUR(result.gesamt)}>
        {parseFloat(zuschlagProzent) > 0 && (
          <ResultMeta>
            Grundvergütung {formatEUR(result.grundverguetung)} + Zuschlag {formatEUR(result.zuschlag)}
          </ResultMeta>
        )}
      </ResultPanel>
    </div>
  );
}
