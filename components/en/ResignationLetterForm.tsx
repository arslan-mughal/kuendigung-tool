"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import type { Kuendigungsart } from "@/lib/kuendigungsfrist";
import type { LetterData } from "@/lib/pdf/KuendigungsschreibenDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";

const KuendigungsschreibenPdfButton = dynamic(
  () => import("@/components/pdf/KuendigungsschreibenPdfButton"),
  {
    ssr: false,
    loading: () => (
      <p className="text-center text-sm text-ink-500 py-3">Loading PDF module…</p>
    ),
  }
);

export default function ResignationLetterForm() {
  const searchParams = useSearchParams();
  const terminationParam = searchParams.get("terminationDate") ?? "";
  const terminationDate = parseISODate(terminationParam) ? terminationParam : "";
  const terminationTypeParam =
    (searchParams.get("terminationType") as Kuendigungsart | null) ?? "ordentlich";

  const [form, setForm] = useState({
    absenderName: "",
    absenderStrasse: "",
    absenderPlzOrt: "",
    empfaengerFirma: "",
    empfaengerStrasse: "",
    empfaengerPlzOrt: "",
    ort: "",
    datum: todayISO(),
    kuendigungstermin: terminationDate,
    kuendigungsart: terminationTypeParam,
    grundFristlos: "",
    bestaetigungGewuenscht: true,
    zeugnisGewuenscht: true,
  });

  const update = (
    field: keyof typeof form,
    value: string | boolean | Kuendigungsart
  ) => setForm((f) => ({ ...f, [field]: value }));

  const isImmediate = form.kuendigungsart === "fristlos";

  const requiredFilled =
    form.absenderName &&
    form.absenderStrasse &&
    form.absenderPlzOrt &&
    form.empfaengerFirma &&
    form.empfaengerStrasse &&
    form.empfaengerPlzOrt &&
    form.ort &&
    parseISODate(form.datum);

  const letterData: LetterData = {
    absenderName: form.absenderName,
    absenderStrasse: form.absenderStrasse,
    absenderPlzOrt: form.absenderPlzOrt,
    empfaengerFirma: form.empfaengerFirma,
    empfaengerStrasse: form.empfaengerStrasse,
    empfaengerPlzOrt: form.empfaengerPlzOrt,
    ort: form.ort,
    datum: parseISODate(form.datum) ?? new Date(),
    kuendigungstermin: parseISODate(form.kuendigungstermin),
    freitextTermin: "",
    kuendigungsart: form.kuendigungsart,
    grundFristlos: form.grundFristlos,
    bestaetigungGewuenscht: form.bestaetigungGewuenscht,
    zeugnisGewuenscht: form.zeugnisGewuenscht,
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-accent-200 bg-accent-50 p-4 text-sm text-ink-700">
        <strong className="text-ink-900">The generated letter will be in German.</strong>{" "}
        That&apos;s intentional — it needs to go to your German employer, and
        § 623 BGB requires the termination itself to be in writing with a
        handwritten signature. This form is in English just to help you
        fill it in correctly.
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-10">
        <form className="space-y-4 bg-white rounded-xl border border-ink-200 p-6">
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-ink-900 mb-1">
              Your details (sender)
            </legend>
            <input
              placeholder="Full name"
              value={form.absenderName}
              onChange={(e) => update("absenderName", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <input
              placeholder="Street and house number"
              value={form.absenderStrasse}
              onChange={(e) => update("absenderStrasse", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <input
              placeholder="Postal code and city"
              value={form.absenderPlzOrt}
              onChange={(e) => update("absenderPlzOrt", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-ink-900 mb-1">
              Your employer (recipient)
            </legend>
            <input
              placeholder="Company name"
              value={form.empfaengerFirma}
              onChange={(e) => update("empfaengerFirma", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <input
              placeholder="Street and house number"
              value={form.empfaengerStrasse}
              onChange={(e) => update("empfaengerStrasse", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <input
              placeholder="Postal code and city"
              value={form.empfaengerPlzOrt}
              onChange={(e) => update("empfaengerPlzOrt", e.target.value)}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-ink-900 mb-1">
              Letter details
            </legend>

            <div>
              <label className="block text-xs text-ink-600 mb-1">Type of termination</label>
              <div className="flex gap-4">
                {(["ordentlich", "fristlos"] as const).map((art) => (
                  <label key={art} className="flex items-center gap-2 text-sm text-ink-700">
                    <input
                      type="radio"
                      name="terminationType-letter"
                      checked={form.kuendigungsart === art}
                      onChange={() => update("kuendigungsart", art)}
                    />
                    {art === "ordentlich" ? "Ordinary" : "Immediate"}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                placeholder="City (for the date line)"
                value={form.ort}
                onChange={(e) => update("ort", e.target.value)}
                className="rounded-lg border border-ink-300 px-3 py-2"
              />
              <div>
                <DateInputDE
                  locale="en"
                  aria-label="Letter date (DD.MM.YYYY)"
                  value={form.datum}
                  onChange={(iso) => update("datum", iso)}
                  className="w-full rounded-lg border border-ink-300 px-3 py-2"
                />
              </div>
            </div>

            {isImmediate ? (
              <div>
                <label className="block text-xs text-ink-600 mb-1">
                  Important reason (optional, added in parentheses)
                </label>
                <input
                  placeholder="e.g. repeated non-payment of salary"
                  value={form.grundFristlos}
                  onChange={(e) => update("grundFristlos", e.target.value)}
                  className="w-full rounded-lg border border-ink-300 px-3 py-2"
                />
              </div>
            ) : (
              <div>
                <label htmlFor="en-letter-termin" className="block text-xs text-ink-600 mb-1">
                  Termination date (DD.MM.YYYY)
                </label>
                <DateInputDE
                  id="en-letter-termin"
                  locale="en"
                  value={form.kuendigungstermin}
                  onChange={(iso) => update("kuendigungstermin", iso)}
                  className="w-full rounded-lg border border-ink-300 px-3 py-2"
                />
                {!form.kuendigungstermin && (
                  <p className="mt-1 text-xs text-ink-500">
                    Don&apos;t know it yet?{" "}
                    <a href="/en/notice-period-calculator" className="text-accent-700 underline">
                      Calculate it first
                    </a>
                  </p>
                )}
              </div>
            )}

            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input
                type="checkbox"
                checked={form.bestaetigungGewuenscht}
                onChange={(e) => update("bestaetigungGewuenscht", e.target.checked)}
              />
              Request written confirmation of receipt
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input
                type="checkbox"
                checked={form.zeugnisGewuenscht}
                onChange={(e) => update("zeugnisGewuenscht", e.target.checked)}
              />
              Request a reference letter (Arbeitszeugnis) &amp; unused leave payout
            </label>
          </fieldset>
        </form>

        <div className="space-y-4 lg:sticky lg:top-6">
          <div className="rounded-xl border border-ink-200 bg-white p-6 text-sm text-ink-600 min-h-[250px]">
            <p className="font-medium text-ink-900 mb-2">Preview (German)</p>
            <p>{letterData.absenderName || "Your name"}</p>
            <p className="mb-4">{letterData.absenderStrasse}</p>
            <p>{letterData.empfaengerFirma || "Employer"}</p>
            <p className="mb-4">{letterData.empfaengerStrasse}</p>
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis{" "}
              {isImmediate ? "außerordentlich und fristlos" : "ordentlich und fristgerecht"}
              {!isImmediate && letterData.kuendigungstermin
                ? ` zum ${letterData.kuendigungstermin.toLocaleDateString("de-DE")}`
                : ""}
              .&ldquo;
            </p>
          </div>

          {requiredFilled ? (
            <KuendigungsschreibenPdfButton data={letterData} />
          ) : (
            <p className="text-center text-sm text-ink-500">
              Fill in all required fields to download the PDF.
            </p>
          )}

          <p className="text-xs text-ink-500">
            This site does not provide legal advice. Double-check your
            notice period and get legal advice if anything is unclear.
          </p>
        </div>
      </div>
    </div>
  );
}
