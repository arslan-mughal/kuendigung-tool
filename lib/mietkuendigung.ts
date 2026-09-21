/**
 * Mietkündigungsfrist-Berechnung nach § 573c BGB — Kündigung durch den
 * MIETER eines Wohnraum-Mietverhältnisses (ordentliche Kündigung).
 *
 * Rechtliche Grundlage: § 573c Abs. 1 Satz 1 BGB:
 * "Die Kündigung ist spätestens am dritten Werktag eines Kalendermonats zum
 * Ablauf des übernächsten Monats zulässig."
 *
 * Das bedeutet konkret:
 * - Geht die Kündigung spätestens am 3. Werktag des Monats M beim Vermieter
 *   zu, wird sie zum Ende des Monats M+2 wirksam.
 * - Geht sie NACH dem 3. Werktag zu, verschiebt sich alles um einen Monat:
 *   wirksam zum Ende des Monats M+3.
 *
 * Für den Mieter gilt diese Frist EINHEITLICH — anders als im Arbeitsrecht
 * verlängert sich die Frist nicht mit der Wohndauer (das gilt nur für die
 * Kündigung durch den VERMIETER, § 573c Abs. 1 Satz 2 BGB, hier bewusst
 * nicht abgebildet, siehe README).
 *
 * "Werktag" = Montag bis Samstag, ohne bundesweite gesetzliche Feiertage.
 * WICHTIG: Diese Berechnung berücksichtigt nur die neun bundesweit
 * einheitlichen Feiertage (Neujahr, Karfreitag, Ostermontag, Tag der
 * Arbeit, Christi Himmelfahrt, Pfingstmontag, Tag der Deutschen Einheit,
 * 1./2. Weihnachtsfeiertag). Landesspezifische Feiertage (z. B.
 * Reformationstag, Fronleichnam, Allerheiligen) sind NICHT enthalten und
 * können den 3. Werktag in einzelnen Bundesländern um einen Tag verschieben,
 * wenn ein solcher Feiertag genau in die ersten Tage eines Monats fällt.
 * Bei einem knappen zeitlichen Abstand zum 3. Werktag im jeweiligen
 * Bundesland sollte das im Einzelfall geprüft werden.
 *
 * § 568 Abs. 1 BGB: auch die Mietkündigung bedarf der Schriftform.
 */

export interface MietkuendigungResult {
  fruehesterTermin: Date;
  dritterWerktagDesMonats: Date;
  fristGewahrt: boolean;
  fristText: string;
  rechtsgrundlage: string;
  hinweis: string;
}

function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

function endOfMonth(year: number, month: number): Date {
  return new Date(year, month + 1, 0);
}

/** Gauß'sche Osterformel — liefert den Ostersonntag für ein gegebenes Jahr. */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function isSameDate(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Bundesweit einheitliche gesetzliche Feiertage für ein gegebenes Jahr. */
function bundesweiteFeiertage(year: number): Date[] {
  const ostern = easterSunday(year);
  return [
    new Date(year, 0, 1), // Neujahr
    addDays(ostern, -2), // Karfreitag
    addDays(ostern, 1), // Ostermontag
    new Date(year, 4, 1), // Tag der Arbeit
    addDays(ostern, 39), // Christi Himmelfahrt
    addDays(ostern, 50), // Pfingstmontag
    new Date(year, 9, 3), // Tag der Deutschen Einheit
    new Date(year, 11, 25), // 1. Weihnachtsfeiertag
    new Date(year, 11, 26), // 2. Weihnachtsfeiertag
  ];
}

function isWerktag(date: Date, feiertage: Date[]): boolean {
  if (date.getDay() === 0) return false; // Sonntag
  return !feiertage.some((f) => isSameDate(f, date));
}

/** Der n-te Werktag eines Kalendermonats (1-indiziert). */
function nterWerktagDesMonats(year: number, month: number, n: number): Date {
  const feiertage = [...bundesweiteFeiertage(year), ...bundesweiteFeiertage(year + 1)];
  let count = 0;
  let day = 1;
  while (true) {
    const candidate = new Date(year, month, day);
    if (isWerktag(candidate, feiertage)) {
      count += 1;
      if (count === n) return candidate;
    }
    day += 1;
  }
}

export function berechneMietkuendigungsfrist(
  kuendigungsDatum: Date
): MietkuendigungResult {
  const heute = new Date(kuendigungsDatum);
  heute.setHours(0, 0, 0, 0);

  const dritterWerktag = nterWerktagDesMonats(
    heute.getFullYear(),
    heute.getMonth(),
    3
  );

  const fristGewahrt = heute <= dritterWerktag;
  const monateVoraus = fristGewahrt ? 2 : 3;
  const zielMonat = addMonths(heute, monateVoraus);
  const fruehesterTermin = endOfMonth(zielMonat.getFullYear(), zielMonat.getMonth());

  return {
    fruehesterTermin,
    dritterWerktagDesMonats: dritterWerktag,
    fristGewahrt,
    fristText: fristGewahrt
      ? "Da die Kündigung spätestens am 3. Werktag dieses Monats zugeht, wird sie zum Ende des übernächsten Monats wirksam."
      : "Da der 3. Werktag dieses Monats bereits verstrichen ist, wird die Kündigung erst einen Monat später wirksam — zum Ende des Monats danach.",
    rechtsgrundlage: "§ 573c Abs. 1 BGB",
    hinweis:
      "Diese Frist gilt einheitlich für Mieter, unabhängig von der Wohndauer (anders als beim Vermieter, dessen Frist sich nach 5 und 8 Jahren verlängert). Bei einem Sonderkündigungsrecht — etwa nach einer Mieterhöhung (§ 561 BGB) oder bei einem qualifizierten Zeitmietvertrag — gelten abweichende Regeln, die dieser Rechner nicht abbildet.",
  };
}

export function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
