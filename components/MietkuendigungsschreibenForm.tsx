"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import type { MietkuendigungLetterData } from "@/lib/pdf/MietkuendigungsschreibenDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";

const MietkuendigungsschreibenPdfButton = dynamic(
  () => import("@/components/pdf/MietkuendigungsschreibenPdfButton"),
  {
    ssr: false,
    loading: () => (
      <p className="text-center text-sm text-ink-500 py-3">
        PDF-Modul wird geladen…
      </p>
    ),
  }
);

export default function MietkuendigungsschreibenForm() {
  const searchParams = useSearchParams();
  const terminParam = searchParams.get("kuendigungstermin") ?? "";
  const kuendigungstermin = parseISODate(terminParam) ? terminParam : "";
  const gewerbe = searchParams.get("objektart") === "gewerbe";

  const [form, setForm] = useState({
    absenderName: "",
    absenderStrasse: "",
    absenderPlzOrt: "",
    vermieterName: "",
    vermieterStrasse: "",
    vermieterPlzOrt: "",
    mietobjektAdresse: "",
    ort: "",
    datum: todayISO(),
    kuendigungstermin,
    bestaetigungGewuenscht: true,
    uebergabeterminVorschlag: true,
  });

  const update = (field: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const requiredFilled =
    form.absenderName &&
    form.absenderStrasse &&
    form.absenderPlzOrt &&
    form.vermieterName &&
    form.vermieterStrasse &&
    form.vermieterPlzOrt &&
    form.ort &&
    parseISODate(form.datum);

  const letterData: MietkuendigungLetterData = {
    absenderName: form.absenderName,
    absenderStrasse: form.absenderStrasse,
    absenderPlzOrt: form.absenderPlzOrt,
    vermieterName: form.vermieterName,
    vermieterStrasse: form.vermieterStrasse,
    vermieterPlzOrt: form.vermieterPlzOrt,
    mietobjektAdresse: form.mietobjektAdresse,
    ort: form.ort,
    datum: parseISODate(form.datum) ?? new Date(),
    kuendigungstermin: parseISODate(form.kuendigungstermin),
    bestaetigungGewuenscht: form.bestaetigungGewuenscht,
    uebergabeterminVorschlag: form.uebergabeterminVorschlag,
    gewerbe,
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-10">
      <form className="space-y-4 bg-white rounded-xl border border-ink-200 p-6">
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Ihre Angaben (Absender)
          </legend>
          <input
            placeholder="Vor- und Nachname"
            value={form.absenderName}
            onChange={(e) => update("absenderName", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="Straße und Hausnummer"
            value={form.absenderStrasse}
            onChange={(e) => update("absenderStrasse", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="PLZ und Ort"
            value={form.absenderPlzOrt}
            onChange={(e) => update("absenderPlzOrt", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Ihr Vermieter (Empfänger)
          </legend>
          <input
            placeholder="Name / Firma des Vermieters"
            value={form.vermieterName}
            onChange={(e) => update("vermieterName", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="Straße und Hausnummer"
            value={form.vermieterStrasse}
            onChange={(e) => update("vermieterStrasse", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="PLZ und Ort"
            value={form.vermieterPlzOrt}
            onChange={(e) => update("vermieterPlzOrt", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Mietobjekt &amp; Termin
          </legend>
          <input
            placeholder={gewerbe ? "Adresse der Geschäftsräume (falls abweichend)" : "Adresse der Mietwohnung (falls abweichend)"}
            value={form.mietobjektAdresse}
            onChange={(e) => update("mietobjektAdresse", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              placeholder="Ort (für Datumszeile)"
              value={form.ort}
              onChange={(e) => update("ort", e.target.value)}
              className="rounded-lg border border-ink-300 px-3 py-2"
            />
            <div>
              <DateInputDE
                aria-label="Datum des Schreibens"
                value={form.datum}
                onChange={(iso) => update("datum", iso)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label htmlFor="miet-termin" className="block text-xs text-ink-600 mb-1">
              Kündigungstermin (TT.MM.JJJJ)
            </label>
            <DateInputDE
              id="miet-termin"
              value={form.kuendigungstermin}
              onChange={(iso) => update("kuendigungstermin", iso)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            {!form.kuendigungstermin && (
              <p className="mt-1 text-xs text-ink-500">
                Noch nicht berechnet?{" "}
                <a
                  href={gewerbe ? "/wohnen/gewerbemietvertrag-kuendigen" : "/wohnen/mietkuendigung-rechner"}
                  className="text-accent-600 underline"
                >
                  Jetzt Frist berechnen
                </a>
              </p>
            )}
          </div>
          <label className="flex items-center gap-2 text-sm text-ink-700">
            <input
              type="checkbox"
              checked={form.bestaetigungGewuenscht}
              onChange={(e) => update("bestaetigungGewuenscht", e.target.checked)}
            />
            Schriftliche Empfangsbestätigung erbitten
          </label>
          <label className="flex items-center gap-2 text-sm text-ink-700">
            <input
              type="checkbox"
              checked={form.uebergabeterminVorschlag}
              onChange={(e) => update("uebergabeterminVorschlag", e.target.checked)}
            />
            {gewerbe ? "Rückgabetermin vorschlagen" : "Übergabetermin vorschlagen"}
          </label>
        </fieldset>
      </form>

      <div className="space-y-4 lg:sticky lg:top-6">
        <div className="rounded-xl border border-ink-200 bg-white p-6 text-sm text-ink-600 min-h-[250px]">
          <p className="font-medium text-ink-900 mb-2">Vorschau</p>
          <p>{letterData.absenderName || "Ihr Name"}</p>
          <p className="mb-4">{letterData.absenderStrasse}</p>
          <p>{letterData.vermieterName || "Vermieter"}</p>
          <p className="mb-4">{letterData.vermieterStrasse}</p>
          <p className="italic">
            &bdquo;Hiermit kündige ich das mit Ihnen bestehende
            Mietverhältnis ordentlich und fristgerecht zum{" "}
            {letterData.kuendigungstermin
              ? letterData.kuendigungstermin.toLocaleDateString("de-DE")
              : "[Termin]"}
            .&ldquo;
          </p>
        </div>

        {requiredFilled ? (
          <MietkuendigungsschreibenPdfButton data={letterData} />
        ) : (
          <p className="text-center text-sm text-ink-500">
            Bitte füllen Sie alle Pflichtfelder aus, um das PDF herunterzuladen.
          </p>
        )}

        <p className="text-xs text-ink-500">
          Diese Seite bietet keine Rechtsberatung. Prüfen Sie insbesondere die
          Kündigungsfrist und — bei mehreren Mietern im Vertrag — dass alle
          Mieter das Schreiben unterschreiben, bevor Sie es versenden.
          {gewerbe &&
            " Bei Gewerbemietverträgen gehen Kündigungsfrist und Formvorgaben Ihres Vertrags dem Gesetz vor — prüfen Sie diese vor dem Versand."}
        </p>
      </div>
    </div>
  );
}
