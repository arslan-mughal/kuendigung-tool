import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getStaticPageOverride } from "@/lib/static-page-settings";
import { Suspense } from "react";
import Link from "next/link";
import MietkuendigungsschreibenForm from "@/components/MietkuendigungsschreibenForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

export async function generateMetadata(): Promise<Metadata> {
  const override = await getStaticPageOverride("/wohnen/mietkuendigung-generator");
  return buildPageMetadata("/wohnen/mietkuendigung-generator", {
    title: {
      absolute:
        override?.metaTitle?.trim() ||
        "Mietkündigung erstellen – kostenlose Vorlage (PDF, 2026)",
    },
    description:
      override?.metaDescription?.trim() ||
      "Mietkündigung kostenlos erstellen: korrekte Frist nach § 573c BGB, DIN-5008-PDF sofort zum Ausdrucken. Ohne Anmeldung, 100 % in Ihrem Browser – kein Konto nötig.",
    alternates: { canonical: "/wohnen/mietkuendigung-generator" },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mietkündigungsschreiben-Generator",
  url: `${siteConfig.url}/wohnen/mietkuendigung-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Erstellt eine formal korrekte Mietkündigung als PDF im DIN 5008-Format.",
};

const faq = [
  {
    frage: "Reicht eine Kündigung per E-Mail an den Vermieter?",
    antwort:
      "Nein. § 568 Abs. 1 BGB verlangt Schriftform mit eigenhändiger Unterschrift — genau wie bei der Arbeitskündigung.",
  },
  {
    frage: "Was, wenn wir zu zweit im Mietvertrag stehen?",
    antwort:
      "Dann müssen beide Mieter das Kündigungsschreiben unterschreiben. Eine Kündigung nur einer Person reicht rechtlich nicht aus.",
  },
  {
    frage: "Wie lang ist die Kündigungsfrist als Mieter?",
    antwort:
      "Immer 3 Monate zum Monatsende (§ 573c BGB) — unabhängig davon, ob Sie ein Jahr oder 20 Jahre in der Wohnung leben. Die Wohndauer verlängert Ihre Frist nicht. Für den Vermieter ist die Frist dagegen gestaffelt: 3 Monate bis 5 Jahre Wohndauer, 6 Monate von 5 bis 8 Jahren, 9 Monate ab 8 Jahren.",
  },
  {
    frage: "Bis wann muss die Kündigung beim Vermieter sein?",
    antwort:
      "Spätestens am 3. Werktag des Monats — Samstage zählen als Werktag, nur Sonn- und Feiertage nicht. Geht die Kündigung später zu, verschiebt sich der Kündigungstermin um einen ganzen Monat. Der Unterschied zwischen dem 3. und 4. Werktag kann Sie also einen kompletten Monat Miete kosten.",
  },
  {
    frage: "Kann der Vermieter die Wohnung ohne Grund kündigen?",
    antwort:
      "Nein. Anders als der Mieter braucht der Vermieter für eine ordentliche Kündigung ein berechtigtes Interesse nach § 573 BGB — typischerweise Eigenbedarf oder die Hinderung einer angemessenen wirtschaftlichen Verwertung. Eine grundlose ordentliche Kündigung ist unwirksam.",
  },
];

export default function MietkuendigungsschreibenGeneratorPage() {
  return (
    <PageShell
      title="Mietkündigung erstellen"
      lead={
        <>
          Füllen Sie das Formular aus und laden Sie Ihre fertige,
        rechtssicher formatierte Mietkündigung als PDF herunter.
        </>
      }
      path="/wohnen/mietkuendigung-generator"
      tool={
      <Suspense fallback={<p className="text-ink-500">Lädt…</p>}>
        <MietkuendigungsschreibenForm />
      </Suspense>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          Vor dem Absenden prüfen
        </h2>
        <p>
          Berechnen Sie zuerst Ihren korrekten Termin mit dem{" "}
          <Link href="/wohnen/mietkuendigung-rechner" className="text-accent-700 underline">
            Mietkündigungsfristrechner
          </Link>{" "}
          — ein falsches Datum kann Ihre Kündigung um einen ganzen Monat
          verzögern. Für Geschäftsräume nutzen Sie stattdessen den{" "}
          <Link href="/gewerbe/gewerbemietkuendigungsfrist-rechner" className="text-accent-700 underline">
            Gewerbemietvertrag Kündigungsfrist Rechner
          </Link>
          , der Sie mit dem berechneten Termin zurück zu diesem Formular führt.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Die Kündigungsfrist als Mieter
        </h2>
        <p>
          Als Mieter kündigen Sie immer mit 3 Monaten zum Monatsende
          (§ 573c BGB) — egal, ob Sie ein Jahr oder 20 Jahre in der
          Wohnung leben. Entscheidend ist nicht das Datum, an dem Sie
          den Brief schreiben, sondern der Zugang beim Vermieter: Die
          Kündigung muss spätestens am 3. Werktag eines Monats zugehen,
          damit sie zum Ende des übernächsten Monats wirkt. Samstage
          zählen dabei als Werktag, nur Sonn- und Feiertage nicht. Geht
          die Kündigung erst am 4. Werktag zu, verschiebt sich der
          Termin um einen ganzen Monat — versenden Sie den Brief also
          lieber ein paar Tage früher und bewahren Sie den
          Versandnachweis auf.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Schriftform und Unterschriften
        </h2>
        <p>
          Eine Mietkündigung braucht die Schriftform (§ 568 BGB): Der
          Brief muss ausgedruckt und eigenhändig unterschrieben sein —
          eine Kündigung per E-Mail, WhatsApp oder SMS ist unwirksam.
          Stehen zwei Personen im Mietvertrag, müssen beide
          unterschreiben; eine Kündigung nur einer Person reicht
          rechtlich nicht aus. Schicken Sie das Schreiben am besten per
          Einwurf-Einschreiben, damit Sie den Zugang nachweisen können,
          und bewahren Sie eine Kopie mit dem Einlieferungsbeleg auf.
          Der Generator erzeugt ein formal korrektes Schreiben im
          DIN-5008-Format — Sie müssen es nur noch ausdrucken,
          unterschreiben und versenden.
        </p>
      </div>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Mietkündigung: Vorlage richtig verwenden
        </h2>
        <p>
          Die Vorlage ist nur der Text. Wirksam wird die Mietkündigung erst
          durch Ausdruck, eigenhändige Unterschrift aller Mieter und
          rechtzeitigen Zugang beim Vermieter. Wenn Sie den Wortlaut erst
          prüfen möchten, finden Sie Aufbau und Checkliste im{" "}
          <Link href="/wohnen/mietkuendigung-muster" className="text-accent-700 underline">
            Mietkündigung Muster
          </Link>
          . Bei Zeitmietvertrag oder Kündigungsausschluss sollten Sie vor dem
          Versand klären, ob eine ordentliche Kündigung zum gewünschten Datum
          überhaupt möglich ist.
        </p>

      <FaqSection items={faq} />
    </PageShell>
  );
}
