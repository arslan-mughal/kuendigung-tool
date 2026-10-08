/**
 * Kündigungsfrist-Berechnung nach § 580a Abs. 2 BGB — ordentliche Kündigung
 * eines Mietverhältnisses über GESCHÄFTSRÄUME (Gewerbemiete).
 *
 * Rechtliche Grundlage: § 580a Abs. 2 BGB:
 * "Bei einem Mietverhältnis über Geschäftsräume ist die ordentliche
 * Kündigung spätestens am dritten Werktag eines Kalendervierteljahres zum
 * Ablauf des nächsten Kalendervierteljahrs zulässig."
 *
 * Das bedeutet konkret — Kalendervierteljahre: Q1 = Jan–Mär, Q2 = Apr–Jun,
 * Q3 = Jul–Sep, Q4 = Okt–Dez:
 * - Geht die Kündigung spätestens am 3. Werktag des laufenden Quartals Q
 *   zu, wird sie zum Ende des NÄCHSTEN Quartals (Q+1) wirksam. Das ergibt
 *   je nach Zugangstag ein Minimum von gut 6 Monaten Vorlauf.
 * - Geht sie NACH dem 3. Werktag des Quartals zu, verschiebt sich alles um
 *   ein Quartal: wirksam erst zum Ende von Q+2 — macht bis zu knapp 9
 *   Monate Vorlauf.
 * In der Praxis wird deshalb oft von "6 bis 9 Monaten zum Quartalsende"
 * gesprochen.
 *
 * WICHTIGER UNTERSCHIED zu § 573c BGB (Wohnraum):
 * 1. Anders als beim Wohnraum-Mieter (dort einheitlich, nur der Vermieter
 *    hat gestaffelte Fristen nach 5/8 Jahren) gilt § 580a Abs. 2 BGB für
 *    BEIDE Vertragsparteien gleichermaßen — Vermieter wie Mieter kündigen
 *    mit derselben Frist, sofern der Vertrag nichts anderes regelt.
 * 2. § 580a BGB ist dispositives Recht. Gewerbemietverträge sind ganz
 *    überwiegend Individualverträge mit eigener Laufzeit-, Options- und
 *    Kündigungsklausel (oft feste Mietdauer + Verlängerungsoption statt
 *    laufender Kündbarkeit). Diese vertraglichen Regelungen gehen der
 *    gesetzlichen Frist vor. Die gesetzliche Frist greift nur, wenn der
 *    Vertrag zur Kündigung schweigt (z. B. bei einem unbefristeten
 *    Mietverhältnis ohne eigene Kündigungsregelung) oder sich in ein
 *    unbefristetes Verhältnis umwandelt (§ 545 BGB, stillschweigende
 *    Verlängerung). Es gibt zudem — anders als bei Wohnraum — KEINEN
 *    gesetzlichen Kündigungsschutz (keine Sozialklausel, kein
 *    Widerspruchsrecht analog § 574 BGB).
 * 3. Dieser Rechner deckt Geschäftsräume ab (Läden, Büros, Praxen, Lager
 *    u. Ä.). Für gewerblich genutzte UNBEBAUTE Grundstücke gilt die
 *    abweichende Regel aus § 580a Abs. 1 Nr. 3 BGB (3. Werktag eines
 *    MONATS, aber wirksam erst zum Quartalsende) — das bildet dieser
 *    Rechner nicht ab.
 * 4. Außerordentliche (fristlose) Kündigung ist hier ebenfalls nicht
 *    abgebildet — es geht ausschließlich um die ordentliche Kündigung.
 *
 * "Werktag" = Montag bis Samstag, ohne bundesweite gesetzliche Feiertage
 * — dieselbe Definition wie bei § 573c BGB. WICHTIG: Diese Berechnung
 * berücksichtigt nur die neun bundesweit einheitlichen Feiertage (Neujahr,
 * Karfreitag, Ostermontag, Tag der Arbeit, Christi Himmelfahrt,
 * Pfingstmontag, Tag der Deutschen Einheit, 1./2. Weihnachtsfeiertag).
 * Landesspezifische Feiertage (z. B. Reformationstag, Fronleichnam,
 * Allerheiligen) sind NICHT enthalten und können den 3. Werktag in
 * einzelnen Bundesländern um einen Tag verschieben, wenn ein solcher
 * Feiertag genau in die ersten Januar-/April-/Juli-/Oktobertage fällt.
 *
 * Form des MIETVERTRAGS (nicht der Kündigung): Seit dem 1.1.2025 genügt für
 * Gewerbemietverträge mit Laufzeit über einem Jahr die TEXTFORM statt der
 * Schriftform (§ 578 Abs. 1 Satz 2 BGB i. V. m. § 550 BGB, Viertes
 * Bürokratieentlastungsgesetz, BGBl. 2024 I Nr. 323). Die Übergangsfrist
 * für Altverträge ist Ende 2025 ausgelaufen. Fehlt auch die Textform, gilt
 * der Vertrag als auf unbestimmte Zeit geschlossen und ist mit der
 * gesetzlichen Frist kündbar (frühestens zum Ablauf eines Jahres nach
 * Überlassung, § 550 Satz 2 BGB). Die Kündigung selbst ist bei Gewerberaum
 * gesetzlich formfrei (§ 568 BGB gilt nur für Wohnraum) — der Vertrag kann
 * aber Schriftform vorschreiben.
 *
 * SAMSTAG: Der Samstag zählt als Werktag (BGH, 27.4.2005, VIII ZR 206/04, zu
 * § 573c BGB — für § 580a Abs. 2 BGB gleichlautend angewandt), solange er
 * nicht der letzte Tag der Karenzfrist ist. Ob § 193 BGB die Frist bis zum
 * nächsten Werktag verlängert, wenn der 3. Werktag SELBST auf einen Samstag
 * fällt, hat der BGH offengelassen (überwiegende Literaturmeinung: ja). Der
 * Rechner rechnet vorsichtig (Samstag gilt als Stichtag) und weist in diesem
 * Sonderfall per `samstagHinweis` darauf hin.
 */

export interface GewerbeMietkuendigungResult {
  fruehesterTermin: Date;
  dritterWerktagDesQuartals: Date;
  quartalLabel: string;
  fristGewahrt: boolean;
  fristText: string;
  rechtsgrundlage: string;
  hinweis: string;
  /** Nur gesetzt, wenn der 3. Werktag selbst auf einen Samstag fällt (Sonderfall, siehe unten). */
  samstagHinweis: string | null;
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

/** Anfangsmonat (0-indiziert) des Kalendervierteljahres, in dem `month` liegt. */
function quartalsStartMonat(month: number): number {
  return Math.floor(month / 3) * 3;
}

const QUARTAL_LABELS = ["Q1 (Jan–Mär)", "Q2 (Apr–Jun)", "Q3 (Jul–Sep)", "Q4 (Okt–Dez)"];

export function berechneGewerbemietkuendigungsfrist(
  kuendigungsDatum: Date
): GewerbeMietkuendigungResult {
  const heute = new Date(kuendigungsDatum);
  heute.setHours(0, 0, 0, 0);

  const quStartMonat = quartalsStartMonat(heute.getMonth());
  const dritterWerktag = nterWerktagDesMonats(heute.getFullYear(), quStartMonat, 3);

  const fristGewahrt = heute <= dritterWerktag;
  const stichtagIstSamstag = dritterWerktag.getDay() === 6;
  // 1 Quartal (3 Monate) Vorlauf, wenn die Frist gewahrt ist — sonst 2
  // Quartale (6 Monate). Verankert am 1. Tag des LAUFENDEN Quartals, damit
  // das Ergebnis unabhängig vom genauen Tag exakt auf eine Quartalsgrenze
  // fällt.
  const aktuellesQuartalStart = new Date(heute.getFullYear(), quStartMonat, 1);
  const quartaleVoraus = fristGewahrt ? 3 : 6;
  const zielQuartalStart = addMonths(aktuellesQuartalStart, quartaleVoraus);
  const fruehesterTermin = endOfMonth(
    zielQuartalStart.getFullYear(),
    zielQuartalStart.getMonth() + 2
  );

  return {
    fruehesterTermin,
    dritterWerktagDesQuartals: dritterWerktag,
    quartalLabel: QUARTAL_LABELS[quStartMonat / 3],
    fristGewahrt,
    fristText: fristGewahrt
      ? "Da die Kündigung spätestens am 3. Werktag dieses Kalendervierteljahres zugeht, wird sie zum Ende des nächsten Quartals wirksam."
      : "Da der 3. Werktag dieses Kalendervierteljahres bereits verstrichen ist, wird die Kündigung erst ein Quartal später wirksam — zum Ende des übernächsten Quartals.",
    rechtsgrundlage: "§ 580a Abs. 2 BGB",
    samstagHinweis: stichtagIstSamstag
      ? "Der 3. Werktag dieses Quartals fällt auf einen Samstag. Ob die Frist dann nach § 193 BGB bis zum folgenden Werktag verlängert wird, ist höchstrichterlich nicht geklärt — die überwiegende Meinung bejaht das. Rechnen Sie vorsichtig und sorgen Sie, wenn möglich, dafür, dass die Kündigung spätestens am Samstag zugeht."
      : null,
    hinweis:
      "Diese gesetzliche Frist gilt nur, soweit Ihr Gewerbemietvertrag keine eigene Kündigungsregelung enthält oder sich in ein unbefristetes Mietverhältnis umgewandelt hat — bei Gewerberaum ist praktisch immer zuerst der Vertrag maßgeblich, nicht das Gesetz. Prüfen Sie insbesondere Laufzeit, Verlängerungsoptionen und eine eigene Kündigungsfrist-Klausel in Ihrem Vertrag, bevor Sie sich auf diesen Termin verlassen.",
  };
}

export function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** Langes deutsches Datum mit Wochentag, z. B. "Dienstag, 30. Juni 2026". */
export function formatDateLongDE(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
