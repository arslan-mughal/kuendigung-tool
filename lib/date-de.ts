/**
 * Gemeinsame Datums-Helfer für deutsche Datumseingabe (TT.MM.JJJJ).
 *
 * Formulare halten ihr Datum weiterhin als ISO-String (JJJJ-MM-TT) im State —
 * angezeigt und eingegeben wird es aber ausschließlich im deutschen Format.
 * Alle Funktionen arbeiten mit LOKALEN Daten. `new Date("JJJJ-MM-TT")` und
 * `toISOString()` rechnen dagegen in UTC und verschieben Datumswerte in
 * Deutschland um einen Tag — deshalb werden sie hier bewusst nicht verwendet.
 */

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Lokales Datum als JJJJ-MM-TT. */
export function formatDateISO(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Heutiges lokales Datum als JJJJ-MM-TT. */
export function todayISO(): string {
  return formatDateISO(new Date());
}

/** JJJJ-MM-TT → lokales Date (Mitternacht) oder null, wenn leer/ungültig. */
export function parseISODate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d
    ? date
    : null;
}

/** TT.MM.JJJJ → lokales Date oder null (z. B. bei 31.02.2026). */
export function parseDateDE(text: string): Date | null {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(text.trim());
  if (!m) return null;
  const year = Number(m[3]);
  if (year < 1900 || year > 2100) return null;
  return parseISODate(`${m[3]}-${m[2]}-${m[1]}`);
}

/** JJJJ-MM-TT → TT.MM.JJJJ ("" bei leerem/ungültigem Wert). */
export function isoToDE(iso: string): string {
  const d = parseISODate(iso);
  return d ? `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}` : "";
}

/** TT.MM.JJJJ → JJJJ-MM-TT ("" bei ungültigem Wert). */
export function deToISO(text: string): string {
  const d = parseDateDE(text);
  return d ? formatDateISO(d) : "";
}

/**
 * Formatiert Tastatureingabe/Einfügen zu TT.MM.JJJJ.
 * - Ziffernfolge ("29092026") → "29.09.2026" (auch beim Tippen Zeichen für Zeichen)
 * - Einfügen mit einstelligen Teilen ("1.9.2026", "1/9/2026") → "01.09.2026"
 */
export function normalizeDateInput(raw: string): string {
  const tokens = raw.split(/[.\-/\s]+/).map((t) => t.replace(/\D/g, ""));
  // Nur wenn ein Tag/Monat einstellig eingegeben wurde ("1.9."), wird mit "0"
  // aufgefüllt. Sonst gilt die reine Ziffern-Maske.
  const needsPadding =
    tokens.length > 1 && tokens.slice(0, -1).some((t) => t.length === 1);
  if (needsPadding) {
    return tokens
      .slice(0, 3)
      .map((t, i) => {
        if (i === 2) return t.slice(0, 4);
        const two = t.slice(0, 2);
        const followed = i < tokens.length - 1;
        return two.length === 1 && followed ? `0${two}` : two;
      })
      .join(".");
  }
  const d = raw.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}.${d.slice(2)}`;
  return `${d.slice(0, 2)}.${d.slice(2, 4)}.${d.slice(4)}`;
}
