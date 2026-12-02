import { formatDateISO, parseISODate } from "@/lib/date-de";

/**
 * Pure calculation helpers for the 2026 keyword-cluster tools.
 *
 * These functions intentionally model only the transparent arithmetic stated
 * on the pages. They do not decide legal entitlement, tax, social-security
 * treatment, or whether a contractual clause is valid.
 */

const clampNonNegative = (value: number) =>
  Number.isFinite(value) ? Math.max(0, value) : 0;

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

/** Adds calendar months and clamps month-end dates (31 Jan + 1 month -> 28/29 Feb). */
export function addMonthsClamped(date: Date, months: number): Date {
  const wholeMonths = Math.trunc(months);
  const target = new Date(date.getFullYear(), date.getMonth() + wholeMonths, 1);
  const day = Math.min(
    date.getDate(),
    daysInMonth(target.getFullYear(), target.getMonth()),
  );
  return new Date(target.getFullYear(), target.getMonth(), day);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  result.setDate(result.getDate() + Math.trunc(days));
  return result;
}

/**
 * Calendar duration from start (inclusive) to endExclusive, expressed in
 * months. Whole calendar months count exactly; a remainder is weighted by
 * the length of the month in which it falls.
 */
export function durationInMonths(start: Date, endExclusive: Date): number {
  if (endExclusive <= start) return 0;
  let whole = 0;
  while (addMonthsClamped(start, whole + 1) <= endExclusive) whole += 1;
  const cursor = addMonthsClamped(start, whole);
  const remainderDays = Math.round(
    (endExclusive.getTime() - cursor.getTime()) / 86_400_000,
  );
  if (remainderDays === 0) return whole;
  const monthLength = daysInMonth(cursor.getFullYear(), cursor.getMonth());
  return whole + remainderDays / monthLength;
}

function formatGermanDate(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/* ------------------------------ Abfindung ------------------------------ */

export interface SeveranceInput {
  /** Regular gross monthly remuneration in EUR. */
  monthlyGross: number;
  /** Regular annual special payments in EUR; converted to 1/12 per month. */
  annualSpecialPayments?: number;
  years: number;
  months: number;
  factor: number;
  /** "kschg" rounds a remainder of more than six months up to a full year. */
  rounding: "kschg" | "exact";
}

export interface SeveranceResult {
  monthlyRemuneration: number;
  exactYears: number;
  countedYears: number;
  selectedGross: number;
  scenarios: Array<{ factor: number; gross: number }>;
}

export function calculateSeverance(input: SeveranceInput): SeveranceResult {
  const monthlyRemuneration =
    clampNonNegative(input.monthlyGross) +
    clampNonNegative(input.annualSpecialPayments ?? 0) / 12;
  const years = Math.trunc(clampNonNegative(input.years));
  const months = Math.min(11, Math.trunc(clampNonNegative(input.months)));
  const exactYears = years + months / 12;
  const countedYears =
    input.rounding === "kschg" ? years + (months > 6 ? 1 : 0) : exactYears;
  const factor = clampNonNegative(input.factor);
  const grossFor = (f: number) => monthlyRemuneration * countedYears * f;

  return {
    monthlyRemuneration,
    exactYears,
    countedYears,
    selectedGross: grossFor(factor),
    scenarios: [0.25, 0.5, 1].map((scenarioFactor) => ({
      factor: scenarioFactor,
      gross: grossFor(scenarioFactor),
    })),
  };
}

/* ------------------------------ Elternzeit ----------------------------- */

export interface ParentalLeaveInput {
  birthDate: string;
  startDate: string;
  durationMonths: number;
  extraDays?: number;
  alreadyUsedMonths?: number;
  alreadyUsedAfterThirdBirthdayMonths?: number;
}

export interface ParentalLeaveResult {
  valid: boolean;
  startDate: string;
  endDate: string;
  thirdBirthday: string;
  latestPossibleEndDate: string;
  applicationDeadline: string;
  applicationWeeks: 7 | 13;
  /** Present only when one block starts before and continues after age three. */
  afterThirdBirthdayApplicationDeadline: string | null;
  plannedMonths: number;
  monthsAfterThirdBirthday: number;
  remainingMonths: number;
  remainingAfterThirdBirthdayMonths: number;
  warnings: string[];
}

export function calculateParentalLeave(
  input: ParentalLeaveInput,
): ParentalLeaveResult | null {
  const birth = parseISODate(input.birthDate);
  const start = parseISODate(input.startDate);
  if (!birth || !start) return null;

  const durationMonths = Math.trunc(clampNonNegative(input.durationMonths));
  const extraDays = Math.trunc(clampNonNegative(input.extraDays ?? 0));
  const endExclusive = addDays(addMonthsClamped(start, durationMonths), extraDays);
  const end = addDays(endExclusive, -1);
  const thirdBirthday = addMonthsClamped(birth, 36);
  const eighthBirthday = addMonthsClamped(birth, 96);
  const latestPossibleEnd = addDays(eighthBirthday, -1);
  const plannedMonths = durationInMonths(start, endExclusive);
  const afterThirdStart = start > thirdBirthday ? start : thirdBirthday;
  const monthsAfterThirdBirthday =
    endExclusive > thirdBirthday
      ? durationInMonths(afterThirdStart, endExclusive)
      : 0;
  const alreadyUsed = clampNonNegative(input.alreadyUsedMonths ?? 0);
  const alreadyUsedAfter = clampNonNegative(
    input.alreadyUsedAfterThirdBirthdayMonths ?? 0,
  );
  const applicationWeeks: 7 | 13 = start >= thirdBirthday ? 13 : 7;
  const warnings: string[] = [];

  if (start < birth) {
    warnings.push("Der Beginn liegt vor der Geburt; Elternzeit kann grundsätzlich frühestens mit der Geburt beginnen.");
  }
  if (birth.getMonth() === 1 && birth.getDate() === 29) {
    warnings.push("Geburtstag am 29. Februar: Bitte lassen Sie die berechneten Altersgrenzen vom Arbeitgeber bestätigen.");
  }
  if (durationMonths === 0 && extraDays === 0) {
    warnings.push("Bitte geben Sie eine Dauer von mindestens einem Tag ein.");
  }
  if (end > latestPossibleEnd) {
    warnings.push("Das berechnete Ende liegt nach dem Tag vor dem 8. Geburtstag und ist so nicht möglich.");
  }
  if (alreadyUsed + plannedMonths > 36.000001) {
    warnings.push("Bereits genommene und geplante Elternzeit überschreiten zusammen 36 Monate.");
  }
  if (alreadyUsedAfter + monthsAfterThirdBirthday > 24.000001) {
    warnings.push("Der Anteil nach dem 3. Geburtstag überschreitet zusammen mit früheren Zeiten 24 Monate.");
  }
  if (alreadyUsedAfter > alreadyUsed) {
    warnings.push("Die bereits nach dem 3. Geburtstag genommene Zeit kann nicht größer sein als die gesamte bereits genommene Elternzeit.");
  }

  return {
    valid: warnings.length === 0,
    startDate: formatGermanDate(start),
    endDate: formatGermanDate(end),
    thirdBirthday: formatGermanDate(thirdBirthday),
    latestPossibleEndDate: formatGermanDate(latestPossibleEnd),
    applicationDeadline: formatGermanDate(
      addDays(start, -applicationWeeks * 7),
    ),
    applicationWeeks,
    afterThirdBirthdayApplicationDeadline:
      start < thirdBirthday && endExclusive > thirdBirthday
        ? formatGermanDate(addDays(thirdBirthday, -13 * 7))
        : null,
    plannedMonths,
    monthsAfterThirdBirthday,
    remainingMonths: Math.max(0, 36 - alreadyUsed - plannedMonths),
    remainingAfterThirdBirthdayMonths: Math.max(
      0,
      24 - alreadyUsedAfter - monthsAfterThirdBirthday,
    ),
    warnings,
  };
}

/* --------------------------- Urlaubsabgeltung -------------------------- */

export interface VacationCompensationInput {
  openDays: number;
  /** Relevant gross earnings in the last 13 weeks before employment ended. */
  earningsLast13Weeks: number;
  /** Additional overtime pay included above that must be excluded under § 11 BUrlG. */
  includedOvertimePay?: number;
  regularWorkdaysPerWeek: number;
}

export interface VacationCompensationResult {
  relevantEarnings: number;
  divisorWorkdays: number;
  grossPerDay: number;
  grossTotal: number;
}

export function calculateVacationCompensation(
  input: VacationCompensationInput,
): VacationCompensationResult {
  const relevantEarnings = Math.max(
    0,
    clampNonNegative(input.earningsLast13Weeks) -
      clampNonNegative(input.includedOvertimePay ?? 0),
  );
  const workdays = clampNonNegative(input.regularWorkdaysPerWeek);
  const divisorWorkdays = workdays * 13;
  const grossPerDay = divisorWorkdays > 0 ? relevantEarnings / divisorWorkdays : 0;
  return {
    relevantEarnings,
    divisorWorkdays,
    grossPerDay,
    grossTotal: grossPerDay * clampNonNegative(input.openDays),
  };
}

/* ----------------------------- Resturlaub ------------------------------ */

export interface RemainingVacationInput {
  annualEntitlementDays: number;
  employmentStart: string;
  /** Leaving date, or the reference date for an ongoing employment. */
  employmentEndOrReference: string;
  /**
   * True when employment ends on the date above. False for a reference date
   * during ongoing employment, where § 5 Abs. 1 Buchstabe c BUrlG (leaving in
   * the first half of the year) does not reduce the annual entitlement.
   */
  employmentEndsOnDate?: boolean;
  takenDays?: number;
  grantedByPreviousEmployerDays?: number;
}

export interface RemainingVacationResult {
  valid: boolean;
  calendarYear: number;
  fullMonthsInYear: number;
  waitingPeriodFulfilled: boolean;
  fullAnnualEntitlement: boolean;
  entitlementExactDays: number;
  /** § 5 Abs. 2 BUrlG rounds fractions of at least half a day up. */
  entitlementAfterStatutoryRoundingDays: number;
  remainingExactDays: number;
  remainingAfterStatutoryRoundingDays: number;
  basis: string;
  warnings: string[];
}

export function calculateRemainingVacation(
  input: RemainingVacationInput,
): RemainingVacationResult | null {
  const start = parseISODate(input.employmentStart);
  const end = parseISODate(input.employmentEndOrReference);
  if (!start || !end) return null;

  const annual = clampNonNegative(input.annualEntitlementDays);
  const taken = clampNonNegative(input.takenDays ?? 0);
  const previous = clampNonNegative(input.grantedByPreviousEmployerDays ?? 0);
  const calendarYear = end.getFullYear();
  const yearStart = new Date(calendarYear, 0, 1);
  const nextYearStart = new Date(calendarYear + 1, 0, 1);
  const overlapStart = start > yearStart ? start : yearStart;
  const endExclusive = addDays(end, 1);
  const overlapEndExclusive =
    endExclusive < nextYearStart ? endExclusive : nextYearStart;

  let fullMonthsInYear = 0;
  while (
    addMonthsClamped(overlapStart, fullMonthsInYear + 1) <= overlapEndExclusive
  ) {
    fullMonthsInYear += 1;
  }
  fullMonthsInYear = Math.min(12, fullMonthsInYear);

  const waitingPeriodFulfilled = endExclusive >= addMonthsClamped(start, 6);
  const leavesInSecondHalf = end.getMonth() >= 6;
  const employmentEndsOnDate = input.employmentEndsOnDate ?? true;
  const fullAnnualEntitlement =
    waitingPeriodFulfilled && (!employmentEndsOnDate || leavesInSecondHalf);
  const entitlementExactDays = fullAnnualEntitlement
    ? annual
    : (annual * fullMonthsInYear) / 12;
  const fraction = entitlementExactDays - Math.floor(entitlementExactDays);
  const entitlementAfterStatutoryRoundingDays =
    fraction >= 0.5 ? Math.ceil(entitlementExactDays) : entitlementExactDays;
  const warnings: string[] = [];

  if (end < start) warnings.push("Das End- oder Stichtagsdatum liegt vor dem Beschäftigungsbeginn.");
  if (annual === 0) warnings.push("Bitte geben Sie den Jahresurlaub in Tagen ein.");
  if (taken + previous > entitlementAfterStatutoryRoundingDays) {
    warnings.push("Genommener und beim Vorarbeitgeber gewährter Urlaub übersteigen den berechneten Anspruch; der Rest wird mit 0 Tagen angezeigt.");
  }

  const basis = fullAnnualEntitlement
    ? employmentEndsOnDate
      ? "Volle Jahresurlaubsberechnung, weil die sechsmonatige Wartezeit erfüllt ist und der Austritt in der zweiten Jahreshälfte liegt (§§ 4, 5 BUrlG)."
      : "Volle Jahresurlaubsberechnung, weil die sechsmonatige Wartezeit erfüllt ist und die Beschäftigung am Stichtag fortbesteht (§ 4 BUrlG)."
    : `Teilurlaub: ${fullMonthsInYear} volle Beschäftigungsmonate im Kalenderjahr × 1/12 des Jahresurlaubs (§ 5 BUrlG).`;

  return {
    valid: warnings.length === 0,
    calendarYear,
    fullMonthsInYear,
    waitingPeriodFulfilled,
    fullAnnualEntitlement,
    entitlementExactDays,
    entitlementAfterStatutoryRoundingDays,
    remainingExactDays: Math.max(0, entitlementExactDays - taken - previous),
    remainingAfterStatutoryRoundingDays: Math.max(
      0,
      entitlementAfterStatutoryRoundingDays - taken - previous,
    ),
    basis,
    warnings,
  };
}

export { formatDateISO };
