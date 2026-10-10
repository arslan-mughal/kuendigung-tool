import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import AdSlot from "@/components/ads/AdSlot";
import FaqSection from "@/components/FaqSection";
import {
  ArrowRightIcon,
  BookIcon,
  CheckIcon,
  ClockIcon,
  CoinIcon,
  DocumentIcon,
  KeyIcon,
  LockIcon,
  MailIcon,
  ScaleIcon,
  ShieldCheckIcon,
} from "@/components/icons";
import { editorial } from "@/lib/editorial";
import { serializeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/page-metadata";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";
import { tools, type ToolGroup } from "@/lib/tools";

/** Blog teasers on the homepage: refresh hourly (new posts also revalidate "/blog"). */
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/", {
    alternates: {
      canonical: "/",
      languages: {
        de: `${siteConfig.url}/`,
        en: `${siteConfig.url}/en`,
      },
    },
  });
}

const LAW = "https://www.gesetze-im-internet.de/bgb";

const fristen = [
  {
    situation: "Arbeitnehmer kündigt",
    frist: "4 Wochen zum 15. oder zum Monatsende",
    basis: "§ 622 Abs. 1 BGB",
    law: `${LAW}/__622.html`,
    href: "/arbeitsrecht/kuendigungsfrist-rechner",
    label: "Frist berechnen",
  },
  {
    situation: "Arbeitgeber kündigt",
    frist: "4 Wochen bis 7 Monate zum Monatsende, je nach Betriebszugehörigkeit",
    basis: "§ 622 Abs. 2 BGB",
    law: `${LAW}/__622.html`,
    href: "/arbeitsrecht/kuendigungsfrist-rechner",
    label: "Frist berechnen",
  },
  {
    situation: "Probezeit (bis zu 6 Monate)",
    frist: "2 Wochen",
    basis: "§ 622 Abs. 3 BGB",
    law: `${LAW}/__622.html`,
    href: "/kuendigung-probezeit",
    label: "Ratgeber Probezeit",
  },
  {
    situation: "Fristlose Kündigung",
    frist: "Binnen 2 Wochen, nachdem Sie vom wichtigen Grund erfahren haben",
    basis: "§ 626 BGB",
    law: `${LAW}/__626.html`,
    href: "/fristlose-kuendigung",
    label: "Ratgeber fristlos",
  },
  {
    situation: "Mietwohnung (Mieter)",
    frist: "3 Monate; die Kündigung muss bis zum 3. Werktag des Monats zugehen",
    basis: "§ 573c Abs. 1 BGB",
    law: `${LAW}/__573c.html`,
    href: "/wohnen/mietkuendigung-rechner",
    label: "Frist berechnen",
  },
  {
    situation: "Gewerbemietvertrag",
    frist: "ca. 6 bis 9 Monate zum Quartalsende; Zugang bis zum 3. Werktag des Quartals",
    basis: "§ 580a Abs. 2 BGB",
    law: `${LAW}/__580a.html`,
    href: "/wohnen/gewerbemietvertrag-kuendigen",
    label: "Gewerbemietvertrag Kündigungsfrist Rechner",
  },
  {
    situation: "Aufhebungsvertrag",
    frist: "Keine gesetzliche Frist: Das Ende wird gemeinsam vereinbart",
    basis: "Vertragsfreiheit",
    law: null,
    href: "/arbeitsrecht/aufhebungsvertrag-generator",
    label: "Aufhebungsvertrag erstellen",
  },
];

const fehler = [
  {
    titel: "Absendedatum statt Zugang",
    text: "Eine Kündigung wirkt erst, wenn sie beim Empfänger ankommt. Bei knappen Stichtagen zählt der Zugang, nicht der Poststempel. Nutzen Sie einen Boten oder ein Einwurf-Einschreiben und bewahren Sie den Nachweis auf.",
  },
  {
    titel: "Falsche Form",
    text: "Eine Kündigung des Arbeitsverhältnisses muss schriftlich und eigenhändig unterschrieben sein (§ 623 BGB). E-Mail, WhatsApp oder ein eingescanntes Schreiben genügen nicht. Auch bei der Wohnungskündigung gilt die Schriftform (§ 568 BGB), und alle Mieter im Vertrag müssen unterschreiben.",
  },
  {
    titel: "Frist falsch gerechnet",
    text: "Stichtage wie der 3. Werktag eines Monats werden schnell falsch gezählt. Samstage zählen als Werktag, Sonntage und Feiertage nicht. Ein Tag Verspätung kann einen ganzen Monat, bei Gewerberaum ein ganzes Quartal kosten.",
  },
  {
    titel: "Vertrag oder Tarifvertrag übersehen",
    text: "Die gesetzlichen Fristen sind der Standardfall. Arbeitsvertrag, Tarifvertrag oder Mietvertrag können abweichende Fristen enthalten, bei Gewerbemiete sogar sehr häufig. Prüfen Sie zuerst Ihre Unterlagen.",
  },
  {
    titel: "Keine Bestätigung eingeholt",
    text: "Bitten Sie schriftlich um eine Bestätigung des Eingangs und des Beendigungstermins, und behalten Sie eine Kopie. Bei einer Arbeitgeberkündigung lohnt sich zusätzlich die Bitte um ein qualifiziertes Zeugnis und die Abgeltung des Resturlaubs.",
  },
];

const faq = [
  {
    frage: "Sind die Rechner und Generatoren wirklich kostenlos?",
    antwort: "Ja, vollständig und ohne Registrierung. Alle Berechnungen laufen direkt in Ihrem Browser.",
  },
  {
    frage: "Ersetzen die Ergebnisse eine anwaltliche Beratung?",
    antwort:
      "Nein. Die Rechner bilden die gesetzliche Regel für den Standardfall ab und nennen die jeweilige Rechtsgrundlage. Bei komplexen Situationen, abweichenden Vertragsklauseln oder Streitfällen empfiehlt sich zusätzlich eine Beratung durch eine Fachanwältin oder einen Fachanwalt.",
  },
  {
    frage: "Werden meine eingegebenen Daten gespeichert?",
    antwort:
      "Nein. Die Berechnung und die PDF-Erstellung erfolgen in Ihrem Browser. Ihre Angaben wie Name und Adresse werden nicht an einen Server übertragen.",
  },
  {
    frage: "Reicht eine Kündigung per E-Mail oder WhatsApp?",
    antwort:
      "Beim Arbeitsverhältnis nein: Die Kündigung braucht die Schriftform mit Originalunterschrift (§ 623 BGB). Auch die Kündigung einer Mietwohnung muss schriftlich erfolgen (§ 568 BGB). Bei Gewerbemiete ist die Kündigung gesetzlich formfrei, viele Verträge verlangen aber Schriftform.",
  },
  {
    frage: "Wann ist eine Kündigung rechtzeitig?",
    antwort:
      "Maßgeblich ist der Zugang beim Empfänger, nicht das Absendedatum. Die Kündigung muss also spätestens am letzten Tag der Frist im Machtbereich des Empfängers sein, zum Beispiel im Briefkasten.",
  },
  {
    frage: "Welche Kündigungsfrist gilt bei einem Gewerbemietvertrag?",
    antwort:
      "Gesetzlich gilt die Quartalsfrist nach § 580a Abs. 2 BGB: Geht die Kündigung spätestens am 3. Werktag eines Quartals zu, endet der Vertrag zum Ende des nächsten Quartals, sonst zum Ende des übernächsten. Vertraglich vereinbarte Fristen gehen vor.",
  },
];

/* ------------------------------ tones ------------------------------ */

interface Tone {
  wrap: string;
  chip: string;
  icon: string;
  card: string;
  eyebrow: string;
  link: string;
  bar: string;
}

/** One colour per topic. All pairs are >= 4.5:1 (text) resp. >= 3:1 (UI). */
const TONES: Record<ToolGroup, Tone> = {
  arbeit: {
    wrap: "border-accent-200 bg-accent-50",
    chip: "bg-accent-700 text-white",
    icon: "bg-accent-100 text-accent-800",
    card: "hover:border-accent-600",
    eyebrow: "text-accent-800",
    link: "text-accent-800 hover:text-accent-900",
    bar: "bg-accent-600",
  },
  miete: {
    wrap: "border-blue-200 bg-blue-50",
    chip: "bg-blue-700 text-white",
    icon: "bg-blue-100 text-blue-800",
    card: "hover:border-blue-600",
    eyebrow: "text-blue-800",
    link: "text-blue-800 hover:text-blue-900",
    bar: "bg-blue-600",
  },
  gehalt: {
    wrap: "border-amber-200 bg-amber-50",
    chip: "bg-amber-700 text-white",
    icon: "bg-amber-100 text-amber-900",
    card: "hover:border-amber-600",
    eyebrow: "text-amber-900",
    link: "text-amber-900 hover:text-amber-950",
    bar: "bg-amber-600",
  },
};

/* ---------------------------- components ---------------------------- */

function ToolCard({
  href,
  title,
  text,
  icon,
  tone,
  wide,
}: {
  href: string;
  title: string;
  text: string;
  icon: ReactNode;
  tone: Tone;
  wide?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex min-h-24 flex-col rounded-2xl border border-ink-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${tone.card} ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <span className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${tone.icon}`}>{icon}</span>
      <span className="mb-1 font-semibold text-ink-900">{title}</span>
      <span className="text-sm leading-relaxed text-ink-700">{text}</span>
      <span className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${tone.link}`}>
        Öffnen
        <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

function TextLinks({ links, tone }: { links: { href: string; label: string }[]; tone: Tone }) {
  return (
    <ul className="mt-5 space-y-2 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`inline-flex items-start gap-2 py-1 font-medium underline underline-offset-2 ${tone.link}`}
          >
            <ArrowRightIcon size={14} className="mt-1 shrink-0" />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function TopicSection({
  id,
  tone,
  eyebrow,
  title,
  children,
  cards,
}: {
  id: string;
  tone: Tone;
  eyebrow: string;
  title: string;
  children: ReactNode;
  cards: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-20 grid gap-8 rounded-3xl border p-5 sm:p-8 lg:grid-cols-[2fr_3fr] lg:gap-10 lg:p-10 ${tone.wrap}`}
    >
      <div>
        <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${tone.chip}`}>
          {eyebrow}
        </span>
        <h2 id={`${id}-heading`} className="mb-3 font-serif text-2xl font-bold text-ink-900 sm:text-3xl">
          {title}
        </h2>
        <div className="space-y-3 leading-relaxed text-ink-800">{children}</div>
      </div>
      <div className="grid content-start gap-4 sm:grid-cols-2">{cards}</div>
    </section>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  center,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-8 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent-800">{eyebrow}</p>
      <h2 id={id} className="font-serif text-2xl font-bold text-ink-900 sm:text-3xl text-balance">
        {title}
      </h2>
      {lead ? <p className="mt-3 text-lg leading-relaxed text-ink-700">{lead}</p> : null}
    </div>
  );
}

function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });
}

async function loadLatestPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true, noindex: false },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        slug: true,
        title: true,
        metaDescription: true,
        excerpt: true,
        featuredImage: true,
        featuredImageAlt: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error("[HomePage] could not load blog teasers", error);
    return [];
  }
}

/* ------------------------------- page ------------------------------- */

const trust = [
  { icon: <ShieldCheckIcon size={22} />, title: "Mit Rechtsgrundlage", text: "Jedes Ergebnis nennt den Paragrafen." },
  { icon: <LockIcon size={22} />, title: "Daten bleiben bei Ihnen", text: "Berechnung und PDF laufen im Browser." },
  { icon: <CheckIcon size={22} className="text-accent-600" />, title: "Kostenlos & ohne Konto", text: "Keine Registrierung, keine Paywall." },
  { icon: <ClockIcon size={22} />, title: "Fristen mit Stichtag", text: "Werktage und Feiertage berücksichtigt." },
];

const quickStart = [
  { href: "/arbeitsrecht/kuendigungsfrist-rechner", title: "Kündigungsfrist berechnen", sub: "Arbeitsvertrag · § 622 BGB", group: "arbeit" as const, icon: <DocumentIcon size={20} className="" /> },
  { href: "/arbeitsrecht/kuendigungsschreiben-generator", title: "Kündigungsschreiben erstellen", sub: "PDF zum Ausdrucken", group: "arbeit" as const, icon: <DocumentIcon size={20} className="" /> },
  { href: "/wohnen/mietkuendigung-rechner", title: "Mietwohnung kündigen", sub: "3-Werktage-Regel · § 573c BGB", group: "miete" as const, icon: <KeyIcon size={20} className="" /> },
  { href: "/wohnen/gewerbemietvertrag-kuendigen", title: "Gewerbemiete kündigen", sub: "Quartalsfrist · § 580a BGB", group: "miete" as const, icon: <KeyIcon size={20} className="" /> },
  { href: "/arbeitsrecht/stundenlohn-rechner", title: "Stundenlohn berechnen", sub: "Mit Mindestlohn-Vergleich", group: "gehalt" as const, icon: <CoinIcon size={20} className="" /> },
];

export default async function HomePage() {
  const posts = await loadLatestPosts();

  const pageUrl = `${siteConfig.url}/`;
  const reviewed = editorial.lastReviewed && !Number.isNaN(Date.parse(editorial.lastReviewed)) ? new Date(editorial.lastReviewed) : null;
  const reviewer = editorial.reviewer.name.trim() ? editorial.reviewer : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Kündigungsfrist berechnen und Kündigungsschreiben erstellen",
        description: siteConfig.description,
        inLanguage: "de-DE",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        ...(reviewed ? { dateModified: reviewed.toISOString(), lastReviewed: reviewed.toISOString() } : {}),
        ...(reviewer
          ? {
              reviewedBy: {
                "@type": "Person",
                name: reviewer.name,
                ...(reviewer.role ? { jobTitle: reviewer.role } : {}),
                ...(reviewer.profileUrl ? { url: reviewer.profileUrl } : {}),
              },
            }
          : {}),
        mainEntity: { "@id": `${pageUrl}#tools` },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#tools`,
        name: "Rechner und Generatoren für Kündigungen",
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.title,
          url: `${siteConfig.url}${tool.href}`,
        })),
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent-900 via-accent-800 to-accent-700 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-400/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-blue-400/25 blur-3xl" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:44px_44px]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-24 pt-12 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-28 lg:pt-20">
          <div>
            <p className="mb-5 inline-flex flex-wrap items-center gap-x-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-accent-100">
              <ScaleIcon size={16} className="text-amber-300" />
              Kostenlose Werkzeuge für Kündigungen nach deutschem Recht
            </p>
            <h1 className="mb-5 font-serif text-4xl font-bold leading-[1.1] text-white text-balance sm:text-5xl lg:text-[3.4rem]">
              Kündigungsfrist berechnen und Kündigungsschreiben erstellen
            </h1>
            <p className="mb-4 max-w-xl text-lg leading-relaxed text-accent-50">
              Eine Kündigung scheitert selten am Willen, sondern an Frist und Form. Berechnen Sie den frühestmöglichen
              Termin für Arbeitsvertrag, Mietwohnung oder Gewerbemietvertrag und erstellen Sie danach ein formal
              korrektes Schreiben als PDF.
            </p>
            <p className="mb-8 max-w-xl leading-relaxed text-accent-100">
              Jedes Ergebnis nennt die Rechtsgrundlage, damit Sie nachvollziehen können, warum ein Termin gilt.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/arbeitsrecht/kuendigungsfrist-rechner"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-semibold text-ink-900 shadow-lg shadow-black/20 transition hover:bg-amber-300"
              >
                Kündigungsfrist berechnen
                <ArrowRightIcon size={18} />
              </Link>
              <Link
                href="/arbeitsrecht/kuendigungsschreiben-generator"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Kündigungsschreiben erstellen
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-accent-50">
              {["Kostenlos", "Ohne Registrierung", `${tools.length} Rechner & Generatoren`].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon size={16} className="text-amber-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside aria-labelledby="quick-heading" className="rounded-3xl bg-white p-5 text-ink-900 shadow-2xl shadow-black/30 sm:p-6">
            <h2 id="quick-heading" className="mb-1 font-serif text-xl font-bold">
              Was möchten Sie tun?
            </h2>
            <p className="mb-4 text-sm text-ink-700">Direkt zum passenden Werkzeug:</p>
            <ul className="space-y-2">
              {quickStart.map((item) => {
                const tone = TONES[item.group];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`group flex min-h-14 items-center gap-3 rounded-xl border border-ink-200 p-3 transition hover:bg-ink-50 ${tone.card}`}
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tone.icon}`}>{item.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold leading-snug">{item.title}</span>
                        <span className="block text-xs text-ink-600">{item.sub}</span>
                      </span>
                      <ArrowRightIcon size={18} className="shrink-0 text-ink-500 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </section>

      {/* Trust bar overlapping the hero */}
      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4">
        <ul className="grid grid-cols-1 gap-3 rounded-2xl border border-ink-200 bg-white p-4 shadow-xl shadow-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((item) => (
            <li key={item.title} className="flex items-start gap-3 p-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-800">
                {item.icon}
              </span>
              <span>
                <span className="block font-semibold text-ink-900">{item.title}</span>
                <span className="block text-sm text-ink-700">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot placement="home-hero-below" />
      </div>

      {/* Anchor navigation */}
      <nav aria-label="Bereiche dieser Seite" className="mx-auto mt-6 max-w-6xl px-4">
        <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 text-sm">
          {[
            ["#arbeitsvertrag", "Arbeitsvertrag"],
            ["#wohnen", "Wohnen & Gewerbe"],
            ["#gehalt", "Gehalt"],
            ["#fristen", "Fristen im Überblick"],
            ["#fehler", "Häufige Fehler"],
            ["#vertrauen", "Quellen & Qualität"],
            ["#fragen", "Fragen"],
          ].map(([href, label]) => (
            <li key={href} className="shrink-0">
              <a
                href={href}
                className="inline-flex min-h-10 items-center rounded-full border border-ink-300 bg-white px-4 font-medium text-ink-800 transition hover:border-accent-600 hover:bg-accent-50 hover:text-accent-900"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:space-y-16 sm:py-16">
        {/* Arbeitsvertrag */}
        <TopicSection
          id="arbeitsvertrag"
          tone={TONES.arbeit}
          eyebrow="Arbeitsrecht"
          title="Arbeitsvertrag kündigen"
          cards={
            <>
              <ToolCard
                href="/arbeitsrecht/kuendigungsfrist-rechner"
                title="Kündigungsfrist berechnen"
                text="Ordentlich, fristlos, in der Probezeit oder als Azubi: Ihr frühestmöglicher Termin mit Rechtsgrundlage."
                icon={<DocumentIcon size={22} className="" />}
                tone={TONES.arbeit}
              />
              <ToolCard
                href="/arbeitsrecht/kuendigungsschreiben-generator"
                title="Kündigungsschreiben erstellen"
                text="Formal korrektes PDF zum Herunterladen und Ausdrucken, mit Bitte um Eingangsbestätigung."
                icon={<DocumentIcon size={22} className="" />}
                tone={TONES.arbeit}
              />
              <ToolCard
                href="/arbeitsrecht/aufhebungsvertrag-generator"
                title="Alternative: Aufhebungsvertrag"
                text="Einvernehmliche Beendigung statt einseitiger Kündigung, inklusive Hinweis auf das Sperrzeit-Risiko beim Arbeitslosengeld."
                icon={<DocumentIcon size={22} className="" />}
                tone={TONES.arbeit}
                wide
              />
            </>
          }
        >
          <p>
            Für Arbeitnehmer gilt gesetzlich eine Frist von vier Wochen zum 15. oder zum Ende eines Kalendermonats
            (§ 622 Abs. 1 BGB), unabhängig von der Beschäftigungsdauer. Kündigt der Arbeitgeber, verlängert sich die
            Frist mit der Betriebszugehörigkeit bis auf sieben Monate zum Monatsende.
          </p>
          <p>
            In der Probezeit genügen zwei Wochen. Die Kündigung muss immer schriftlich mit Originalunterschrift
            erfolgen (§ 623 BGB).
          </p>
          <TextLinks
            tone={TONES.arbeit}
            links={[
              { href: "/arbeitsrecht/kuendigungsschreiben-muster", label: "Kündigungsschreiben Muster: Was wirklich rein muss" },
              { href: "/kuendigung-probezeit", label: "Kündigung in der Probezeit" },
              { href: "/kuendigung-minijob", label: "Kündigungsfrist beim Minijob" },
              { href: "/fristlose-kuendigung", label: "Fristlose Kündigung als Arbeitnehmer" },
              { href: "/aufhebungsvertrag-muster", label: "Aufhebungsvertrag: Worauf Sie achten sollten" },
            ]}
          />
        </TopicSection>

        {/* Wohnen & Gewerbe */}
        <TopicSection
          id="wohnen"
          tone={TONES.miete}
          eyebrow="Mietrecht"
          title="Mietwohnung und Gewerberaum kündigen"
          cards={
            <>
              <ToolCard
                href="/wohnen/mietkuendigung-rechner"
                title="Mietkündigungsfrist berechnen"
                text="Die 3-Werktage-Regel nach § 573c BGB korrekt angewendet, inklusive Wochenenden und Feiertagen."
                icon={<KeyIcon size={22} className="" />}
                tone={TONES.miete}
              />
              <ToolCard
                href="/wohnen/mietkuendigung-generator"
                title="Mietkündigung erstellen"
                text="Formal korrektes PDF für die Kündigung Ihrer Wohnung, mit vorgeschlagenem Übergabetermin."
                icon={<KeyIcon size={22} className="" />}
                tone={TONES.miete}
              />
              <ToolCard
                href="/wohnen/gewerbemietvertrag-kuendigen"
                title="Gewerbemietvertrag Kündigungsfrist Rechner"
                text="Laden, Büro, Praxis oder Lager gemietet? Stichtag und Vertragsende nach § 580a BGB berechnen, danach direkt das passende Schreiben erstellen."
                icon={<KeyIcon size={22} className="" />}
                tone={TONES.miete}
                wide
              />
            </>
          }
        >
          <p>
            Mieter einer Wohnung kündigen mit drei Monaten Frist. Entscheidend ist der Stichtag: Die Kündigung muss
            spätestens am dritten Werktag eines Monats beim Vermieter eingehen (§ 573c BGB) und schriftlich erfolgen
            (§ 568 BGB).
          </p>
          <p>
            Bei Geschäftsräumen zählt dagegen das Kalendervierteljahr (§ 580a Abs. 2 BGB): Je nach Zugangsdatum liegen
            zwischen Kündigung und Vertragsende rund sechs bis neun Monate. Da Gewerbemietverträge häufig eigene
            Fristen enthalten, geht der Vertrag dem Gesetz vor.
          </p>
          <TextLinks
            tone={TONES.miete}
            links={[
              { href: "/wohnen/mietkuendigung-muster", label: "Mietkündigung Muster: Was wirklich rein muss" },
              { href: "/blog", label: "Weitere Ratgeber im Blog" },
            ]}
          />
        </TopicSection>

        <AdSlot placement="home-mid" />

        {/* Gehalt */}
        <TopicSection
          id="gehalt"
          tone={TONES.gehalt}
          eyebrow="Gehalt"
          title="Gehalt und Überstunden prüfen"
          cards={
            <>
              <ToolCard
                href="/arbeitsrecht/stundenlohn-rechner"
                title="Stundenlohn berechnen"
                text="Monatsgehalt in Stundenlohn umrechnen, inklusive Vergleich mit dem Mindestlohn."
                icon={<CoinIcon size={22} className="" />}
                tone={TONES.gehalt}
              />
              <ToolCard
                href="/arbeitsrecht/ueberstunden-rechner"
                title="Überstunden berechnen"
                text="Die Vergütung für geleistete Überstunden ermitteln."
                icon={<CoinIcon size={22} className="" />}
                tone={TONES.gehalt}
              />
            </>
          }
        >
          <p>
            Vor einer Kündigung, einem Aufhebungsvertrag oder einer Gehaltsverhandlung lohnt ein Blick auf die Zahlen:
            Was verdiene ich pro Stunde, und wie viel sind meine geleisteten Überstunden wert? Beide Rechner sind
            kostenlos und rechnen direkt in Ihrem Browser.
          </p>
        </TopicSection>

        {/* So funktioniert's */}
        <section aria-labelledby="schritte-heading">
          <SectionHeading
            id="schritte-heading"
            eyebrow="So funktioniert es"
            title="In drei Schritten zur fristgerechten Kündigung"
            center
          />
          <ol className="grid gap-5 md:grid-cols-3">
            {[
              { n: "1", title: "Frist berechnen", text: "Datum eingeben, den frühestmöglichen Termin samt Rechtsgrundlage ablesen.", color: "bg-accent-700" },
              { n: "2", title: "Schreiben erstellen", text: "Daten eintragen, der berechnete Termin wird übernommen. Das PDF entsteht in Ihrem Browser.", color: "bg-blue-700" },
              { n: "3", title: "Fristgerecht zustellen", text: "Ausdrucken, unterschreiben und mit Zustellnachweis versenden.", color: "bg-amber-700" },
            ].map((step) => (
              <li key={step.n} className="rounded-2xl border border-ink-200 bg-white p-6 shadow-sm">
                <span className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full font-serif text-xl font-bold text-white ${step.color}`}>
                  {step.n}
                </span>
                <h3 className="mb-1 text-lg font-semibold text-ink-900">{step.title}</h3>
                <p className="leading-relaxed text-ink-700">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Fristen im Überblick */}
        <section id="fristen" aria-labelledby="fristen-heading" className="scroll-mt-20">
          <SectionHeading
            id="fristen-heading"
            eyebrow="Überblick"
            title="Gesetzliche Kündigungsfristen im Überblick"
            lead="Die wichtigsten Standardfristen auf einen Blick, mit Link zum Gesetzestext. Abweichende Regelungen in Arbeitsvertrag, Tarifvertrag oder Mietvertrag gehen vor, sofern das Gesetz sie zulässt."
          />
          <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm">
            <table className="block w-full text-left text-sm md:table">
              <caption className="sr-only">Gesetzliche Kündigungsfristen nach Situation, mit Rechtsgrundlage</caption>
              <thead className="sr-only md:table-header-group md:bg-ink-900 md:text-white">
                <tr className="md:table-row">
                  <th scope="col" className="px-4 py-3 font-semibold">Situation</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Gesetzliche Frist</th>
                  <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">Rechtsgrundlage</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Weiter</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {fristen.map((f) => (
                  <tr key={f.situation} className="block border-t border-ink-200 p-4 first:border-t-0 even:bg-ink-50 md:table-row md:p-0">
                    <th scope="row" className="block pb-1 text-base font-semibold text-ink-900 md:table-cell md:px-4 md:py-4 md:text-sm md:align-top">
                      {f.situation}
                    </th>
                    <td className="block pb-2 text-ink-800 md:table-cell md:px-4 md:py-4 md:align-top">{f.frist}</td>
                    <td className="block pb-2 text-ink-800 md:table-cell md:whitespace-nowrap md:px-4 md:py-4 md:align-top">
                      {f.law ? (
                        <a
                          href={f.law}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-accent-800 underline underline-offset-2 hover:text-accent-900"
                        >
                          {f.basis}
                          <span className="sr-only"> (Gesetzestext, öffnet in neuem Tab)</span>
                        </a>
                      ) : (
                        f.basis
                      )}
                    </td>
                    <td className="block md:table-cell md:px-4 md:py-4 md:align-top">
                      <Link href={f.href} className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-accent-800 underline underline-offset-2 hover:text-accent-900 md:min-h-0">
                        {f.label}
                        <ArrowRightIcon size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Häufige Fehler */}
        <section id="fehler" aria-labelledby="fehler-heading" className="scroll-mt-20">
          <SectionHeading
            id="fehler-heading"
            eyebrow="Typische Stolpersteine"
            title="Fünf Fehler, die eine Kündigung unwirksam oder zu spät machen"
            lead="Die meisten Probleme lassen sich vermeiden, wenn Sie Zugang, Form und Frist vor dem Versand prüfen."
          />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {fehler.map((f, i) => {
              const accent = ["border-t-accent-600", "border-t-blue-600", "border-t-amber-600"][i % 3];
              const num = ["bg-accent-100 text-accent-900", "bg-blue-100 text-blue-900", "bg-amber-100 text-amber-900"][i % 3];
              return (
                <li key={f.titel} className={`rounded-2xl border border-t-4 border-ink-200 bg-white p-6 shadow-sm ${accent}`}>
                  <span className={`mb-3 flex h-9 w-9 items-center justify-center rounded-full font-serif text-lg font-bold ${num}`}>{i + 1}</span>
                  <h3 className="mb-2 text-lg font-semibold text-ink-900">{f.titel}</h3>
                  <p className="leading-relaxed text-ink-700">{f.text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* E-E-A-T: Quellen, Methodik, Transparenz */}
        <section
          id="vertrauen"
          aria-labelledby="vertrauen-heading"
          className="scroll-mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-accent-900 to-accent-800 p-6 text-white sm:p-10"
        >
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-300">Quellen &amp; Qualität</p>
            <h2 id="vertrauen-heading" className="font-serif text-2xl font-bold text-white sm:text-3xl text-balance">
              Warum Sie den Ergebnissen vertrauen können
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-accent-50">
              Kündigungsfristen sind Rechtsfragen. Deshalb legen wir offen, woher die Regeln stammen, wie gerechnet
              wird und wo die Grenzen liegen.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <BookIcon size={22} className="" />,
                title: "Primärquellen",
                text: "Grundlage sind die Gesetze selbst: §§ 568, 573c, 580a, 622, 623 und 626 BGB. Die Tabelle oben verlinkt den Wortlaut bei gesetze-im-internet.de, dem Portal des Bundesjustizministeriums.",
              },
              {
                icon: <ScaleIcon size={22} className="" />,
                title: "Nachvollziehbare Methodik",
                text: "Jeder Rechner zeigt Stichtag, Frist und Norm an. Werktage, Wochenenden und Feiertage werden berücksichtigt, damit Sie das Ergebnis selbst prüfen können.",
              },
              {
                icon: <ShieldCheckIcon size={22} className="" />,
                title: "Klare Grenzen",
                text: "Wir bilden die gesetzliche Regel für den Standardfall ab. Abweichende Verträge, Tarifverträge und Sonderfälle erkennen die Werkzeuge nicht. Eine Rechtsberatung ersetzen sie nicht.",
              },
              {
                icon: <LockIcon size={22} className="" />,
                title: "Datenschutz by Design",
                text: "Berechnung und PDF-Erstellung laufen in Ihrem Browser. Name und Adresse verlassen Ihr Gerät nicht. Details stehen in der Datenschutzerklärung.",
              },
            ].map((pillar) => (
              <li key={pillar.title} className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-accent-800">
                  {pillar.icon}
                </span>
                <h3 className="mb-1.5 font-semibold text-white">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-accent-50">{pillar.text}</p>
              </li>
            ))}
          </ul>

          {reviewer || reviewed || editorial.about ? (
            <div className="mt-6 rounded-2xl bg-white p-5 text-ink-800 sm:p-6">
              <h3 className="mb-2 font-semibold text-ink-900">Redaktion &amp; Prüfung</h3>
              {editorial.about ? <p className="mb-2 leading-relaxed">{editorial.about}</p> : null}
              {reviewer ? (
                <p className="leading-relaxed">
                  Fachlich geprüft von{" "}
                  {reviewer.profileUrl ? (
                    <a href={reviewer.profileUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-800 underline underline-offset-2">
                      {reviewer.name}
                    </a>
                  ) : (
                    <strong>{reviewer.name}</strong>
                  )}
                  {reviewer.role ? `, ${reviewer.role}` : ""}.
                </p>
              ) : null}
              {reviewed ? (
                <p className="mt-1 text-sm text-ink-700">
                  Rechtsstand der Inhalte: <time dateTime={reviewed.toISOString().slice(0, 10)}>{formatDateDE(reviewed)}</time>
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/impressum" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 px-4 font-semibold text-white hover:bg-white/10">
              Wer betreibt diese Seite? Impressum
            </Link>
            <Link href="/kontakt" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-4 font-semibold text-ink-900 hover:bg-amber-300">
              <MailIcon size={18} className="" />
              Fehler gefunden? Schreiben Sie uns
            </Link>
          </div>
        </section>

        {/* Neu im Ratgeber */}
        {posts.length > 0 ? (
          <section id="ratgeber" aria-labelledby="ratgeber-heading" className="scroll-mt-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionHeading id="ratgeber-heading" eyebrow="Ratgeber-Blog" title="Neu im Ratgeber" />
              <Link href="/blog" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-accent-800 underline underline-offset-2 hover:text-accent-900">
                Alle Beiträge
                <ArrowRightIcon size={16} />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-accent-600 hover:shadow-md"
                >
                  {post.featuredImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      loading="lazy"
                      width={640}
                      height={335}
                      className="aspect-[1.91/1] w-full object-cover"
                    />
                  ) : (
                    <div aria-hidden="true" className="flex aspect-[1.91/1] w-full items-center justify-center bg-gradient-to-br from-accent-100 to-blue-100 text-accent-800">
                      <BookIcon size={36} className="" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <time dateTime={post.createdAt.toISOString()} className="text-xs font-medium text-ink-600">
                      {formatDateDE(post.createdAt)}
                    </time>
                    <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-ink-900 group-hover:text-accent-800">{post.title}</h3>
                    {post.excerpt || post.metaDescription ? (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-700">{post.excerpt || post.metaDescription}</p>
                    ) : null}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-800">
                      Weiterlesen
                      <ArrowRightIcon size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* FAQ */}
        <div id="fragen" className="scroll-mt-20 [&>section]:mt-0">
          <FaqSection items={faq} />
        </div>

        <AdSlot placement="home-bottom" />

        {/* Abschluss */}
        <section
          aria-labelledby="cta-heading"
          className="rounded-3xl bg-gradient-to-br from-accent-700 via-accent-800 to-accent-900 px-6 py-10 text-center text-white sm:px-10 sm:py-14"
        >
          <h2 id="cta-heading" className="mb-3 font-serif text-2xl font-bold text-white sm:text-3xl">
            Bereit für Ihre Kündigung?
          </h2>
          <p className="mx-auto mb-7 max-w-xl text-lg text-accent-50">
            Starten Sie mit der Frist, damit das Schreiben den richtigen Termin trägt.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/arbeitsrecht/kuendigungsfrist-rechner"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 font-semibold text-ink-900 hover:bg-amber-300"
            >
              Arbeitsvertrag: Frist berechnen
            </Link>
            <Link
              href="/wohnen/mietkuendigung-rechner"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Mietwohnung: Frist berechnen
            </Link>
            <Link
              href="/wohnen/gewerbemietvertrag-kuendigen"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              Gewerbemietvertrag Kündigungsfrist Rechner
            </Link>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-accent-100">
            Hinweis: Diese Seite bietet allgemeine Informationen und keine Rechtsberatung. Alle Angaben ohne Gewähr.
          </p>
        </section>
      </div>
    </div>
  );
}
