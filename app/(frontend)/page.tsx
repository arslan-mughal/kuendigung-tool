import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import type { ReactNode } from "react";
import Link from "next/link";
import { DocumentIcon, KeyIcon, CoinIcon } from "@/components/icons";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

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

const fristen = [
  {
    situation: "Arbeitnehmer kündigt",
    frist: "4 Wochen zum 15. oder zum Monatsende",
    basis: "§ 622 Abs. 1 BGB",
    href: "/arbeitsrecht/kuendigungsfrist-rechner",
    label: "Frist berechnen",
  },
  {
    situation: "Arbeitgeber kündigt",
    frist: "4 Wochen bis 7 Monate zum Monatsende, je nach Betriebszugehörigkeit",
    basis: "§ 622 Abs. 2 BGB",
    href: "/arbeitsrecht/kuendigungsfrist-rechner",
    label: "Frist berechnen",
  },
  {
    situation: "Probezeit (bis zu 6 Monate)",
    frist: "2 Wochen",
    basis: "§ 622 Abs. 3 BGB",
    href: "/kuendigung-probezeit",
    label: "Ratgeber Probezeit",
  },
  {
    situation: "Fristlose Kündigung",
    frist: "Binnen 2 Wochen, nachdem Sie vom wichtigen Grund erfahren haben",
    basis: "§ 626 BGB",
    href: "/fristlose-kuendigung",
    label: "Ratgeber fristlos",
  },
  {
    situation: "Mietwohnung (Mieter)",
    frist: "3 Monate; die Kündigung muss bis zum 3. Werktag des Monats zugehen",
    basis: "§ 573c Abs. 1 BGB",
    href: "/wohnen/mietkuendigung-rechner",
    label: "Frist berechnen",
  },
  {
    situation: "Gewerbemietvertrag",
    frist: "ca. 6 bis 9 Monate zum Quartalsende; Zugang bis zum 3. Werktag des Quartals",
    basis: "§ 580a Abs. 2 BGB",
    href: "/wohnen/gewerbemietvertrag-kuendigen",
    label: "Gewerbemietvertrag Kündigungsfrist Rechner",
  },
  {
    situation: "Aufhebungsvertrag",
    frist: "Keine gesetzliche Frist: Das Ende wird gemeinsam vereinbart",
    basis: "Vertragsfreiheit",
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
    antwort:
      "Ja, vollständig und ohne Registrierung. Alle Berechnungen laufen direkt in Ihrem Browser.",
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

function ToolCard({
  href,
  title,
  text,
  icon,
  highlight,
}: {
  href: string;
  title: string;
  text: string;
  icon: ReactNode;
  highlight?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`block rounded-xl border p-5 transition-colors ${
        highlight
          ? "border-accent-300 bg-accent-50 hover:border-accent-600"
          : "border-ink-200 bg-white hover:border-accent-300"
      }`}
    >
      <div className="mb-2">{icon}</div>
      <p className="font-semibold text-ink-900 mb-1">{title}</p>
      <p className="text-sm text-ink-600 leading-relaxed">{text}</p>
    </Link>
  );
}

function TextLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul className="mt-4 space-y-1.5 text-sm">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="text-accent-700 underline underline-offset-2 hover:text-accent-900">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink-200 bg-paper-dark">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 grid gap-10 md:grid-cols-[3fr_2fr] items-start">
          <div>
            <p className="text-sm font-medium text-accent-700 mb-3">
              Kostenlose Werkzeuge für Kündigungen nach deutschem Recht
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink-900 leading-tight mb-5 text-balance">
              Kündigungsfrist berechnen und Kündigungsschreiben erstellen
            </h1>
            <p className="text-lg text-ink-700 leading-relaxed mb-4 max-w-xl">
              Eine Kündigung scheitert selten am Willen, sondern an Frist und
              Form. Hier berechnen Sie den frühestmöglichen Termin für Ihren
              Arbeitsvertrag, Ihre Mietwohnung oder Ihren Gewerbemietvertrag
              und erstellen anschließend ein formal korrektes Schreiben als PDF.
            </p>
            <p className="text-ink-600 leading-relaxed mb-8 max-w-xl">
              Jedes Ergebnis nennt die Rechtsgrundlage, damit Sie nachvollziehen
              können, warum ein Termin gilt, und nicht nur ein Datum sehen.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/arbeitsrecht/kuendigungsfrist-rechner"
                className="rounded-lg bg-ink-900 px-5 py-3 font-medium text-white hover:bg-ink-800"
              >
                Kündigungsfrist berechnen
              </Link>
              <Link
                href="/arbeitsrecht/kuendigungsschreiben-generator"
                className="rounded-lg border border-ink-300 bg-white px-5 py-3 font-medium text-ink-800 hover:border-ink-400"
              >
                Kündigungsschreiben erstellen
              </Link>
            </div>
          </div>

          <aside
            aria-labelledby="schritte-heading"
            className="rounded-xl border border-ink-200 bg-white p-6"
          >
            <h2 id="schritte-heading" className="font-serif text-lg font-bold text-ink-900 mb-4">
              In drei Schritten zur Kündigung
            </h2>
            <ol className="space-y-4 text-sm text-ink-700">
              <li className="flex gap-3">
                <span className="font-serif text-2xl leading-none text-accent-600">1</span>
                <span>
                  <strong className="block text-ink-900">Frist berechnen</strong>
                  Datum eingeben, den frühestmöglichen Termin samt
                  Rechtsgrundlage ablesen.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-serif text-2xl leading-none text-accent-600">2</span>
                <span>
                  <strong className="block text-ink-900">Schreiben erstellen</strong>
                  Daten eintragen, der berechnete Termin wird übernommen.
                  Das PDF entsteht in Ihrem Browser.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-serif text-2xl leading-none text-accent-600">3</span>
                <span>
                  <strong className="block text-ink-900">Fristgerecht zustellen</strong>
                  Ausdrucken, unterschreiben und mit Zustellnachweis versenden.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>

      {/* Sprungmarken */}
      <nav aria-label="Bereiche dieser Seite" className="border-b border-ink-200 bg-white">
        <ul className="mx-auto max-w-6xl px-4 py-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-600">
          <li><a href="#arbeitsvertrag" className="hover:text-accent-700">Arbeitsvertrag</a></li>
          <li><a href="#wohnen" className="hover:text-accent-700">Wohnen &amp; Gewerbe</a></li>
          <li><a href="#gehalt" className="hover:text-accent-700">Gehalt</a></li>
          <li><a href="#fristen" className="hover:text-accent-700">Fristen im Überblick</a></li>
          <li><a href="#fehler" className="hover:text-accent-700">Häufige Fehler</a></li>
          <li><a href="#fragen" className="hover:text-accent-700">Fragen</a></li>
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-4 py-14 space-y-16">
        {/* Arbeitsvertrag */}
        <section id="arbeitsvertrag" className="scroll-mt-6 grid gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Arbeitsvertrag kündigen
            </h2>
            <p className="text-ink-700 leading-relaxed mb-3">
              Für Arbeitnehmer gilt gesetzlich eine Frist von vier Wochen zum
              15. oder zum Ende eines Kalendermonats (§ 622 Abs. 1 BGB),
              unabhängig von der Beschäftigungsdauer. Kündigt der Arbeitgeber,
              verlängert sich die Frist mit der Betriebszugehörigkeit bis auf
              sieben Monate zum Monatsende.
            </p>
            <p className="text-ink-700 leading-relaxed">
              In der Probezeit genügen zwei Wochen. Die Kündigung muss immer
              schriftlich mit Originalunterschrift erfolgen (§ 623 BGB).
            </p>
            <TextLinks
              links={[
                { href: "/arbeitsrecht/kuendigungsschreiben-muster", label: "Kündigungsschreiben Muster: Was wirklich rein muss" },
                { href: "/kuendigung-probezeit", label: "Kündigung in der Probezeit" },
                { href: "/kuendigung-minijob", label: "Kündigungsfrist beim Minijob" },
                { href: "/fristlose-kuendigung", label: "Fristlose Kündigung als Arbeitnehmer" },
                { href: "/aufhebungsvertrag-muster", label: "Aufhebungsvertrag: Worauf Sie achten sollten" },
              ]}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 content-start">
            <ToolCard
              href="/arbeitsrecht/kuendigungsfrist-rechner"
              title="Kündigungsfrist berechnen"
              text="Ordentlich, fristlos, in der Probezeit oder als Azubi: Ihr frühestmöglicher Termin mit Rechtsgrundlage."
              icon={<DocumentIcon />}
            />
            <ToolCard
              href="/arbeitsrecht/kuendigungsschreiben-generator"
              title="Kündigungsschreiben erstellen"
              text="Formal korrektes PDF zum Herunterladen und Ausdrucken, mit Bitte um Eingangsbestätigung."
              icon={<DocumentIcon />}
            />
            <div className="sm:col-span-2">
              <ToolCard
                href="/arbeitsrecht/aufhebungsvertrag-generator"
                title="Alternative: Aufhebungsvertrag"
                text="Einvernehmliche Beendigung statt einseitiger Kündigung, inklusive Hinweis auf das Sperrzeit-Risiko beim Arbeitslosengeld."
                icon={<DocumentIcon />}
              />
            </div>
          </div>
        </section>

        {/* Wohnen & Gewerbe */}
        <section id="wohnen" className="scroll-mt-6 grid gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Mietwohnung und Gewerberaum kündigen
            </h2>
            <p className="text-ink-700 leading-relaxed mb-3">
              Mieter einer Wohnung kündigen mit drei Monaten Frist. Entscheidend
              ist der Stichtag: Die Kündigung muss spätestens am dritten
              Werktag eines Monats beim Vermieter eingehen (§ 573c BGB) und
              schriftlich erfolgen (§ 568 BGB).
            </p>
            <p className="text-ink-700 leading-relaxed">
              Bei Geschäftsräumen zählt dagegen das Kalendervierteljahr
              (§ 580a Abs. 2 BGB): Je nach Zugangsdatum liegen zwischen
              Kündigung und Vertragsende rund sechs bis neun Monate. Da
              Gewerbemietverträge häufig eigene Fristen enthalten, geht der
              Vertrag dem Gesetz vor.
            </p>
            <TextLinks
              links={[
                { href: "/wohnen/mietkuendigung-muster", label: "Mietkündigung Muster: Was wirklich rein muss" },
                { href: "/blog", label: "Weitere Ratgeber im Blog" },
              ]}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 content-start">
            <ToolCard
              href="/wohnen/mietkuendigung-rechner"
              title="Mietkündigungsfrist berechnen"
              text="Die 3-Werktage-Regel nach § 573c BGB korrekt angewendet, inklusive Wochenenden und Feiertagen."
              icon={<KeyIcon />}
            />
            <ToolCard
              href="/wohnen/mietkuendigung-generator"
              title="Mietkündigung erstellen"
              text="Formal korrektes PDF für die Kündigung Ihrer Wohnung, mit vorgeschlagenem Übergabetermin."
              icon={<KeyIcon />}
            />
            <div className="sm:col-span-2">
              <ToolCard
                href="/wohnen/gewerbemietvertrag-kuendigen"
                title="Gewerbemietvertrag Kündigungsfrist Rechner"
                text="Laden, Büro, Praxis oder Lager gemietet? Stichtag und Vertragsende nach § 580a BGB berechnen, danach direkt das passende Schreiben erstellen."
                icon={<KeyIcon />}
                highlight
              />
            </div>
          </div>
        </section>

        {/* Gehalt */}
        <section id="gehalt" className="scroll-mt-6 grid gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Gehalt und Überstunden prüfen
            </h2>
            <p className="text-ink-700 leading-relaxed">
              Vor einer Kündigung, einem Aufhebungsvertrag oder einer
              Gehaltsverhandlung lohnt ein Blick auf die Zahlen: Was verdiene
              ich pro Stunde, und wie viel sind meine geleisteten Überstunden
              wert? Beide Rechner sind kostenlos und rechnen direkt in Ihrem
              Browser.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 content-start">
            <ToolCard
              href="/arbeitsrecht/stundenlohn-rechner"
              title="Stundenlohn berechnen"
              text="Monatsgehalt in Stundenlohn umrechnen, inklusive Vergleich mit dem Mindestlohn."
              icon={<CoinIcon />}
            />
            <ToolCard
              href="/arbeitsrecht/ueberstunden-rechner"
              title="Überstunden berechnen"
              text="Die Vergütung für geleistete Überstunden ermitteln."
              icon={<CoinIcon />}
            />
          </div>
        </section>

        {/* Fristen im Überblick */}
        <section id="fristen" className="scroll-mt-6">
          <h2 className="font-serif text-2xl font-bold text-ink-900 mb-2">
            Gesetzliche Kündigungsfristen im Überblick
          </h2>
          <p className="text-ink-600 mb-5 max-w-2xl">
            Die wichtigsten Standardfristen auf einen Blick. Abweichende
            Regelungen in Arbeitsvertrag, Tarifvertrag oder Mietvertrag gehen
            vor, sofern das Gesetz sie zulässt.
          </p>
          <div className="overflow-x-auto rounded-xl border border-ink-200 bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Gesetzliche Kündigungsfristen nach Situation, mit Rechtsgrundlage
              </caption>
              <thead className="bg-ink-50 text-ink-900">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Situation</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Gesetzliche Frist</th>
                  <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">Rechtsgrundlage</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Weiter</th>
                </tr>
              </thead>
              <tbody>
                {fristen.map((f) => (
                  <tr key={f.situation} className="border-t border-ink-200 align-top">
                    <th scope="row" className="px-4 py-3 font-medium text-ink-900">{f.situation}</th>
                    <td className="px-4 py-3 text-ink-700">{f.frist}</td>
                    <td className="px-4 py-3 text-ink-700 whitespace-nowrap">{f.basis}</td>
                    <td className="px-4 py-3">
                      <Link href={f.href} className="text-accent-700 underline underline-offset-2 hover:text-accent-900">
                        {f.label}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Häufige Fehler */}
        <section id="fehler" className="scroll-mt-6">
          <h2 className="font-serif text-2xl font-bold text-ink-900 mb-2">
            Fünf Fehler, die eine Kündigung unwirksam oder zu spät machen
          </h2>
          <p className="text-ink-600 mb-6 max-w-2xl">
            Die meisten Probleme lassen sich vermeiden, wenn Sie Zugang, Form
            und Frist vor dem Versand prüfen.
          </p>
          <ol className="grid gap-5 md:grid-cols-2">
            {fehler.map((f, i) => (
              <li key={f.titel} className="rounded-xl border border-ink-200 bg-white p-5">
                <p className="font-serif text-2xl leading-none text-accent-600 mb-2">{i + 1}</p>
                <h3 className="font-semibold text-ink-900 mb-1">{f.titel}</h3>
                <p className="text-sm text-ink-700 leading-relaxed">{f.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Datenschutz & Hinweis */}
        <section aria-labelledby="vertrauen-heading" className="rounded-xl border border-ink-200 bg-paper-dark p-6 md:p-8">
          <h2 id="vertrauen-heading" className="font-serif text-xl font-bold text-ink-900 mb-3">
            Kostenlos, ohne Konto und mit Ihren Daten bei Ihnen
          </h2>
          <div className="grid gap-6 md:grid-cols-2 text-sm text-ink-700 leading-relaxed">
            <p>
              Alle Rechner und Generatoren sind kostenlos und kommen ohne
              Registrierung aus. Berechnung und PDF-Erstellung laufen in Ihrem
              Browser, Ihre Angaben wie Name und Adresse werden nicht an einen
              Server übertragen.
            </p>
            <p>
              Die Werkzeuge bilden die gesetzliche Regel für den Standardfall
              ab und ersetzen keine Rechtsberatung. Bei Tarifverträgen,
              abweichenden Vertragsklauseln oder Streit mit der Gegenseite
              holen Sie sich Rat bei einer Fachanwältin oder einem Fachanwalt.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <div id="fragen" className="scroll-mt-6 [&>section]:mt-0">
          <FaqSection items={faq} />
        </div>

        {/* Abschluss */}
        <section className="border-t border-ink-200 pt-10 text-center">
          <h2 className="font-serif text-2xl font-bold text-ink-900 mb-3">
            Bereit für Ihre Kündigung?
          </h2>
          <p className="text-ink-600 max-w-xl mx-auto mb-6">
            Starten Sie mit der Frist, damit das Schreiben den richtigen Termin
            trägt.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/arbeitsrecht/kuendigungsfrist-rechner"
              className="rounded-lg bg-ink-900 px-5 py-3 font-medium text-white hover:bg-ink-800"
            >
              Arbeitsvertrag: Frist berechnen
            </Link>
            <Link
              href="/wohnen/mietkuendigung-rechner"
              className="rounded-lg border border-ink-300 bg-white px-5 py-3 font-medium text-ink-800 hover:border-ink-400"
            >
              Mietwohnung: Frist berechnen
            </Link>
            <Link
              href="/wohnen/gewerbemietvertrag-kuendigen"
              className="rounded-lg border border-ink-300 bg-white px-5 py-3 font-medium text-ink-800 hover:border-ink-400"
            >
              Gewerbemietvertrag Kündigungsfrist Rechner
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
