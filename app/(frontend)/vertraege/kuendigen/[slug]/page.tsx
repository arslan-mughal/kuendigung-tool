import { cache, Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import LetterGeneratorForm from "@/components/LetterGeneratorForm";
import FaqSection from "@/components/FaqSection";

type Params = { slug: string };

// Provider data changes rarely; regenerate at most once a day. Providers
// added after the last build render on first request (dynamicParams) and
// are then cached like the pre-rendered ones.
export const revalidate = 86400;
export const dynamicParams = true;

/**
 * One query per request, shared by generateMetadata() and the page itself.
 */
const getProvider = cache(async (slug: string) => {
  return prisma.provider.findUnique({ where: { slug } });
});

export async function generateStaticParams(): Promise<Params[]> {
  try {
    const providers = await prisma.provider.findMany({
      select: { slug: true },
    });
    return providers.map(({ slug }) => ({ slug }));
  } catch (error) {
    // Don't fail the whole build if the DB is unreachable or the Provider
    // table hasn't been pushed yet — every page still renders on demand.
    console.error(
      "[vertraege/kuendigen] generateStaticParams: could not load providers, falling back to on-demand rendering.",
      error
    );
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const provider = await getProvider(slug);
  if (!provider) return { title: "Anbieter nicht gefunden", robots: { index: false } };

  return {
    title: `${provider.name} kündigen — Adresse, Frist & Kündigungsschreiben`,
    description: `${provider.name} kündigen: Kündigungsadresse, Kündigungsfrist (${provider.noticePeriod}) und ein kostenloses, vorausgefülltes Kündigungsschreiben als PDF.`,
    alternates: { canonical: `/vertraege/kuendigen/${provider.slug}` },
  };
}

/** Only ever render http(s) links from the database, never e.g. javascript: URLs. */
function safeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export default async function ProviderCancellationPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const provider = await getProvider(slug);
  if (!provider) notFound();

  const postalCodeCity = `${provider.postalCode} ${provider.city}`;
  const buttonUrl = safeHttpUrl(provider.cancellationButtonUrl);

  const faq = [
    {
      frage: `Wohin muss ich die Kündigung an ${provider.name} schicken?`,
      antwort: `Die Kündigung geht an: ${provider.name}, ${provider.addressLine1}, ${postalCodeCity}.${
        buttonUrl ? ` ${provider.name} stellt zusätzlich einen Online-Kündigungsbutton bereit.` : ""
      } Prüfen Sie die Anschrift im Zweifel anhand Ihres Vertrags.`,
    },
    {
      frage: `Welche Kündigungsfrist gilt bei ${provider.name}?`,
      antwort: `${provider.noticePeriod} (Rechtsgrundlage: ${provider.bgbClause}). Maßgeblich ist im Einzelfall der Wortlaut Ihres Vertrags.`,
    },
    {
      frage: "Wie kann ich nachweisen, dass meine Kündigung angekommen ist?",
      antwort:
        "Versenden Sie das unterschriebene Schreiben per Einschreiben oder lassen Sie sich die Übergabe bestätigen. Das Schreiben enthält auf Wunsch eine Bitte um schriftliche Bestätigung des Eingangs und des Vertragsendes.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
      <p className="text-sm font-medium text-accent-700 mb-2">{provider.category}</p>
      <h1 className="text-2xl md:text-3xl font-bold text-ink-900 mb-3">
        {provider.name} kündigen
      </h1>
      <p className="text-ink-600 mb-8 max-w-2xl">
        Alle Angaben für Ihre Kündigung bei {provider.name} auf einen Blick —
        und darunter ein Kündigungsschreiben, in dem die Anschrift des
        Anbieters bereits eingetragen ist.
      </p>

      <section
        aria-label={`Kündigungsdaten ${provider.name}`}
        className="grid gap-4 sm:grid-cols-2 mb-10"
      >
        <div className="rounded-xl border border-ink-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-ink-500 mb-2">Kündigung senden an</h2>
          <address className="not-italic text-ink-900 leading-relaxed">
            {provider.name}
            <br />
            {provider.addressLine1}
            <br />
            {postalCodeCity}
          </address>
        </div>

        <div className="rounded-xl border border-ink-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-ink-500 mb-2">Kündigungsfrist</h2>
          <p className="text-ink-900 font-medium">{provider.noticePeriod}</p>
          <p className="text-sm text-ink-600 mt-2">
            Rechtsgrundlage: {provider.bgbClause}
          </p>
        </div>

        {buttonUrl && (
          <div className="rounded-xl border border-accent-200 bg-accent-50 p-6 sm:col-span-2">
            <h2 className="text-sm font-semibold text-ink-700 mb-2">Online kündigen</h2>
            <p className="text-sm text-ink-700 mb-3">
              {provider.name} bietet einen Kündigungsbutton auf der eigenen
              Website an.
            </p>
            <a
              href={buttonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800"
            >
              Zum Kündigungsbutton von {provider.name}
            </a>
          </div>
        )}
      </section>

      <section aria-labelledby="letter-heading" className="mb-4">
        <h2 id="letter-heading" className="text-xl font-bold text-ink-900 mb-2">
          Kündigungsschreiben für {provider.name} erstellen
        </h2>
        <p className="text-ink-600 mb-6 max-w-2xl">
          Tragen Sie Ihre eigenen Daten ein und laden Sie das fertige
          Schreiben als PDF herunter. Ausdrucken, unterschreiben, versenden.
        </p>
        {/* LetterGeneratorForm reads the URL via useSearchParams(), which
            requires a Suspense boundary for static prerendering. */}
        <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
          <LetterGeneratorForm
            variant="vertrag"
            defaultRecipient={{
              name: provider.name,
              street: provider.addressLine1,
              postalCodeCity,
            }}
          />
        </Suspense>
      </section>

      <p className="text-xs text-ink-500 mb-2 max-w-2xl">
        Alle Angaben ohne Gewähr. Bitte prüfen Sie Anschrift und Kündigungsfrist
        anhand Ihres Vertrags; diese Seite ersetzt keine Rechtsberatung.
      </p>

      <FaqSection items={faq} />
    </div>
  );
}
