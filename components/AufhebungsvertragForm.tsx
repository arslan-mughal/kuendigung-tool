"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { AufhebungsvertragData } from "@/lib/pdf/AufhebungsvertragDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";

const AufhebungsvertragPdfButton = dynamic(
  () => import("@/components/pdf/AufhebungsvertragPdfButton"),
  {
    ssr: false,
    loading: () => (
      <p className="text-center text-sm text-ink-500 py-3">
        PDF-Modul wird geladen…
      </p>
    ),
  }
);

export default function AufhebungsvertragForm() {
  const [form, setForm] = useState({
    arbeitgeberName: "",
    arbeitgeberAdresse: "",
    arbeitnehmerName: "",
    arbeitnehmerAdresse: "",
    beendigungsdatum: "",
    freistellung: true,
    abfindungBetrag: "",
    zeugnisGewuenscht: true,
    ort: "",
    datum: todayISO(),
  });

  const update = (field: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const requiredFilled =
    form.arbeitgeberName &&
    form.arbeitnehmerName &&
    parseISODate(form.beendigungsdatum) &&
    parseISODate(form.datum) &&
    form.ort;

  const data: AufhebungsvertragData = {
    arbeitgeberName: form.arbeitgeberName,
    arbeitgeberAdresse: form.arbeitgeberAdresse,
    arbeitnehmerName: form.arbeitnehmerName,
    arbeitnehmerAdresse: form.arbeitnehmerAdresse,
    beendigungsdatum: parseISODate(form.beendigungsdatum),
    freistellung: form.freistellung,
    abfindungBetrag: form.abfindungBetrag,
    zeugnisGewuenscht: form.zeugnisGewuenscht,
    ort: form.ort,
    datum: parseISODate(form.datum) ?? new Date(),
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-2 text-sm text-red-900">
        <p className="font-semibold">Bevor Sie unterschreiben:</p>
        <p>
          <strong>Sperrzeit-Risiko:</strong> Ein Aufhebungsvertrag kann bei
          der Agentur für Arbeit zu einer Sperrzeit beim Arbeitslosengeld von
          bis zu 12 Wochen führen (§ 159 SGB III), wenn kein wichtiger Grund
          für die einvernehmliche Beendigung vorliegt.
        </p>
        <p>
          <strong>Kein automatisches Widerrufsrecht:</strong> Anders als bei
          Verbraucherverträgen gibt es für einen einmal unterschriebenen
          Aufhebungsvertrag grundsätzlich keine gesetzliche 14-tägige
          Bedenkzeit. Prüfen Sie den Entwurf sorgfältig, bevor Sie
          unterschreiben.
        </p>
        <p>
          Lassen Sie sich vor der Unterschrift von der Agentur für Arbeit zur
          Sperrzeit-Frage und im Zweifel anwaltlich beraten.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-10">
        <form className="space-y-4 bg-white rounded-xl border border-ink-200 p-6">
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-ink-900 mb-1">
              Arbeitgeber
            </legend>
            <input
              placeholder="Firmenname"
              value={form.arbeitgeberName}
              onChange={(e) => update("arbeitgeberName", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <input
              placeholder="Adresse"
              value={form.arbeitgeberAdresse}
              onChange={(e) => update("arbeitgeberAdresse", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-ink-900 mb-1">
              Arbeitnehmer
            </legend>
            <input
              placeholder="Vor- und Nachname"
              value={form.arbeitnehmerName}
              onChange={(e) => update("arbeitnehmerName", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <input
              placeholder="Adresse"
              value={form.arbeitnehmerAdresse}
              onChange={(e) => update("arbeitnehmerAdresse", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-ink-900 mb-1">
              Vertragsdetails
            </legend>
            <div>
              <label htmlFor="aufhebung-ende" className="block text-xs text-ink-600 mb-1">
                Beendigungsdatum (TT.MM.JJJJ)
              </label>
              <DateInputDE
                id="aufhebung-ende"
                value={form.beendigungsdatum}
                onChange={(iso) => update("beendigungsdatum", iso)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                placeholder="Ort (für Unterschrift)"
                value={form.ort}
                onChange={(e) => update("ort", e.target.value)}
                className="rounded-lg border border-ink-300 px-3 py-2"
              />
              <div>
                <DateInputDE
                  aria-label="Datum der Unterschrift"
                  value={form.datum}
                  onChange={(iso) => update("datum", iso)}
                  className="w-full rounded-lg border border-ink-300 px-3 py-2"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-ink-600 mb-1">
                Abfindung in EUR (optional)
              </label>
              <input
                placeholder="z. B. 8.000"
                value={form.abfindungBetrag}
                onChange={(e) => update("abfindungBetrag", e.target.value)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input
                type="checkbox"
                checked={form.freistellung}
                onChange={(e) => update("freistellung", e.target.checked)}
              />
              Unwiderrufliche Freistellung bis Beendigungsdatum
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input
                type="checkbox"
                checked={form.zeugnisGewuenscht}
                onChange={(e) => update("zeugnisGewuenscht", e.target.checked)}
              />
              Wohlwollendes qualifiziertes Arbeitszeugnis vereinbaren
            </label>
          </fieldset>
        </form>

        <div className="space-y-4 lg:sticky lg:top-6">
          <div className="rounded-xl border border-ink-200 bg-white p-6 text-sm text-ink-600 min-h-[200px]">
            <p className="font-medium text-ink-900 mb-2">Vorschau</p>
            <p>Aufhebungsvertrag zwischen</p>
            <p className="font-medium">{data.arbeitgeberName || "[Arbeitgeber]"}</p>
            <p className="mb-2">und</p>
            <p className="font-medium mb-2">
              {data.arbeitnehmerName || "[Arbeitnehmer]"}
            </p>
            <p>
              Beendigung zum:{" "}
              {data.beendigungsdatum
                ? data.beendigungsdatum.toLocaleDateString("de-DE")
                : "[Datum]"}
            </p>
            {data.abfindungBetrag && <p>Abfindung: {data.abfindungBetrag} EUR</p>}
          </div>

          {requiredFilled ? (
            <AufhebungsvertragPdfButton data={data} />
          ) : (
            <p className="text-center text-sm text-ink-500">
              Bitte füllen Sie alle Pflichtfelder aus, um das PDF
              herunterzuladen.
            </p>
          )}

          <p className="text-xs text-ink-500">
            Dieser Entwurf ist eine unverbindliche Verhandlungsgrundlage,
            keine Rechtsberatung und kein fertiger, geprüfter Vertrag. Lassen
            Sie den finalen Text vor Unterschrift prüfen.
          </p>
        </div>
      </div>
    </div>
  );
}
