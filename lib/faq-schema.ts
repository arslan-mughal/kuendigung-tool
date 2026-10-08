/**
 * Validation for schema.org FAQPage JSON-LD.
 *
 * Used twice: when an admin saves (reject bad input with a readable
 * message) and again right before rendering (the column is free-form JSON,
 * so never trust it). The result is always REBUILT from whitelisted fields —
 * unknown keys in the stored JSON are dropped, never forwarded to the page.
 */

export type FaqQuestion = {
  "@type": "Question";
  name: string;
  acceptedAnswer: { "@type": "Answer"; text: string };
};

export type FaqPageSchema = {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: FaqQuestion[];
};

export type FaqValidation =
  | { ok: true; value: FaqPageSchema }
  | { ok: false; error: string };

const MAX_QUESTIONS = 50;
const MAX_QUESTION_LENGTH = 500;
const MAX_ANSWER_LENGTH = 5000;
const MAX_INPUT_LENGTH = 100_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fail(error: string): { ok: false; error: string } {
  return { ok: false, error };
}

export function validateFaqSchema(value: unknown): FaqValidation {
  if (!isRecord(value)) return fail("Das Schema muss ein JSON-Objekt sein.");
  if (value["@type"] !== "FAQPage") {
    return fail('"@type" muss "FAQPage" sein.');
  }

  const entities = value.mainEntity;
  if (!Array.isArray(entities) || entities.length === 0) {
    return fail('"mainEntity" muss ein Array mit mindestens einer Frage sein.');
  }
  if (entities.length > MAX_QUESTIONS) {
    return fail(`Maximal ${MAX_QUESTIONS} Fragen erlaubt.`);
  }

  const mainEntity: FaqQuestion[] = [];
  for (const [index, item] of entities.entries()) {
    const label = `Frage ${index + 1}`;
    if (!isRecord(item) || item["@type"] !== "Question") {
      return fail(`${label}: "@type" muss "Question" sein.`);
    }

    const name = typeof item.name === "string" ? item.name.trim() : "";
    if (!name) return fail(`${label}: "name" fehlt oder ist leer.`);
    if (name.length > MAX_QUESTION_LENGTH) {
      return fail(`${label}: "name" ist länger als ${MAX_QUESTION_LENGTH} Zeichen.`);
    }

    const answer = isRecord(item.acceptedAnswer) ? item.acceptedAnswer : null;
    const text = answer && typeof answer.text === "string" ? answer.text.trim() : "";
    if (!text) return fail(`${label}: "acceptedAnswer.text" fehlt oder ist leer.`);
    if (text.length > MAX_ANSWER_LENGTH) {
      return fail(`${label}: Antwort ist länger als ${MAX_ANSWER_LENGTH} Zeichen.`);
    }

    mainEntity.push({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    });
  }

  return {
    ok: true,
    value: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity },
  };
}

/** Render-time helper: valid FAQPage or null (never throws). */
export function parseFaqSchema(value: unknown): FaqPageSchema | null {
  const result = validateFaqSchema(value);
  return result.ok ? result.value : null;
}

/** Admin-form helper: raw textarea string -> FAQ schema, null (empty), or an error message. */
export function parseFaqInput(
  raw: string,
): { ok: true; value: FaqPageSchema | null } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: true, value: null };
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return fail("Das JSON ist zu groß (max. 100.000 Zeichen).");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Syntaxfehler";
    return fail(`Ungültiges JSON: ${detail}`);
  }

  const result = validateFaqSchema(parsed);
  return result.ok ? { ok: true, value: result.value } : result;
}
