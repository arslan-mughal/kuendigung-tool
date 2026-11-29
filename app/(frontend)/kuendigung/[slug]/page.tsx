import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import ToolCta from "@/components/ToolCta";
import { prisma } from "@/lib/prisma";
import { getPageSetting, isValidSlug } from "@/lib/page-settings";
import { getSiteSettings } from "@/lib/site-settings";
import { parseFaqSchema } from "@/lib/faq-schema";
import { serializeJsonLd } from "@/lib/json-ld";
import { PROVIDER_GUIDES } from "@/lib/provider-guides";
import { PROVIDER_DEEP_CONTENT, type DeepSection } from "@/lib/provider-deep-content";
import { PROVIDER_DIRECTORY } from "@/lib/providers";

type Params = { slug: string };
type Props = { params: Promise<Params> };

// Pages created after the last build render on first request, then are
// cached like pre-rendered ones. `revalidate` is only a safety net —
// saving in the admin purges the page immediately.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams(): Promise<Params[]> {
  try {
    const rows = await prisma.pageSetting.findMany({ select: { slug: true } });
    return rows.map(({ slug }) => ({ slug }));
  } catch (error) {
    // Don't fail the build if the DB is unreachable or the table hasn't been
    // pushed yet — every page still renders on demand.
    console.error("[kuendigung/[slug]] generateStaticParams failed", error);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isValidSlug(slug)) {
    return { title: "Seite nicht gefunden", robots: { index: false, follow: false } };
  }

  try {
    const [page, site] = await Promise.all([getPageSetting(slug), getSiteSettings()]);
    if (!page) {
      return { title: "Seite nicht gefunden", robots: { index: false, follow: false } };
    }

    const description = page.metaDescription || site.metaDescription;
    const url = `/kuendigung/${page.slug}`;

    return {
      // `absolute` bypasses the "%s | Site name" template: the admin controls
      // the full <title>, exactly as typed.
      title: { absolute: page.metaTitle },
      description,
      alternates: { canonical: url },
      robots: { index: true, follow: true },
      openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: site.siteName,
        title: page.metaTitle,
        description,
        url,
      },
      twitter: { card: "summary", title: page.metaTitle, description },
    };
  } catch (error) {
    // Keep the render alive; the page component will surface the failure.
    console.error(`[kuendigung/${slug}] generateMetadata failed`, error);
    return { robots: { index: false, follow: false } };
  }
}

export default async function KuendigungPage({ params }: Props) {
  const { slug } = await params;
  if (!isValidSlug(slug)) notFound();

  // DB errors propagate on purpose -> error boundary / HTTP 500, so Google
  // retries later instead of treating an outage as a deleted page.
  const page = await getPageSetting(slug);
  if (!page) notFound();

  const heading = page.h1Heading.trim() || page.pageName;
  // Re-validated and rebuilt from whitelisted fields; null if malformed.
  const faq = parseFaqSchema(page.schemaFaqJson);

  // Fakten für die rechte Seitenleiste ("Auf einen Blick") aus dem
  // statischen Verzeichnis — Adresse und Website sind dort gepflegt.
  const directoryEntry = PROVIDER_DIRECTORY.find((entry) => entry.slug === slug);
  const sameCategory = PROVIDER_DIRECTORY.filter(
    (entry) => entry.category === directoryEntry?.category && entry.slug !== slug
  ).slice(0, 5);

  // Deep content replaces the generic guide prose for pages that have an
  // entry in lib/provider-deep-content.ts (EnBW is the model page, 28 Nov
  // 2026). Pages without one keep the generic guide prose as before.
  const deepContent = PROVIDER_DEEP_CONTENT[slug];
  const guideProse = deepContent ? null : PROVIDER_GUIDES[slug];

  return (
    <>
      {faq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faq) }}
        />
      )}

      <PageShell
        title={heading}
        aside={
          <>
            {/* Rechte Spalte: Die Lesespalte bleibt schmal (lesbar), die
                freie Breite rechts füllt eine Faktenbox statt Leerraum. */}
            <div className="rounded-2xl border border-ink-200 bg-white p-5">
              <h2 className="mb-4 font-serif text-lg font-bold text-ink-900">Auf einen Blick</h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-ink-900">Kündigungsadresse</dt>
                  <dd className="mt-0.5 leading-relaxed text-ink-600">
                    {directoryEntry?.address ??
                      "Keine Kündigungsadresse per Post veröffentlicht — Kündigung nur online im Kundenkonto."}
                  </dd>
                </div>
                {directoryEntry?.website && (
                  <div>
                    <dt className="font-semibold text-ink-900">Website</dt>
                    <dd className="mt-0.5">
                      <a
                        href={directoryEntry.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent-700 hover:underline"
                      >
                        {directoryEntry.website.replace(/^https?:\/\/(www\.)?/, "")}
                      </a>
                    </dd>
                  </div>
                )}
                {page.onlineCancelUrl && (
                  <div>
                    <dt className="font-semibold text-ink-900">Online-Kündigung</dt>
                    <dd className="mt-0.5">
                      <a
                        href={page.onlineCancelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent-700 hover:underline"
                      >
                        Direkt beim Anbieter kündigen
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
              <Link
                href="/arbeitsrecht/kuendigungsschreiben-generator"
                className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-accent-700 px-4 font-semibold text-white transition-colors hover:bg-accent-800"
              >
                Kündigungsschreiben erstellen
              </Link>
            </div>
            {sameCategory.length > 0 && (
              <div className="rounded-2xl border border-ink-200 bg-white p-5">
                <h2 className="mb-3 font-serif text-lg font-bold text-ink-900">Weitere Anbieter</h2>
                <ul className="space-y-2">
                  {sameCategory.map((entry) => (
                    <li key={entry.slug}>
                      <Link
                        href={`/kuendigung/${entry.slug}`}
                        className="text-sm font-semibold text-accent-700 hover:underline"
                      >
                        {entry.name} kündigen
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/kuendigung"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-700 hover:underline"
                >
                  Alle Anbieter im Überblick
                </Link>
              </div>
            )}
          </>
        }
      >
        {/* Lead action: if the provider has its own online cancellation,
            link there first (opens in a new tab). Streaming providers have
            no postal cancellation address, so this is their lead action.
            The generator card stays below it: a written cancellation in
            Textform is still legally valid (BGB § 309 Nr. 13), and it keeps
            the tool one click away. Pages without an online URL (all
            mobile/internet providers) show only the generator card, as
            before. The generator itself takes no provider parameter, so its
            link is generic on purpose — no provider name is interpolated. */}
        <div className="mb-8 space-y-4">
          {page.onlineCancelUrl ? (
            <ToolCta
              href={page.onlineCancelUrl}
              external
              title={`Direkt bei ${page.pageName} kündigen`}
              description="Kündigen Sie direkt beim Anbieter — online im Kundenkonto, ohne Brief."
            />
          ) : null}
          <ToolCta
            href="/arbeitsrecht/kuendigungsschreiben-generator"
            title="Kündigungsschreiben erstellen"
            description="Erstellen Sie Ihr Kündigungsschreiben kostenlos als PDF — mit Ihrem Kündigungstermin, ohne Anmeldung."
          />
        </div>

        {/* Deep content (provider-specific sections) OR the generic guide
            prose, rendered above the FAQs. The pages were H1 + FAQs only —
            thin content AdSense reviewers flag as low value; the generic
            guide prose (lib/provider-guides.ts) was the first fix. Deep
            content (lib/provider-deep-content.ts) is the second: pages
            with an entry render their own sections instead, pages without
            one render the generic prose exactly as before. */}
        {deepContent ? (
          <div className="mb-8 space-y-8">
            <section aria-label="Kündigung im Überblick" className="space-y-4">
              {deepContent.lead.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </section>
            {deepContent.sections.map((section, i) => (
              <DeepSectionBlock key={i} section={section} />
            ))}
          </div>
        ) : guideProse ? (
          <section aria-label="Kündigung im Überblick" className="mb-8 space-y-4">
            {guideProse.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-ink-600">
                {paragraph}
              </p>
            ))}
          </section>
        ) : null}

        {faq && (
          <section aria-labelledby="faq-heading" className="mt-2">
            <h2
              id="faq-heading"
              className="mb-5 font-serif text-2xl font-bold text-ink-900"
            >
              Häufige Fragen
            </h2>
            {/* Google requires FAQ markup to match visible content, so the
                same data that feeds the JSON-LD is rendered on the page. */}
            <div className="space-y-3">
              {faq.mainEntity.map((item) => (
                <details
                  key={item.name}
                  className="group rounded-xl border border-ink-200 bg-white p-5 open:shadow-sm"
                >
                  <summary className="cursor-pointer list-none font-semibold text-ink-900 marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-4">
                      {item.name}
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-accent-600 transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-600">
                    {item.acceptedAnswer.text}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        <p className="mt-10 text-sm text-ink-500">
          <Link href="/kuendigung" className="font-semibold text-accent-700 hover:underline">
            Alle Anbieter im Überblick
          </Link>
        </p>
      </PageShell>
    </>
  );
}

// Renders one deep-content section (lib/provider-deep-content.ts). Section
// types are generic — only the content is per-provider — so later pages
// reuse this renderer unchanged.
function DeepSectionBlock({ section }: { section: DeepSection }) {
  switch (section.kind) {
    case "callout":
      return (
        <section
          aria-label={section.heading}
          className="rounded-2xl border border-accent-200 bg-accent-50 p-5"
        >
          <h2 className="mb-3 font-serif text-xl font-bold text-ink-900">
            {section.heading}
          </h2>
          <p className="leading-relaxed text-ink-600">{section.body}</p>
        </section>
      );
    case "table":
      return (
        <section aria-label={section.heading}>
          <h2 className="mb-4 font-serif text-2xl font-bold text-ink-900">
            {section.heading}
          </h2>
          {section.intro ? (
            <p className="mb-4 leading-relaxed text-ink-600">{section.intro}</p>
          ) : null}
          <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-ink-200">
                  {section.headers.map((header, i) => (
                    <th key={i} className="px-4 py-3 font-semibold text-ink-900">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, i) => (
                  <tr key={i} className={i > 0 ? "border-t border-ink-200" : undefined}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={
                          j === 0
                            ? "px-4 py-3 font-semibold text-ink-900"
                            : "px-4 py-3 text-ink-600"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {section.footnote ? (
            <p className="mt-3 text-sm text-ink-500">{section.footnote}</p>
          ) : null}
        </section>
      );
    case "steps":
      return (
        <section aria-label={section.heading}>
          <h2 className="mb-4 font-serif text-2xl font-bold text-ink-900">
            {section.heading}
          </h2>
          {section.intro ? (
            <p className="mb-5 leading-relaxed text-ink-600">{section.intro}</p>
          ) : null}
          <ol className="space-y-5">
            {section.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-700 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-ink-900">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-ink-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "mistakes":
      return (
        <section aria-label={section.heading}>
          <h2 className="mb-4 font-serif text-2xl font-bold text-ink-900">
            {section.heading}
          </h2>
          {section.intro ? (
            <p className="mb-5 leading-relaxed text-ink-600">{section.intro}</p>
          ) : null}
          <ul className="space-y-5">
            {section.items.map((item, i) => (
              <li key={i}>
                <p className="font-semibold text-ink-900">{item.title}</p>
                <p className="mt-1 leading-relaxed text-ink-600">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    case "example":
      return (
        <section
          aria-label={section.heading}
          className="rounded-2xl border border-ink-200 bg-white p-5"
        >
          <h2 className="mb-4 font-serif text-xl font-bold text-ink-900">
            {section.heading}
          </h2>
          <div className="space-y-3">
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-ink-600">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      );
  }
}
