"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import type { Kuendigungsart } from "@/lib/kuendigungsfrist";
import type { LetterData } from "@/lib/pdf/KuendigungsschreibenDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";
import {
  Callout,
  CheckRow,
  DownloadPanel,
  Field,
  FieldGroup,
  LocalNote,
  PaperPreview,
  Placeholder,
  RadioCards,
  inputClass,
} from "@/components/tool/form";
import { ClockIcon, DocumentIcon, MailIcon } from "@/components/icons";

const KuendigungsschreibenPdfButton = dynamic(
  () => import("@/components/pdf/KuendigungsschreibenPdfButton"),
  {
    ssr: false,
    loading: () => <p className="py-3 text-center text-sm text-ink-600">Loading PDF module…</p>,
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
    datum: "",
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

  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setForm((f) => (f.datum ? f : { ...f, datum: todayISO() }));
  }, []);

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

  const requiredChecks = [
    form.absenderName,
    form.absenderStrasse,
    form.absenderPlzOrt,
    form.empfaengerFirma,
    form.empfaengerStrasse,
    form.empfaengerPlzOrt,
    form.ort,
    parseISODate(form.datum),
  ];
  const filledCount = requiredChecks.filter(Boolean).length;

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
      <Callout tone="info" title="The generated letter will be in German.">
        That&apos;s intentional — it needs to go to your German employer, and § 623 BGB requires the termination itself
        to be in writing with a handwritten signature. This form is in English just to help you fill it in correctly.
      </Callout>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <FieldGroup legend="Your details (sender)" description="How you appear in the letterhead." icon={<DocumentIcon size={18} className="text-current" />}>
            <Field label="Full name" htmlFor="rl-name">
              <input id="rl-name" autoComplete="name" value={form.absenderName} onChange={(e) => update("absenderName", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Street and house number" htmlFor="rl-street">
              <input id="rl-street" autoComplete="street-address" value={form.absenderStrasse} onChange={(e) => update("absenderStrasse", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Postal code and city" htmlFor="rl-city">
              <input id="rl-city" autoComplete="postal-code" value={form.absenderPlzOrt} onChange={(e) => update("absenderPlzOrt", e.target.value)} className={inputClass} />
            </Field>
          </FieldGroup>

          <FieldGroup legend="Your employer (recipient)" description="Where the letter goes." icon={<MailIcon size={18} className="text-current" />}>
            <Field label="Company name" htmlFor="rl-company">
              <input id="rl-company" value={form.empfaengerFirma} onChange={(e) => update("empfaengerFirma", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Street and house number" htmlFor="rl-estreet">
              <input id="rl-estreet" value={form.empfaengerStrasse} onChange={(e) => update("empfaengerStrasse", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Postal code and city" htmlFor="rl-ecity">
              <input id="rl-ecity" value={form.empfaengerPlzOrt} onChange={(e) => update("empfaengerPlzOrt", e.target.value)} className={inputClass} />
            </Field>
          </FieldGroup>

          <FieldGroup legend="Letter details" description="Termination date, place and date of the letter." icon={<ClockIcon size={18} className="text-current" />}>
            <RadioCards
              name="terminationType-letter"
              legend="Type of termination"
              value={form.kuendigungsart}
              onChange={(art) => update("kuendigungsart", art)}
              options={[
                { value: "ordentlich", label: "Ordinary", hint: "with notice period" },
                { value: "fristlos", label: "Immediate", hint: "for cause" },
              ]}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City (for the date line)" htmlFor="rl-place">
                <input id="rl-place" value={form.ort} onChange={(e) => update("ort", e.target.value)} className={inputClass} />
              </Field>
              <Field label="Letter date (DD.MM.YYYY)" htmlFor="rl-date">
                <DateInputDE id="rl-date" locale="en" value={form.datum} onChange={(iso) => update("datum", iso)} className={inputClass} />
              </Field>
            </div>

            {isImmediate ? (
              <Field label="Important reason" htmlFor="rl-reason" optional hint="Added in parentheses in the letter.">
                <input id="rl-reason" placeholder="e.g. repeated non-payment of salary" value={form.grundFristlos} onChange={(e) => update("grundFristlos", e.target.value)} className={inputClass} />
              </Field>
            ) : (
              <Field
                label="Termination date (DD.MM.YYYY)"
                htmlFor="en-letter-termin"
                hint={
                  !form.kuendigungstermin ? (
                    <>
                      Don&apos;t know it yet?{" "}
                      <a href="/en/notice-period-calculator" className="font-medium text-accent-800 underline underline-offset-2">
                        Calculate it first
                      </a>
                    </>
                  ) : undefined
                }
              >
                <DateInputDE id="en-letter-termin" locale="en" value={form.kuendigungstermin} onChange={(iso) => update("kuendigungstermin", iso)} className={inputClass} />
              </Field>
            )}

            <div className="space-y-2.5">
              <CheckRow checked={form.bestaetigungGewuenscht} onChange={(c) => update("bestaetigungGewuenscht", c)}>
                Request written confirmation of receipt
              </CheckRow>
              <CheckRow checked={form.zeugnisGewuenscht} onChange={(c) => update("zeugnisGewuenscht", c)}>
                Request a reference letter (Arbeitszeugnis) &amp; unused leave payout
              </CheckRow>
            </div>
          </FieldGroup>
        </form>

        <div className="space-y-5 lg:sticky lg:top-6">
          <PaperPreview title="Preview (German)">
            <p>{letterData.absenderName || <Placeholder>Your name</Placeholder>}</p>
            <p className="mb-4">{letterData.absenderStrasse}</p>
            <p>{letterData.empfaengerFirma || <Placeholder>Employer</Placeholder>}</p>
            <p className="mb-4">{letterData.empfaengerStrasse}</p>
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis{" "}
              {isImmediate ? "außerordentlich und fristlos" : "ordentlich und fristgerecht"}
              {!isImmediate && letterData.kuendigungstermin
                ? ` zum ${letterData.kuendigungstermin.toLocaleDateString("de-DE")}`
                : ""}
              .&ldquo;
            </p>
          </PaperPreview>

          <DownloadPanel
            lang="en"
            ready={Boolean(requiredFilled)}
            filled={filledCount}
            total={requiredChecks.length}
            disclaimer="This site does not provide legal advice. Double-check your notice period and get legal advice if anything is unclear."
          >
            <KuendigungsschreibenPdfButton data={letterData} />
          </DownloadPanel>
          <LocalNote>Your input is processed in your browser only and is not stored.</LocalNote>
        </div>
      </div>
    </div>
  );
}
