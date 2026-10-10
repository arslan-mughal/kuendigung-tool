/**
 * Editorial / E-E-A-T details shown on the homepage.
 *
 * Fill these in with REAL information. Nothing is invented here: every field
 * that is left empty simply hides the matching block, so the site never claims
 * a review or a qualification that does not exist.
 */
export interface EditorialConfig {
  /** Date the legal content was last checked against the statutes, ISO format "2026-10-01". */
  lastReviewed: string;
  /** Person who checks the legal content (e.g. a lawyer). Leave name empty if nobody does. */
  reviewer: {
    name: string;
    /** e.g. "Rechtsanwältin, Fachanwältin für Arbeitsrecht" */
    role: string;
    /** Public profile (Kanzlei page, Anwaltsverzeichnis, LinkedIn). */
    profileUrl: string;
  };
  /** Short factual text about who runs the site and why (one or two sentences). */
  about: string;
}

export const editorial: EditorialConfig = {
  lastReviewed: "",
  reviewer: { name: "", role: "", profileUrl: "" },
  about: "",
};
