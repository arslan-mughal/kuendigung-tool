# MeinKündigungsschreiben.de — through Phase 4 (corrected)

Kündigungsfristrechner + Kündigungsschreiben-Generator + Aufhebungsvertrag-
Generator + Ratgeber content + blog/admin for the German market, on Neon
Postgres. Domain: meinkuendigungsschreiben.de. Domain string lives in one
place: `lib/site-config.ts`.

## ⚠️ Required before this runs anywhere (read this first)

**Prisma 7 correction:** the first pass of this schema was written for
Prisma 6-style config (`provider = "prisma-client-js"` +
`previewFeatures`). Prisma 7 changed this significantly: the generator is
now `provider = "prisma-client"` with a required `output` path, the
connection URL moved out of `schema.prisma` into a new `prisma.config.ts`,
and the project needs `"type": "module"` in package.json. All of that is
fixed in this version — `prisma/schema.prisma`, `prisma.config.ts`,
`package.json`, and `lib/prisma.ts` (which now imports the client from the
generated `../generated/prisma` path, not the bare `@prisma/client`
specifier) are all updated to match.

**Neon only, no SQLite:** `lib/prisma.ts` uses `@prisma/adapter-neon`
exclusively now. There's no local-database fallback — you need a real
`DATABASE_URL` (from Neon) to run this at all, including locally.

**I still could not run `npx prisma generate` in my sandbox** — every
attempt gets to the schema-parsing step successfully (confirming the v7
config above is syntactically correct) and then fails trying to download
a binary from `binaries.prisma.sh`, which isn't on my container's network
allowlist. This is the same limitation as before, just confirmed against
the corrected config. `npm run build` here fails with `Module has no
exported member 'PrismaClient'` — expected from a missing generated
client, and it should resolve the moment generation runs somewhere with
normal network access.

**Setup, in order:**
```bash
# 1. Add your Neon connection string to .env as DATABASE_URL first —
#    postinstall tries to generate immediately and needs it set.
npm install                 # runs `prisma generate` via postinstall
npm run db:push             # creates the tables in your Neon database
npm run seed-admin          # creates the admin login (see below)
npm run dev
```
Confirm `npm run build` passes clean once generation succeeds — if it
doesn't, send me the exact error.

**Admin login:** `.env` already has `ADMIN_EMAIL` and `ADMIN_SEED_PASSWORD`
set —
```
ADMIN_EMAIL="arslanbaashir737@gmail.com"
ADMIN_SEED_PASSWORD="i&MwP@LcDBj3&kEeV7@RYu#s"
```
`npm run seed-admin` reads these, hashes the password (scrypt, same as
everywhere else in the app), and upserts an `AdminUser` row — it never
stores the plaintext. **Save that password somewhere safe now and then
remove `ADMIN_SEED_PASSWORD` from `.env`** — nothing else reads it, and
there's no reason to leave a plaintext password sitting in a file. Log in
at `/admin/login` with that email/password. To rotate it later, just set
`ADMIN_SEED_PASSWORD` to a new value and re-run `npm run seed-admin` — it's
an upsert, safe to run again.

**For Vercel:** add `DATABASE_URL` and `SESSION_SECRET` as environment
variables (`ADMIN_EMAIL`/`ADMIN_SEED_PASSWORD` only need to exist
temporarily, wherever you run `npm run seed-admin` from — your machine
against the same Neon database works fine, it doesn't have to run on
Vercel itself).

## Stack
- Next.js 16.3.5 (App Router, Turbopack)
- React 19.3.0
- TypeScript (strict mode, ES2023 target — required by Prisma 7)
- Tailwind CSS 4.3.3 + `@tailwindcss/typography` (blog/legal page prose)
- @react-pdf/renderer 4.9.0 — lazy-loaded via `next/dynamic`, not part of
  the initial page bundle
- Prisma 7.10, `prisma-client` generator (Rust-free query compiler, no
  engine binary shipped), Neon via `@prisma/adapter-neon` — no local DB
  fallback
- `marked` for server-side Markdown → HTML (blog posts)

## Getting started
```bash
# set DATABASE_URL in .env to your Neon connection string first
npm install
npm run db:push
npm run seed-admin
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
- `prisma/schema.prisma` — `AdminUser`, `BlogPost`, and `ContactMessage`
  models (Neon Postgres, `prisma-client` generator — see the top of this
  file for the v7 setup)
- `lib/auth.ts` — password hashing (scrypt) and signed session cookies
  (HMAC-SHA256), both via Node's built-in `crypto` only — no extra auth
  dependency, no additional native-binary risk. Login checks email +
  password against the `AdminUser` table (seeded via `npm run seed-admin`),
  not an env-var password like the first draft of this phase used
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
