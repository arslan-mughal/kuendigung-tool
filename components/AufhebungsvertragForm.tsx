"use client";

import { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import AufhebungsvertragDocument, {
  type AufhebungsvertragData,
} from "@/lib/pdf/AufhebungsvertragDocument";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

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
    form.beendigungsdatum &&
    form.ort;

  const data: AufhebungsvertragData = {
    arbeitgeberName: form.arbeitgeberName,
    arbeitgeberAdresse: form.arbeitgeberAdresse,
    arbeitnehmerName: form.arbeitnehmerName,
    arbeitnehmerAdresse: form.arbeitnehmerAdresse,
    beendigungsdatum: form.beendigungsdatum ? new Date(form.beendigungsdatum) : null,
    freistellung: form.freistellung,
    abfindungBetrag: form.abfindungBetrag,
    zeugnisGewuenscht: form.zeugnisGewuenscht,
    ort: form.ort,
    datum: new Date(form.datum),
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

      <div className="grid gap-8 md:grid-cols-2">
        <form className="space-y-4 bg-white rounded-xl border border-slate-200 p-6">
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-slate-900 mb-1">
              Arbeitgeber
            </legend>
            <input
              placeholder="Firmenname"
              value={form.arbeitgeberName}
              onChange={(e) => update("arbeitgeberName", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
            <input
              placeholder="Adresse"
              value={form.arbeitgeberAdresse}
              onChange={(e) => update("arbeitgeberAdresse", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-slate-900 mb-1">
              Arbeitnehmer
            </legend>
            <input
              placeholder="Vor- und Nachname"
              value={form.arbeitnehmerName}
              onChange={(e) => update("arbeitnehmerName", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
            <input
              placeholder="Adresse"
              value={form.arbeitnehmerAdresse}
              onChange={(e) => update("arbeitnehmerAdresse", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-slate-900 mb-1">
              Vertragsdetails
            </legend>
            <div>
              <label className="block text-xs text-slate-600 mb-1">
                Beendigungsdatum
              </label>
              <input
                type="date"
                value={form.beendigungsdatum}
                onChange={(e) => update("beendigungsdatum", e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Ort (für Unterschrift)"
                value={form.ort}
                onChange={(e) => update("ort", e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2"
              />
              <input
                type="date"
                value={form.datum}
                onChange={(e) => update("datum", e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">
                Abfindung in EUR (optional)
              </label>
              <input
                placeholder="z. B. 8.000"
                value={form.abfindungBetrag}
                onChange={(e) => update("abfindungBetrag", e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.freistellung}
                onChange={(e) => update("freistellung", e.target.checked)}
              />
              Unwiderrufliche Freistellung bis Beendigungsdatum
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.zeugnisGewuenscht}
                onChange={(e) => update("zeugnisGewuenscht", e.target.checked)}
              />
              Wohlwollendes qualifiziertes Arbeitszeugnis vereinbaren
            </label>
          </fieldset>
        </form>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 min-h-[200px]">
            <p className="font-medium text-slate-900 mb-2">Vorschau</p>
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
            <PDFDownloadLink
              document={<AufhebungsvertragDocument data={data} />}
              fileName="aufhebungsvertrag-entwurf.pdf"
              className="block w-full text-center rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
            >
              {({ loading }) =>
                loading ? "PDF wird erstellt…" : "Entwurf als PDF herunterladen"
              }
            </PDFDownloadLink>
          ) : (
            <p className="text-center text-sm text-slate-500">
              Bitte füllen Sie alle Pflichtfelder aus, um das PDF
              herunterzuladen.
            </p>
          )}

          <p className="text-xs text-slate-500">
            Dieser Entwurf ist eine unverbindliche Verhandlungsgrundlage,
            keine Rechtsberatung und kein fertiger, geprüfter Vertrag. Lassen
            Sie den finalen Text vor Unterschrift prüfen.
          </p>
        </div>
      </div>
    </div>
  );
}
