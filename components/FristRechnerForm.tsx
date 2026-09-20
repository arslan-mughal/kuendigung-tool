"use client";

import { useMemo, useState } from "react";
import {
  berechneKuendigungsfrist,
  formatDateDE,
  type KuendigungsfristResult,
  type Kuendigungsart,
  type Vertragsart,
} from "@/lib/kuendigungsfrist";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export interface FristRechnerValues {
  beschaeftigungsbeginn: string;
  vertragsart: Vertragsart;
  kuendigungsart: Kuendigungsart;
  inProbezeit: boolean;
  tarifvertrag: boolean;
  kuendigungsDatum: string;
  kenntnisDatum: string;
}

interface Props {
  /** Wird aufgerufen, wenn sich ein gültiges Ergebnis ergibt — z.B. um das Datum in den Brief-Generator zu übernehmen. */
  onResult?: (result: KuendigungsfristResult, values: FristRechnerValues) => void;
  /** Wenn true, wird kein "Weiter zum Kündigungsschreiben"-Link angezeigt (z.B. wenn schon eingebettet). */
  hideCallToAction?: boolean;
}

const vertragsartLabels: Record<Vertragsart, string> = {
  unbefristet: "Unbefristet",
  befristet: "Befristet",
  ausbildung: "Ausbildungsverhältnis",
};

export default function FristRechnerForm({ onResult, hideCallToAction }: Props) {
  const [values, setValues] = useState<FristRechnerValues>({
    beschaeftigungsbeginn: "",
    vertragsart: "unbefristet",
    kuendigungsart: "ordentlich",
    inProbezeit: false,
    tarifvertrag: false,
    kuendigungsDatum: todayISO(),
    kenntnisDatum: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const istFristlos = values.kuendigungsart === "fristlos";

  const result = useMemo(() => {
    if (!submitted) return null;
    if (!istFristlos && !values.beschaeftigungsbeginn) return null;
    const r = berechneKuendigungsfrist({
      beschaeftigungsbeginn: values.beschaeftigungsbeginn
        ? new Date(values.beschaeftigungsbeginn)
        : new Date(),
      vertragsart: values.vertragsart,
      kuendigungsart: values.kuendigungsart,
      inProbezeit: values.inProbezeit,
      tarifvertrag: values.tarifvertrag,
      kuendigungsDatum: new Date(values.kuendigungsDatum),
      kenntnisDatum: values.kenntnisDatum ? new Date(values.kenntnisDatum) : undefined,
    });
    onResult?.(r, values);
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, values]);

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-4 bg-white rounded-xl border border-slate-200 p-6"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Art der Kündigung
          </label>
          <div className="flex flex-wrap gap-4">
            {(["ordentlich", "fristlos"] as const).map((art) => (
              <label key={art} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="kuendigungsart"
                  checked={values.kuendigungsart === art}
                  onChange={() => setValues((v) => ({ ...v, kuendigungsart: art }))}
                />
                {art === "ordentlich" ? "Ordentlich (regulär)" : "Fristlos (aus wichtigem Grund)"}
              </label>
            ))}
          </div>
        </div>

        {!istFristlos && (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Beschäftigt seit
              </label>
              <input
                type="date"
                required
                value={values.beschaeftigungsbeginn}
                onChange={(e) =>
                  setValues((v) => ({ ...v, beschaeftigungsbeginn: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Vertragsart
              </label>
              <div className="flex flex-wrap gap-4">
                {(Object.keys(vertragsartLabels) as Vertragsart[]).map((art) => (
                  <label key={art} className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="radio"
                      name="vertragsart"
                      checked={values.vertragsart === art}
                      onChange={() => setValues((v) => ({ ...v, vertragsart: art }))}
                    />
                    {vertragsartLabels[art]}
                  </label>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={values.inProbezeit}
                onChange={(e) =>
                  setValues((v) => ({ ...v, inProbezeit: e.target.checked }))
                }
              />
              {values.vertragsart === "ausbildung"
                ? "Ich befinde mich noch in der Probezeit der Ausbildung"
                : "Ich befinde mich noch in der vereinbarten Probezeit"}
            </label>

            {values.vertragsart !== "ausbildung" && (
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={values.tarifvertrag}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, tarifvertrag: e.target.checked }))
                  }
                />
                Für mein Arbeitsverhältnis gilt ein Tarifvertrag
              </label>
            )}
          </>
        )}

        {istFristlos && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Wann haben Sie vom wichtigen Grund erfahren? (optional)
            </label>
            <input
              type="date"
              value={values.kenntnisDatum}
              onChange={(e) =>
                setValues((v) => ({ ...v, kenntnisDatum: e.target.value }))
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
            />
            <p className="mt-1 text-xs text-slate-500">
              Wichtig für die 2-Wochen-Frist nach § 626 Abs. 2 BGB. Leer lassen,
              wenn nicht relevant.
            </p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {istFristlos ? "Datum der Kündigung" : "Geplantes Kündigungsdatum (Zugang beim Arbeitgeber)"}
          </label>
          <input
            type="date"
            required
            value={values.kuendigungsDatum}
            onChange={(e) =>
              setValues((v) => ({ ...v, kuendigungsDatum: e.target.value }))
            }
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
          {!istFristlos && (
            <p className="mt-1 text-xs text-slate-500">
              Gemeint ist das Datum, an dem der Arbeitgeber die Kündigung erhält
              — nicht das Datum, an dem Sie sie schreiben oder abschicken.
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          Kündigungsfrist berechnen
        </button>
      </form>

      {result && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-6 space-y-3">
          {result.berechenbar ? (
            <>
              <p className="text-sm text-slate-600">
                {istFristlos ? "Wirksam ab" : "Frühestmöglicher Termin"}
              </p>
              <p className="text-3xl font-semibold text-blue-900">
                {formatDateDE(result.fruehesterTermin!)}
              </p>
            </>
          ) : (
            <p className="text-lg font-semibold text-amber-900">
              Automatische Berechnung nicht möglich
            </p>
          )}
          <p className="text-sm text-slate-700">{result.fristText}</p>
          <p className="text-xs text-slate-500">
            Rechtsgrundlage: {result.rechtsgrundlage}
          </p>
          {result.hinweis && (
            <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
              {result.hinweis}
            </p>
          )}
          {result.berechenbar && !hideCallToAction && (
            <a
              href={`/kuendigungsschreiben-generator?beschaeftigungsbeginn=${values.beschaeftigungsbeginn}&kuendigungstermin=${result.fruehesterTermin!.toISOString().slice(0, 10)}&kuendigungsart=${values.kuendigungsart}`}
              className="inline-block mt-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Weiter zum Kündigungsschreiben →
            </a>
          )}
        </div>
      )}
    </div>
  );
}
