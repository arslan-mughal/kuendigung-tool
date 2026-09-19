# MeinKündigungsschreiben.de — Phase 1 MVP

Kündigungsfristrechner + Kündigungsschreiben-Generator for the German market.
Domain: meinkuendigungsschreiben.de. Client-side only, no database yet (per
the Phase 1 plan) — Prisma comes in Phase 4 for the blog/admin/SEO layer.
Domain string lives in one place: `lib/site-config.ts` — update there if the
domain ever changes.

## Stack
- Next.js 16.3.5 (App Router, Turbopack)
- React 19.3.0
- TypeScript (strict mode)
- Tailwind CSS 4.3.3
- @react-pdf/renderer 4.9.0 (client-side PDF generation, no server round-trip)

## Getting started
```bash
npm install
npm run dev
```
Then open:
- `/` — landing page
- `/kuendigungsfristrechner` — notice-period calculator
- `/kuendigungsschreiben-generator` — letter generator (accepts
  `?beschaeftigungsbeginn=YYYY-MM-DD&kuendigungstermin=YYYY-MM-DD` in the URL,
  which the Fristrechner's "Weiter zum Kündigungsschreiben" link sets
  automatically)

`npm run build` runs a full production build including TypeScript
type-checking — treat that as the correctness gate for now.

## What's implemented
- `lib/kuendigungsfrist.ts` — the §622 BGB notice-period logic (this is the
  file to get a lawyer to sanity-check before going live; the legal
  reasoning for every branch is documented in the file's comments)
- `components/FristRechnerForm.tsx` + `app/kuendigungsfristrechner/page.tsx`
  — the calculator
- `lib/pdf/KuendigungsschreibenDocument.tsx` — DIN 5008-style letter layout
  for `@react-pdf/renderer`
- `components/LetterGeneratorForm.tsx` + `app/kuendigungsschreiben-generator/page.tsx`
  — the letter form, live text preview, and PDF download button
- Disclaimer language ("keine Rechtsberatung") in the footer and on the
  generator page
- `app/sitemap.ts` + `app/robots.ts` — auto-generated at `/sitemap.xml` and
  `/robots.txt`, pointing at the real domain
- Per-page `metadata` + JSON-LD (`WebApplication` schema) on both tool pages
- `app/impressum/page.tsx` + `app/datenschutz/page.tsx` — **placeholder
  structure only**, marked `noindex` until filled in. These have `[Platzhalter]`
  fields for your real business details — replace before launch, this is a
  legal requirement in Germany (TMG/DDG + DSGVO), not just an SEO nicety.
  Worth a generator (e-recht24.de) or a lawyer's pass on the Datenschutz text
  once you know which analytics/ads services you'll actually run.

## Known gap
No ESLint config is wired up. `eslint-config-next@16.3.5`'s FlatCompat
bridge currently throws a circular-JSON error against `eslint-plugin-react@7.37.5`
in this environment — a known category of ESLint-9-flat-config /
eslint-config-next friction, not specific to this code. `next build`'s own
TypeScript pass is catching real errors in the meantime; worth revisiting
once you pull this into your own environment (may already be resolved by a
newer patch release by the time you read this).

## Not built yet (Phase 3+, see build plan)
Kündigung Minijob/Ausbildung landing pages (the calculation already handles
Ausbildung — this is now a content/SEO task, not a code task), programmatic
SEO landing pages generally, blog/admin (Prisma — this is where the Neon
database gets wired in), monetization. Arbeitgeberseitige Kündigung is
deliberately still out of scope (Kündigungsschutzgesetz territory).

## Phase 2 additions (this update)
- **Fristlose Kündigung** (§ 626 BGB) — both the Fristrechner and the letter
  generator now support it. The calculator checks the 2-week Erklärungsfrist
  (§ 626 Abs. 2 BGB) if you provide a "Kenntnisdatum" and flags it as
  `berechenbar: false` if that window has passed — this is the detail most
  competitor tools skip.
- **Ausbildungsverhältnis** as a Vertragsart — this follows BBiG (§ 20, § 22),
  not § 622 BGB: probation allows immediate termination without cause, and
  after probation an Azubi can only resign with 4 weeks' notice if giving up
  training entirely or switching trades (no 15th/month-end binding, unlike
  regular employment).
- **Aufhebungsvertrag-Generator** (`/aufhebungsvertrag-generator`) — a new
  document type, not just a variant of the resignation letter. Framed
  explicitly as a negotiation draft, not a signature-ready contract. Leads
  with the two things people get wrong most: the Sperrzeit risk (§ 159 SGB
  III, up to 12 weeks) and the fact that there's no automatic 14-day
  withdrawal right once both parties sign (unlike consumer contracts).
