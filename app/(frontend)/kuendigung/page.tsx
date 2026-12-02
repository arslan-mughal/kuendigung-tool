import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ToolCta from "@/components/ToolCta";
import { ArrowRightIcon } from "@/components/icons";
import { prisma } from "@/lib/prisma";
import { buildPageMetadata } from "@/lib/page-metadata";
import { PROVIDER_CATEGORIES, PROVIDER_DIRECTORY } from "@/lib/providers";

// Same hourly safety net as the provider pages themselves.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/kuendigung", {
    alternates: { canonical: "/kuendigung" },
    robots: { index: true, follow: true },
  });
}

export default async function KuendigungIndexPage() {
  // Only list providers whose guide page exists in the admin, so the index
  // never links to a 404. If the database is unreachable, fall back to the
  // full static list instead of failing the page.
  let liveSlugs: Set<string> | null = null;
  try {
    const rows = await prisma.pageSetting.findMany({ select: { slug: true } });
    liveSlugs = new Set(rows.map((row) => row.slug));
  } catch (error) {
    console.error("[kuendigung] provider list lookup failed, showing all entries", error);
  }
  const entries = PROVIDER_DIRECTORY.filter((entry) => !liveSlugs || liveSlugs.has(entry.slug));

  return (
    <PageShell
      title="Kündigung: alle Anbieter auf einen Blick"
      eyebrow="Anbieterverzeichnis"
      contentWide
      lead="Fristen, Kündigungsadressen und Websites aller Anbieter, für die es hier eine Kündigungsanleitung gibt — Mobilfunk, Internet, Streaming, Fitness, Versicherung und Energie. Klicken Sie auf einen Anbieter für die ausführliche Anleitung mit allen Fristen und dem Online-Kündigungsweg."
    >
      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <ToolCta
          href="/fitnessstudio-kuendigen"
          title="Fitnessstudio kündigen"
          description="Allgemeine Fristen, Vorlage, Kündigungsbutton und Sonderfälle vor der Anbieter-Anleitung prüfen."
        />
        <ToolCta
          href="/handyvertrag-kuendigen"
          title="Handyvertrag kündigen"
          description="Mindestlaufzeit, Verlängerung, Preiserhöhung und Rufnummernmitnahme allgemein erklärt."
        />
      </div>

      <div className="mb-10">
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben erstellen"
          description="Erstellen Sie Ihr Kündigungsschreiben kostenlos als PDF — mit Ihrem Kündigungstermin, ohne Anmeldung."
        />
      </div>

      {PROVIDER_CATEGORIES.map((category) => {
        const items = entries.filter((entry) => entry.category === category);
        if (items.length === 0) return null;
        return (
          <section key={category} className="mb-10">
            <h2 className="mb-4 font-serif text-2xl font-bold text-ink-900">{category}</h2>
            {/* Kartenraster statt einspaltiger Liste: Das Verzeichnis nutzt
                die volle Containerbreite, statt in der schmalen Lesespalte
                zu stehen. */}
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((entry) => (
                <li
                  key={entry.slug}
                  className="flex flex-col rounded-xl border border-ink-200 bg-white p-5"
                >
                  <Link
                    href={`/kuendigung/${entry.slug}`}
                    className="font-serif text-lg font-bold text-accent-900 hover:underline"
                  >
                    {entry.name} kündigen
                  </Link>
                  <p className="mt-1 text-sm leading-relaxed text-ink-700">
                    {entry.address ??
                      "Keine Kündigungsadresse per Post veröffentlicht — Kündigung nur online im Kundenkonto."}
                  </p>
                  <a
                    href={entry.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-700 hover:underline"
                  >
                    Website
                    <ArrowRightIcon size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <p className="max-w-3xl text-sm leading-relaxed text-ink-500">
        Hinweis: Die Vodafone-Adresse (Mobilfunk) ist auf vodafone.de selbst nicht
        veröffentlicht und wird in Ratgebern genannt; bei 1&1 ist die
        Unternehmensadresse angegeben, weil 1&1 keine gesonderte Kündigungsadresse
        veröffentlicht. Die Adressen von McFit und John Reed Fitness sind ebenfalls
        in Ratgebern genannt — eine deutsche AGB konnte nicht direkt eingesehen
        werden. Die Allianz-Adresse (Postfach 10900 Berlin) ist ebenfalls nur in
        Ratgebern genannt, die AXA-Adresse stammt aus zweiter Hand — bei beiden
        entscheidet der eigene Versicherungsschein. Die Adressen von E.ON und EWE
        sind ebenfalls nur in Ratgebern beziehungsweise Kontaktverzeichnissen
        genannt; die Vattenfall-Adresse ist die Firmenadresse — eine eigene
        Kündigungs-Postadresse wurde nicht verifiziert. Bei allen
        Energie-Anbietern entscheidet der eigene Vertrag. Die ausführlichen Fristen und
        der genaue Kündigungsweg stehen jeweils auf der Anbieterseite. Alle Angaben
        ohne Gewähr — maßgeblich sind Ihr Vertrag und die aktuellen Bedingungen des
        Anbieters.
      </p>
    </PageShell>
  );
}
