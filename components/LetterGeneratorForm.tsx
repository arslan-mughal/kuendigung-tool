"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { PDFDownloadLink } from "@react-pdf/renderer";
import type { Kuendigungsart } from "@/lib/kuendigungsfrist";
import KuendigungsschreibenDocument, {
  type LetterData,
} from "@/lib/pdf/KuendigungsschreibenDocument";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function LetterGeneratorForm() {
  const searchParams = useSearchParams();
  const kuendigungstermin = searchParams.get("kuendigungstermin") ?? "";
  const kuendigungsartParam =
    (searchParams.get("kuendigungsart") as Kuendigungsart | null) ?? "ordentlich";

  const [form, setForm] = useState({
    absenderName: "",
    absenderStrasse: "",
    absenderPlzOrt: "",
    empfaengerFirma: "",
    empfaengerStrasse: "",
    empfaengerPlzOrt: "",
    ort: "",
    datum: todayISO(),
    kuendigungstermin,
    kuendigungsart: kuendigungsartParam,
    grundFristlos: "",
    bestaetigungGewuenscht: true,
    zeugnisGewuenscht: true,
  });

  const update = (
    field: keyof typeof form,
    value: string | boolean | Kuendigungsart
  ) => setForm((f) => ({ ...f, [field]: value }));

  const istFristlos = form.kuendigungsart === "fristlos";

  const requiredFilled =
    form.absenderName &&
    form.absenderStrasse &&
    form.absenderPlzOrt &&
    form.empfaengerFirma &&
    form.empfaengerStrasse &&
    form.empfaengerPlzOrt &&
    form.ort;

  const letterData: LetterData = {
    absenderName: form.absenderName,
    absenderStrasse: form.absenderStrasse,
    absenderPlzOrt: form.absenderPlzOrt,
    empfaengerFirma: form.empfaengerFirma,
    empfaengerStrasse: form.empfaengerStrasse,
    empfaengerPlzOrt: form.empfaengerPlzOrt,
    ort: form.ort,
    datum: new Date(form.datum),
    kuendigungstermin: form.kuendigungstermin ? new Date(form.kuendigungstermin) : null,
    freitextTermin: "",
    kuendigungsart: form.kuendigungsart,
    grundFristlos: form.grundFristlos,
    bestaetigungGewuenscht: form.bestaetigungGewuenscht,
    zeugnisGewuenscht: form.zeugnisGewuenscht,
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form className="space-y-4 bg-white rounded-xl border border-slate-200 p-6">
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-slate-900 mb-1">
            Ihre Angaben (Absender)
          </legend>
          <input
            placeholder="Vor- und Nachname"
            value={form.absenderName}
            onChange={(e) => update("absenderName", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
          <input
            placeholder="Straße und Hausnummer"
            value={form.absenderStrasse}
            onChange={(e) => update("absenderStrasse", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
          <input
            placeholder="PLZ und Ort"
            value={form.absenderPlzOrt}
            onChange={(e) => update("absenderPlzOrt", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-slate-900 mb-1">
            Ihr Arbeitgeber (Empfänger)
          </legend>
          <input
            placeholder="Firmenname"
            value={form.empfaengerFirma}
            onChange={(e) => update("empfaengerFirma", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
          <input
            placeholder="Straße und Hausnummer"
            value={form.empfaengerStrasse}
            onChange={(e) => update("empfaengerStrasse", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
          <input
            placeholder="PLZ und Ort"
            value={form.empfaengerPlzOrt}
            onChange={(e) => update("empfaengerPlzOrt", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-slate-900 mb-1">
            Brief-Details
          </legend>

          <div>
            <label className="block text-xs text-slate-600 mb-1">Art der Kündigung</label>
            <div className="flex gap-4">
              {(["ordentlich", "fristlos"] as const).map((art) => (
                <label key={art} className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="radio"
                    name="kuendigungsart-brief"
                    checked={form.kuendigungsart === art}
                    onChange={() => update("kuendigungsart", art)}
                  />
                  {art === "ordentlich" ? "Ordentlich" : "Fristlos"}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Ort (für Datumszeile)"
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

          {istFristlos ? (
            <div>
              <label className="block text-xs text-slate-600 mb-1">
                Wichtiger Grund (optional, wird in Klammern ergänzt)
              </label>
              <input
                placeholder="z. B. mehrfach ausbleibende Gehaltszahlung"
                value={form.grundFristlos}
                onChange={(e) => update("grundFristlos", e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs text-slate-600 mb-1">
                Kündigungstermin
              </label>
              <input
                type="date"
                value={form.kuendigungstermin}
                onChange={(e) => update("kuendigungstermin", e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
              {!form.kuendigungstermin && (
                <p className="mt-1 text-xs text-slate-500">
                  Noch nicht berechnet?{" "}
                  <a href="/kuendigungsfristrechner" className="text-blue-600 underline">
                    Jetzt Frist berechnen
                  </a>
                </p>
              )}
            </div>
          )}

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.bestaetigungGewuenscht}
              onChange={(e) => update("bestaetigungGewuenscht", e.target.checked)}
            />
            Schriftliche Empfangsbestätigung erbitten
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.zeugnisGewuenscht}
              onChange={(e) => update("zeugnisGewuenscht", e.target.checked)}
            />
            Qualifiziertes Arbeitszeugnis &amp; Resturlaubsabgeltung erbitten
          </label>
        </fieldset>
      </form>

      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 min-h-[300px]">
          <p className="font-medium text-slate-900 mb-2">Vorschau</p>
          <p>{letterData.absenderName || "Ihr Name"}</p>
          <p>{letterData.absenderStrasse || "Ihre Adresse"}</p>
          <p className="mb-4">{letterData.absenderPlzOrt}</p>
          <p>{letterData.empfaengerFirma || "Arbeitgeber"}</p>
          <p className="mb-4">{letterData.empfaengerStrasse}</p>
          <p className="mb-4">
            {letterData.ort || "Ort"}, den{" "}
            {letterData.datum.toLocaleDateString("de-DE")}
          </p>
          {istFristlos ? (
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis außerordentlich
              und fristlos aus wichtigem Grund
              {form.grundFristlos ? ` (${form.grundFristlos})` : ""} mit
              sofortiger Wirkung.&ldquo;
            </p>
          ) : (
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis ordentlich und
              fristgerecht zum{" "}
              {letterData.kuendigungstermin
                ? letterData.kuendigungstermin.toLocaleDateString("de-DE")
                : "[Termin]"}
              .&ldquo;
            </p>
          )}
        </div>

        {istFristlos && (
          <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
            Eine fristlose Kündigung ist rechtlich riskant, wenn der wichtige
            Grund im Streitfall nicht anerkannt wird, und muss innerhalb von 2
            Wochen ab Kenntnis des Grundes erklärt werden (§ 626 Abs. 2 BGB).
            Nutzen Sie bei Unsicherheit den{" "}
            <a href="/kuendigungsfristrechner" className="underline">
              Fristrechner
            </a>{" "}
            und lassen Sie sich anwaltlich beraten.
          </p>
        )}

        {requiredFilled ? (
          <PDFDownloadLink
            document={<KuendigungsschreibenDocument data={letterData} />}
            fileName="kuendigungsschreiben.pdf"
            className="block w-full text-center rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
          >
            {({ loading }) =>
              loading ? "PDF wird erstellt…" : "Kündigungsschreiben als PDF herunterladen"
            }
          </PDFDownloadLink>
        ) : (
          <p className="text-center text-sm text-slate-500">
            Bitte füllen Sie alle Pflichtfelder aus, um das PDF herunterzuladen.
          </p>
        )}

        <p className="text-xs text-slate-500">
          Diese Seite bietet keine Rechtsberatung. Prüfen Sie insbesondere die
          Kündigungsfrist und lassen Sie sich bei Unsicherheiten anwaltlich
          beraten.
        </p>
      </div>
    </div>
  );
}
