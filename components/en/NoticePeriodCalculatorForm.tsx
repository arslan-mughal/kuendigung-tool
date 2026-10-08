"use client";

import { useMemo, useState } from "react";
import {
  berechneKuendigungsfrist,
  type Kuendigungsart,
  type Vertragsart,
} from "@/lib/kuendigungsfrist";
import { enFristrechnerText, formatDateEN } from "@/lib/i18n/en-kuendigungsfrist";
import { formatDateISO, parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";

export interface NoticeFormValues {
  employmentStart: string;
  contractType: Vertragsart;
  terminationType: Kuendigungsart;
  inProbation: boolean;
  collectiveAgreement: boolean;
  terminationDate: string;
  knowledgeDate: string;
}

const contractTypeLabels: Record<Vertragsart, string> = {
  unbefristet: "Permanent (unbefristet)",
  befristet: "Fixed-term (befristet)",
  ausbildung: "Apprenticeship (Ausbildung)",
};

export default function NoticePeriodCalculatorForm() {
  const [values, setValues] = useState<NoticeFormValues>({
    employmentStart: "",
    contractType: "unbefristet",
    terminationType: "ordentlich",
    inProbation: false,
    collectiveAgreement: false,
    terminationDate: todayISO(),
    knowledgeDate: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const isImmediate = values.terminationType === "fristlos";

  const result = useMemo(() => {
    if (!submitted) return null;
    if (!isImmediate && !values.employmentStart) return null;
    const terminationDate = parseISODate(values.terminationDate);
    if (!terminationDate) return null;
    return berechneKuendigungsfrist({
      beschaeftigungsbeginn: parseISODate(values.employmentStart) ?? new Date(),
      vertragsart: values.contractType,
      kuendigungsart: values.terminationType,
      inProbezeit: values.inProbation,
      tarifvertrag: values.collectiveAgreement,
      kuendigungsDatum: terminationDate,
      kenntnisDatum: parseISODate(values.knowledgeDate) ?? undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, values]);

  const enText = result ? enFristrechnerText[result.reasonCode] : null;

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-4 bg-white rounded-xl border border-ink-200 p-6"
      >
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1">
            Type of termination
          </label>
          <div className="flex flex-wrap gap-4">
            {(["ordentlich", "fristlos"] as const).map((art) => (
              <label key={art} className="flex items-center gap-2 text-sm text-ink-700">
                <input
                  type="radio"
                  name="terminationType"
                  checked={values.terminationType === art}
                  onChange={() => setValues((v) => ({ ...v, terminationType: art }))}
                />
                {art === "ordentlich" ? "Ordinary (regular notice)" : "Immediate (for cause)"}
              </label>
            ))}
          </div>
        </div>

        {!isImmediate && (
          <>
            <div>
              <label htmlFor="en-start" className="block text-sm font-medium text-ink-700 mb-1">
                Employed since (DD.MM.YYYY)
              </label>
              <DateInputDE
                id="en-start"
                locale="en"
                required
                value={values.employmentStart}
                onChange={(iso) => setValues((v) => ({ ...v, employmentStart: iso }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">
                Contract type
              </label>
              <div className="flex flex-wrap gap-4">
                {(Object.keys(contractTypeLabels) as Vertragsart[]).map((type) => (
                  <label key={type} className="flex items-center gap-2 text-sm text-ink-700">
                    <input
                      type="radio"
                      name="contractType"
                      checked={values.contractType === type}
                      onChange={() => setValues((v) => ({ ...v, contractType: type }))}
                    />
                    {contractTypeLabels[type]}
                  </label>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input
                type="checkbox"
                checked={values.inProbation}
                onChange={(e) => setValues((v) => ({ ...v, inProbation: e.target.checked }))}
              />
              {values.contractType === "ausbildung"
                ? "Still within the apprenticeship's probationary period"
                : "Still within the agreed probationary period"}
            </label>

            {values.contractType !== "ausbildung" && (
              <label className="flex items-center gap-2 text-sm text-ink-700">
                <input
                  type="checkbox"
                  checked={values.collectiveAgreement}
                  onChange={(e) => setValues((v) => ({ ...v, collectiveAgreement: e.target.checked }))}
                />
                My employment is covered by a collective bargaining agreement (Tarifvertrag)
              </label>
            )}
          </>
        )}

        {isImmediate && (
          <div>
            <label htmlFor="en-knowledge" className="block text-sm font-medium text-ink-700 mb-1">
              When did you learn of the important reason? (optional, DD.MM.YYYY)
            </label>
            <DateInputDE
              id="en-knowledge"
              locale="en"
              value={values.knowledgeDate}
              onChange={(iso) => setValues((v) => ({ ...v, knowledgeDate: iso }))}
            />
            <p className="mt-1 text-xs text-ink-500">
              Matters for the 2-week deadline under § 626(2) BGB. Leave blank if not relevant.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="en-termination" className="block text-sm font-medium text-ink-700 mb-1">
            {isImmediate ? "Date of termination" : "Planned termination date (received by employer)"} (DD.MM.YYYY)
          </label>
          <DateInputDE
            id="en-termination"
            locale="en"
            required
            value={values.terminationDate}
            onChange={(iso) => setValues((v) => ({ ...v, terminationDate: iso }))}
          />
          {!isImmediate && (
            <p className="mt-1 text-xs text-ink-500">
              This is the date your employer receives the termination — not
              the date you write or send it.
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-accent-600 px-4 py-2.5 font-medium text-white hover:bg-accent-700"
        >
          Calculate notice period
        </button>
      </form>

      {result && enText && (
        <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 space-y-3">
          {result.berechenbar ? (
            <>
              <p className="text-sm text-ink-600">Earliest possible date</p>
              <p className="text-3xl font-semibold text-accent-900">
                {formatDateEN(result.fruehesterTermin!)}
              </p>
            </>
          ) : (
            <p className="text-lg font-semibold text-amber-900">
              Can&apos;t be calculated automatically
            </p>
          )}
          <p className="text-sm text-ink-700">{enText.text}</p>
          <p className="text-xs text-ink-500">Legal basis: {enText.legalBasis}</p>
          {enText.note && (
            <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
              {enText.note}
            </p>
          )}
          {result.berechenbar && (
            <a
              href={`/en/resignation-letter-generator?terminationDate=${formatDateISO(result.fruehesterTermin!)}&terminationType=${values.terminationType}`}
              className="inline-block mt-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800"
            >
              Continue to letter generator
            </a>
          )}
        </div>
      )}
    </div>
  );
}
