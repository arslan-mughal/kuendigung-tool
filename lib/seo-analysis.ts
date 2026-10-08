/**
 * On-page SEO analysis for blog posts. Pure functions (no I/O), so the same
 * code runs live in the editor (browser) and in the dashboard/list (server).
 */
import { slugify } from "@/lib/slugify";
import { siteConfig } from "@/lib/site-config";

export type CheckStatus = "good" | "warn" | "bad";
export type CheckGroup = "keyword" | "content" | "technical";

export interface SeoInput {
  title: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
  focusKeyword: string;
  markdown: string;
  featuredImage: string;
  featuredImageAlt: string;
}

export interface SeoCheck {
  id: string;
  group: CheckGroup;
  status: CheckStatus;
  label: string;
  detail: string;
  weight: number;
}

export interface SeoStats {
  words: number;
  readingMinutes: number;
  keywordCount: number;
  /** Percent of all words that belong to the keyword phrase. */
  keywordDensity: number;
  h2Count: number;
  h3Count: number;
  internalLinks: number;
  externalLinks: number;
  images: number;
  imagesWithoutAlt: number;
  avgSentenceWords: number;
}

export interface SeoReport {
  score: number;
  level: CheckStatus;
  checks: SeoCheck[];
  stats: SeoStats;
}

export const TITLE_RANGE = { min: 30, max: 60 } as const;
export const DESCRIPTION_RANGE = { min: 120, max: 160 } as const;

/* ------------------------------------------------------------------ */
/* Markdown helpers                                                    */
/* ------------------------------------------------------------------ */

function normalize(text: string): string {
  return text.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim();
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripFencedCode(markdown: string): string {
  return markdown.replace(/```[\s\S]*?```/g, " ").replace(/~~~[\s\S]*?~~~/g, " ");
}

interface Heading {
  level: number;
  text: string;
}

function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  for (const line of stripFencedCode(markdown).split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) headings.push({ level: match[1].length, text: match[2] });
  }
  return headings;
}

/** Visible body text (no headings, code, images or markup). */
function bodyText(markdown: string): string {
  return stripFencedCode(markdown)
    .split("\n")
    .filter((line) => !/^#{1,6}\s/.test(line))
    .join("\n")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s*>\s?/gm, "")
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, "")
    .replace(/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/gm, " ")
    .replace(/[*_~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** All visible text including headings (for the word count). */
function fullText(markdown: string): string {
  return bodyText(
    stripFencedCode(markdown).replace(/^#{1,6}\s+/gm, ""),
  );
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

function isInternalUrl(url: string): boolean {
  if (url.startsWith("#")) return false;
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  try {
    return new URL(url).host === new URL(siteConfig.url).host;
  } catch {
    return false;
  }
}

function countKeyword(text: string, keyword: string): number {
  if (!keyword) return 0;
  // Only the start must be a word boundary, so German inflections still
  // count ("Kündigungsfrist" matches "Kündigungsfristen").
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(keyword)}`, "gu");
  return (text.match(pattern) ?? []).length;
}

/* ------------------------------------------------------------------ */
/* Analysis                                                            */
/* ------------------------------------------------------------------ */

export function analyzeSeo(input: SeoInput): SeoReport {
  const keyword = normalize(input.focusKeyword);
  const seoTitle = (input.metaTitle || input.title).trim();
  const description = input.metaDescription.trim();
  const markdown = input.markdown;

  const headings = extractHeadings(markdown);
  const h1Count = headings.filter((h) => h.level === 1).length;
  const h2Count = headings.filter((h) => h.level === 2).length;
  const h3Count = headings.filter((h) => h.level === 3).length;
  const subheadings = headings.filter((h) => h.level >= 2 && h.level <= 4);

  const body = bodyText(markdown);
  const bodyNorm = normalize(body);
  const words = countWords(fullText(markdown));
  const readingMinutes = Math.max(1, Math.round(words / 200));

  const keywordWords = keyword ? keyword.split(" ").length : 0;
  const keywordCount = countKeyword(normalize(fullText(markdown)), keyword);
  const keywordDensity = words > 0 && keywordWords > 0 ? (keywordCount * keywordWords * 100) / words : 0;

  const stripped = stripFencedCode(markdown);
  const linkUrls = [...stripped.matchAll(/(?<!!)\[[^\]]*\]\(\s*([^)\s]+)[^)]*\)/g)].map((m) => m[1]);
  const internalLinks = linkUrls.filter(isInternalUrl).length;
  const externalLinks = linkUrls.filter((url) => /^https?:\/\//i.test(url) && !isInternalUrl(url)).length;

  const mdImages = [...stripped.matchAll(/!\[([^\]]*)\]\(\s*[^)\s]+[^)]*\)/g)].map((m) => m[1].trim());
  const htmlImages = [...stripped.matchAll(/<img\b[^>]*>/gi)].map((m) => {
    const alt = /\balt\s*=\s*"([^"]*)"/i.exec(m[0]);
    return alt ? alt[1].trim() : "";
  });
  const imageAlts = [...mdImages, ...htmlImages];
  const images = imageAlts.length;
  const imagesWithoutAlt = imageAlts.filter((alt) => alt === "").length;

  const sentences = body.split(/(?<=[.!?])\s+/).filter((s) => countWords(s) > 0);
  const avgSentenceWords =
    sentences.length > 0
      ? sentences.reduce((sum, s) => sum + countWords(s), 0) / sentences.length
      : 0;

  const checks: SeoCheck[] = [];
  const add = (
    id: string,
    group: CheckGroup,
    weight: number,
    status: CheckStatus,
    label: string,
    detail: string,
  ) => checks.push({ id, group, weight, status, label, detail });

  /* ---- Keyword ---- */
  if (!keyword) {
    add("keyword-missing", "keyword", 3, "bad", "Fokus-Keyword fehlt",
      "Lege fest, wofür der Beitrag ranken soll. Erst dann werden die Keyword-Prüfungen aktiv.");
  } else {
    const titleNorm = normalize(seoTitle);
    const titlePos = titleNorm.indexOf(keyword);
    if (titlePos === -1) {
      add("kw-title", "keyword", 2, "bad", "Keyword im SEO-Titel",
        "Das Fokus-Keyword kommt im SEO-Titel nicht vor.");
    } else if (titlePos > 20) {
      add("kw-title", "keyword", 2, "warn", "Keyword im SEO-Titel",
        "Vorhanden, steht aber nicht am Anfang. Weiter vorne wirkt es stärker.");
    } else {
      add("kw-title", "keyword", 2, "good", "Keyword im SEO-Titel", "Das Keyword steht am Titelanfang.");
    }

    add("kw-description", "keyword", 1.5,
      normalize(description).includes(keyword) ? "good" : "bad",
      "Keyword in der Meta-Description",
      normalize(description).includes(keyword)
        ? "Das Keyword kommt in der Beschreibung vor."
        : "Nimm das Keyword in die Meta-Description auf; Google hebt es in den Suchergebnissen fett hervor.");

    const slugTokens = slugify(keyword).split("-").filter((token) => token.length > 2);
    const slugOk = slugTokens.length > 0 && slugTokens.every((token) => input.slug.includes(token));
    add("kw-slug", "keyword", 1, slugOk ? "good" : "warn", "Keyword in der URL",
      slugOk ? "Der Slug enthält das Keyword." : "Der Slug enthält das Keyword nicht (vollständig).");

    const firstWords = bodyNorm.split(" ").slice(0, 120).join(" ");
    const inIntro = firstWords.includes(keyword);
    add("kw-intro", "keyword", 1.5, inIntro ? "good" : "warn", "Keyword im Einstieg",
      inIntro ? "Das Keyword erscheint in den ersten Sätzen." : "Erwähne das Keyword gleich im ersten Absatz.");

    const inHeading = subheadings.some((h) => normalize(h.text).includes(keyword));
    add("kw-heading", "keyword", 1, inHeading ? "good" : "warn", "Keyword in einer Zwischenüberschrift",
      inHeading ? "Mindestens eine H2/H3 enthält das Keyword." : "Setze das Keyword (oder eine Variante) in eine Zwischenüberschrift.");

    const density = Math.round(keywordDensity * 100) / 100;
    if (keywordCount === 0) {
      add("kw-density", "keyword", 2, "bad", "Keyword-Dichte",
        "Das Keyword kommt im Text nicht vor.");
    } else if (density >= 0.5 && density <= 2.5) {
      add("kw-density", "keyword", 2, "good", "Keyword-Dichte",
        `${density.toLocaleString("de-DE")} % (${keywordCount}×): im idealen Bereich von 0,5–2,5 %.`);
    } else if (density < 0.5) {
      add("kw-density", "keyword", 2, "warn", "Keyword-Dichte",
        `${density.toLocaleString("de-DE")} % (${keywordCount}×): etwas zu selten, Ziel 0,5–2,5 %.`);
    } else if (density <= 3.5) {
      add("kw-density", "keyword", 2, "warn", "Keyword-Dichte",
        `${density.toLocaleString("de-DE")} % (${keywordCount}×): grenzwertig hoch, Ziel 0,5–2,5 %.`);
    } else {
      add("kw-density", "keyword", 2, "bad", "Keyword-Dichte",
        `${density.toLocaleString("de-DE")} % (${keywordCount}×): Keyword-Stuffing-Gefahr, Ziel 0,5–2,5 %.`);
    }
  }

  /* ---- Inhalt ---- */
  const titleLength = seoTitle.length;
  if (titleLength === 0) {
    add("title-length", "content", 1.5, "bad", "Länge des SEO-Titels", "Es ist kein Titel gesetzt.");
  } else if (titleLength >= TITLE_RANGE.min && titleLength <= TITLE_RANGE.max) {
    add("title-length", "content", 1.5, "good", "Länge des SEO-Titels", `${titleLength} Zeichen: passt in die Suchergebnisse.`);
  } else if (titleLength < TITLE_RANGE.min) {
    add("title-length", "content", 1.5, "warn", "Länge des SEO-Titels", `${titleLength} Zeichen: etwas kurz, Ziel ${TITLE_RANGE.min}–${TITLE_RANGE.max}.`);
  } else {
    add("title-length", "content", 1.5, titleLength > 70 ? "bad" : "warn", "Länge des SEO-Titels",
      `${titleLength} Zeichen: wird in Google abgeschnitten, Ziel ${TITLE_RANGE.min}–${TITLE_RANGE.max}.`);
  }

  const descLength = description.length;
  if (descLength === 0) {
    add("desc-length", "content", 1.5, "bad", "Länge der Meta-Description", "Es ist keine Beschreibung gesetzt.");
  } else if (descLength >= DESCRIPTION_RANGE.min && descLength <= DESCRIPTION_RANGE.max) {
    add("desc-length", "content", 1.5, "good", "Länge der Meta-Description", `${descLength} Zeichen: ideal.`);
  } else if (descLength < 70 || descLength > 200) {
    add("desc-length", "content", 1.5, "bad", "Länge der Meta-Description",
      `${descLength} Zeichen: Ziel ${DESCRIPTION_RANGE.min}–${DESCRIPTION_RANGE.max}.`);
  } else {
    add("desc-length", "content", 1.5, "warn", "Länge der Meta-Description",
      `${descLength} Zeichen: Ziel ${DESCRIPTION_RANGE.min}–${DESCRIPTION_RANGE.max}.`);
  }

  if (words >= 600) {
    add("words", "content", 2, "good", "Textlänge", `${words} Wörter: ausführlich genug.`);
  } else if (words >= 300) {
    add("words", "content", 2, "warn", "Textlänge", `${words} Wörter: für Ratgeber-Themen lieber 600+.`);
  } else {
    add("words", "content", 2, "bad", "Textlänge", `${words} Wörter: sehr dünn, Ziel mindestens 300, besser 600+.`);
  }

  add("structure", "content", 1, h2Count >= 2 ? "good" : h2Count === 1 ? "warn" : "bad",
    "Gliederung durch Zwischenüberschriften",
    h2Count >= 2 ? `${h2Count} H2-Überschriften gliedern den Text.` : "Gliedere den Text mit mindestens zwei H2-Überschriften.");

  add("internal-links", "content", 1, internalLinks >= 1 ? "good" : "warn", "Interne Links",
    internalLinks >= 1 ? `${internalLinks} interne(r) Link(s).` : "Verlinke mindestens ein Tool oder einen anderen Beitrag deiner Seite.");

  add("external-links", "content", 0.5, externalLinks >= 1 ? "good" : "warn", "Externe Quellen",
    externalLinks >= 1 ? `${externalLinks} externe(r) Link(s).` : "Ein Link auf eine Quelle (z. B. Gesetzestext) stärkt die Glaubwürdigkeit.");

  if (images === 0) {
    add("images", "content", 1, "warn", "Bilder im Text", "Keine Bilder im Text. Grafiken lockern auf und halten Leser länger.");
  } else if (imagesWithoutAlt > 0) {
    add("images", "content", 1.5, "bad", "Alt-Texte der Bilder",
      `${imagesWithoutAlt} von ${images} Bild(ern) ohne Alt-Text.`);
  } else {
    add("images", "content", 1.5, "good", "Alt-Texte der Bilder", `Alle ${images} Bild(er) haben einen Alt-Text.`);
  }

  if (!input.featuredImage) {
    add("featured", "content", 1, "warn", "Beitragsbild", "Kein Beitragsbild: es fehlt in Social-Media-Vorschauen.");
  } else if (!input.featuredImageAlt.trim()) {
    add("featured", "content", 1, "warn", "Beitragsbild", "Beitragsbild gesetzt, aber ohne Alt-Text.");
  } else {
    add("featured", "content", 1, "good", "Beitragsbild", "Beitragsbild mit Alt-Text vorhanden.");
  }

  if (sentences.length >= 3) {
    const avg = Math.round(avgSentenceWords * 10) / 10;
    add("readability", "content", 1, avg <= 20 ? "good" : avg <= 25 ? "warn" : "bad", "Lesbarkeit",
      `Ø ${avg.toLocaleString("de-DE")} Wörter pro Satz${avg <= 20 ? ": gut lesbar." : ", Ziel höchstens 20."}`);
  }

  /* ---- Technik ---- */
  add("h1", "technical", 1, h1Count === 0 ? "good" : "bad", "Keine H1 im Text",
    h1Count === 0 ? "Der Beitragstitel ist die H1, im Text gibt es keine zweite." : "Der Text enthält eine eigene H1 (#). Nutze ## für Überschriften, der Titel ist bereits die H1.");

  add("slug-length", "technical", 0.5, input.slug.length > 0 && input.slug.length <= 60 ? "good" : "warn", "Länge der URL",
    input.slug.length === 0 ? "Es ist kein Slug gesetzt." : `${input.slug.length} Zeichen${input.slug.length <= 60 ? "." : ": lieber kürzer (bis 60)."}`);

  const totalWeight = checks.reduce((sum, c) => sum + c.weight, 0);
  const earned = checks.reduce(
    (sum, c) => sum + c.weight * (c.status === "good" ? 1 : c.status === "warn" ? 0.5 : 0),
    0,
  );
  const score = totalWeight > 0 ? Math.round((earned / totalWeight) * 100) : 0;

  return {
    score,
    level: score >= 80 ? "good" : score >= 55 ? "warn" : "bad",
    checks,
    stats: {
      words,
      readingMinutes,
      keywordCount,
      keywordDensity: Math.round(keywordDensity * 100) / 100,
      h2Count,
      h3Count,
      internalLinks,
      externalLinks,
      images,
      imagesWithoutAlt,
      avgSentenceWords: Math.round(avgSentenceWords * 10) / 10,
    },
  };
}
