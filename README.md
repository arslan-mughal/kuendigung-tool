# MeinKündigungsschreiben.de — through Phase 4

Kündigungsfristrechner + Kündigungsschreiben-Generator + Aufhebungsvertrag-
Generator + Ratgeber content + blog/admin for the German market. Domain:
meinkuendigungsschreiben.de. Domain string lives in one place:
`lib/site-config.ts`.

## ⚠️ Required before this runs anywhere (read this first)
I could not run `npx prisma generate` in my sandbox — it needs to download
a binary from `binaries.prisma.sh`, which isn't reachable from my container's
network allowlist. This means **the Prisma-dependent code in this zip is
unverified by an actual build**, unlike everything else in this project,
which I rebuilt and tested after every change. `npm run build` here fails
with `Module "@prisma/client" has no exported member 'PrismaClient'` and a
few downstream `implicit any` errors on Prisma query results — both are
exactly what you'd expect from a missing generated client, and both should
disappear the moment generation succeeds in an environment with normal
network access (your machine, or Vercel's build step).

**Do this first, locally:**
```bash
npm install              # runs `prisma generate` automatically via postinstall
npm run db:push           # creates prisma/dev.db (SQLite) from the schema
npm run hash-password -- "your-chosen-admin-password"
```
Copy the hash it prints into `.env` as `ADMIN_PASSWORD_HASH`, and put a
random value (`openssl rand -hex 32`) in `SESSION_SECRET`. Then `npm run dev`
and confirm `npm run build` passes clean — if it doesn't, send me the exact
error and I'll fix it in the next pass.

**For Vercel + Neon:** add `DATABASE_URL` (your Neon connection string),
`ADMIN_PASSWORD_HASH`, and `SESSION_SECRET` as Vercel environment variables,
change `prisma/schema.prisma`'s datasource provider to `"postgresql"`, and
swap the adapter in `lib/prisma.ts` per the comment at the top of that file
(`@prisma/adapter-neon` instead of `@prisma/adapter-better-sqlite3` — install
`@prisma/adapter-neon @neondatabase/serverless` first). This is the standard
modern Prisma+Neon+Vercel setup, not a workaround for my sandbox limitation —
it avoids Rust-engine cold-start overhead in serverless either way.

## Stack
- Next.js 16.3.5 (App Router, Turbopack)
- React 19.3.0
- TypeScript (strict mode)
- Tailwind CSS 4.3.3 + `@tailwindcss/typography` (blog/legal page prose)
- @react-pdf/renderer 4.9.0 — lazy-loaded via `next/dynamic` (see Phase 4
  performance notes below), not part of the initial page bundle
- Prisma 7.10 with `queryCompiler` + `driverAdapters` (no Rust engine binary
  shipped — SQLite locally via `@prisma/adapter-better-sqlite3`, Neon in
  production via `@prisma/adapter-neon`)
- `marked` for server-side Markdown → HTML (blog posts)

## Getting started
```bash
npm install
npm run db:push
npm run dev
```
Then open:
- `/` — landing page
- `/kuendigungsfristrechner` — notice-period calculator
- `/kuendigungsschreiben-generator` — letter generator (accepts
  `?beschaeftigungsbeginn=YYYY-MM-DD&kuendigungstermin=YYYY-MM-DD&kuendigungsart=...`
  in the URL, which the Fristrechner's "Weiter zum Kündigungsschreiben" link
  sets automatically)
- `/blog`, `/kontakt` — public
- `/admin` — requires login (see setup above)

`npm run build` runs a full production build including TypeScript
type-checking — treat that as the correctness gate, once Prisma is generated.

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

## Phase 4 additions (this update)

**Mobile responsiveness fixes:**
- The header nav had no mobile fallback — brand name + 4 full-text links in
  one unwrapped flex row genuinely overflowed on any phone-width viewport.
  Replaced with `components/SiteHeader.tsx`: desktop nav hidden below `md`,
  hamburger menu with a slide-down panel below it, 44px tap target.
- Radio-button rows (Kündigungsart, Vertragsart) now `flex-wrap` instead of
  a rigid single row that could overflow at 320–375px widths.
- Ort/Datum input pairs now stack on narrow screens (`grid-cols-1
  sm:grid-cols-2`) instead of forcing two cramped columns everywhere.

**PageSpeed fix — the big one:** `@react-pdf/renderer` (~1.2MB, includes a
font/layout engine) was statically imported into both form components,
which meant every visitor to the two tool pages downloaded it whether or
not they generated a PDF. Split into `components/pdf/*PdfButton.tsx` and
loaded via `next/dynamic({ ssr: false })` — confirmed via build output that
this chunk is no longer referenced in either tool page's initial HTML;
it now only loads once the form is actually filled in and the button
mounts.

**Blog CMS + admin panel** (this is where Prisma/Neon actually gets used):
- `prisma/schema.prisma` — `BlogPost` and `ContactMessage` models
- `lib/auth.ts` — password hashing (scrypt) and signed session cookies
  (HMAC-SHA256), both via Node's built-in `crypto` only — no extra auth
  dependency, no additional native-binary risk
- Single-admin login at `/admin/login` → `/admin` dashboard → `/admin/blog`
  (create/edit/publish-toggle/delete) and `/admin/contact` (inbox). Every
  server action re-checks the session itself (`assertAdmin()`), not just
  the page — a raw POST to an action's endpoint without a valid cookie is
  rejected regardless of whether the page-level `requireAdmin()` ran
- Public `/blog` and `/blog/[slug]` — Markdown rendered server-side via
  `marked` (zero client bundle cost since it never touches the browser),
  with `Article` JSON-LD
- Public `/kontakt` with a honeypot field for basic spam filtering, saves
  to `ContactMessage`
- `app/sitemap.ts` is now async and includes every published blog post

**Known dependency-tree noise:** `npm audit` shows 4 high-severity findings,
all inside Prisma CLI's own bundled MySQL driver and a merge utility used
only by `prisma generate`/`migrate` — not reachable at runtime since this
project never uses MySQL. Not blocking, just flagging it so it isn't a
surprise.

## Phase 3 additions
Five static content pages (Ratgeber), each with real body content, an
internal `FaqSection` component rendering visible FAQ + `FAQPage` JSON-LD,
and CTAs back into the tools — deliberately still no CMS/database, per the
phased plan:
- `/kuendigungsschreiben-muster` — leads with the § 623 BGB Schriftform rule
  (email/WhatsApp doesn't count) since that's the single most consequential
  thing people get wrong
- `/kuendigung-probezeit`
- `/kuendigung-minijob` — dispels the "shorter notice period" misconception
- `/fristlose-kuendigung` — companion content for the fristlos tool path
- `/aufhebungsvertrag-muster` — companion content for the Aufhebungsvertrag
  generator, Sperrzeit risk front and center

All five are linked from a new "Ratgeber" section on the homepage and added
to the sitemap with their own priority tier (0.7, between tools at 0.9 and
legal pages at 0.2).

## Phase 2 additions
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

## Not built yet (Phase 5+)
Monetization (AdSense, affiliate). Arbeitgeberseitige Kündigung is
deliberately still out of scope (Kündigungsschutzgesetz territory). SEO
admin (per-page settings editable from `/admin`) was deferred since static
per-page metadata in code already covers this — revisit only if that
becomes genuinely limiting.
