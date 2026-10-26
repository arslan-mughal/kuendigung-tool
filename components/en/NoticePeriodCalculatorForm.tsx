"use client";

import { useEffect, useMemo, useState } from "react";
import {
  berechneKuendigungsfrist,
  type Kuendigungsart,
  type Vertragsart,
} from "@/lib/kuendigungsfrist";
import { enFristrechnerText, formatDateEN } from "@/lib/i18n/en-kuendigungsfrist";
import { formatDateISO, parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";
import {
  CheckRow,
  Callout,
  Field,
  LocalNote,
  NextStepLink,
  RadioCards,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
  primaryButtonClass,
} from "@/components/tool/form";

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
    terminationDate: "",
    knowledgeDate: "",
  });
  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setValues((v) => (v.terminationDate ? v : { ...v, terminationDate: todayISO() }));
  }, []);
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
      <ToolCard
        step={1}
        title="Your details"
        description="Only the fields needed for your type of termination."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-5"
        >
          <RadioCards
            name="terminationType"
            legend="Type of termination"
            value={values.terminationType}
            onChange={(art) => setValues((v) => ({ ...v, terminationType: art }))}
            options={[
              { value: "ordentlich", label: "Ordinary (regular notice)", hint: "with the statutory period" },
              { value: "fristlos", label: "Immediate (for cause)", hint: "with immediate effect" },
            ]}
          />

          {!isImmediate && (
            <>
              <Field label="Employed since (DD.MM.YYYY)" htmlFor="en-start">
                <DateInputDE
                  id="en-start"
                  locale="en"
                  required
                  className={inputClass}
                  value={values.employmentStart}
                  onChange={(iso) => setValues((v) => ({ ...v, employmentStart: iso }))}
                />
              </Field>

              <RadioCards
                name="contractType"
                legend="Contract type"
                columns={3}
                value={values.contractType}
                onChange={(type) => setValues((v) => ({ ...v, contractType: type }))}
                options={(Object.keys(contractTypeLabels) as Vertragsart[]).map((type) => ({
                  value: type,
                  label: contractTypeLabels[type],
                }))}
              />

              <div className="space-y-2.5">
                <CheckRow
                  checked={values.inProbation}
                  onChange={(checked) => setValues((v) => ({ ...v, inProbation: checked }))}
                >
                  {values.contractType === "ausbildung"
                    ? "Still within the apprenticeship's probationary period"
                    : "Still within the agreed probationary period"}
                </CheckRow>

                {values.contractType !== "ausbildung" && (
                  <CheckRow
                    checked={values.collectiveAgreement}
                    onChange={(checked) => setValues((v) => ({ ...v, collectiveAgreement: checked }))}
                  >
                    My employment is covered by a collective bargaining agreement (Tarifvertrag)
                  </CheckRow>
                )}
              </div>
            </>
          )}

          {isImmediate && (
            <Field
              label="When did you learn of the important reason? (DD.MM.YYYY)"
              htmlFor="en-knowledge"
              optional
              hint="Matters for the 2-week deadline under § 626(2) BGB. Leave blank if not relevant."
            >
              <DateInputDE
                id="en-knowledge"
                locale="en"
                className={inputClass}
                value={values.knowledgeDate}
                onChange={(iso) => setValues((v) => ({ ...v, knowledgeDate: iso }))}
              />
            </Field>
          )}

          <Field
            label={`${isImmediate ? "Date of termination" : "Planned termination date (received by employer)"} (DD.MM.YYYY)`}
            htmlFor="en-termination"
            hint={
              isImmediate
                ? undefined
                : "This is the date your employer receives the termination — not the date you write or send it."
            }
          >
            <DateInputDE
              id="en-termination"
              locale="en"
              required
              className={inputClass}
              value={values.terminationDate}
              onChange={(iso) => setValues((v) => ({ ...v, terminationDate: iso }))}
            />
          </Field>

          <button type="submit" className={primaryButtonClass("arbeit")}>
            Calculate notice period
          </button>
          <LocalNote>Your input is processed in your browser only and is not stored.</LocalNote>
        </form>
      </ToolCard>

      {result && enText && (
        <ResultPanel
          group="arbeit"
          label={result.berechenbar ? "Earliest possible date" : "Result"}
          value={result.berechenbar ? formatDateEN(result.fruehesterTermin!) : "Can't be calculated automatically"}
        >
          <ResultMeta>{enText.text}</ResultMeta>
          <p className="text-sm text-ink-600">Legal basis: {enText.legalBasis}</p>
          {enText.note && <Callout tone="warning">{enText.note}</Callout>}
          {result.berechenbar && (
            <NextStepLink
              href={`/en/resignation-letter-generator?terminationDate=${formatDateISO(result.fruehesterTermin!)}&terminationType=${values.terminationType}`}
            >
              Continue to letter generator
            </NextStepLink>
          )}
        </ResultPanel>
      )}
    </div>
  );
}
