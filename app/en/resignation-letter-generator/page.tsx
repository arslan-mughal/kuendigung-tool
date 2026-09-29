import type { Metadata } from "next";
import { Suspense } from "react";
import ResignationLetterForm from "@/components/en/ResignationLetterForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "German Resignation Letter Generator — free PDF",
  description:
    "Generate a correctly formatted German resignation letter as a PDF — free, with an English form to guide you through it.",
  alternates: {
    canonical: "/en/resignation-letter-generator",
    languages: {
      de: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
      en: `${siteConfig.url}/en/resignation-letter-generator`,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "German Resignation Letter Generator",
  url: `${siteConfig.url}/en/resignation-letter-generator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description: "Generates a correctly formatted German resignation letter as a PDF.",
};

const faq = [
  {
    frage: "Why is the letter itself in German?",
    antwort:
      "Because it's a legal document going to your German employer — an English resignation letter isn't the standard, and German law (§ 623 BGB) requires the termination to be a signed physical document regardless of language. The form you fill in is in English; the output is a correctly formatted German letter.",
  },
  {
    frage: "Is a PDF I print and sign legally valid?",
    antwort:
      "Yes, once printed and signed by hand — § 623 BGB requires written form with a handwritten signature. Email, WhatsApp, or any digital-only submission is not legally valid for a German termination.",
  },
  {
    frage: "Do I need to state a reason for resigning?",
    antwort:
      "No. Ordinary resignation by an employee doesn't require a reason under German law, so the generator doesn't ask for one.",
  },
];

export default function ResignationLetterGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-ink-900 mb-2">
        Resignation Letter Generator
      </h1>
      <p className="text-ink-600 mb-8">
        Fill in the form and download your correctly formatted German
        resignation letter as a PDF.
      </p>
      <Suspense fallback={<p className="text-ink-500">Loading…</p>}>
        <ResignationLetterForm />
      </Suspense>

      <div className="mt-12 max-w-2xl space-y-4 text-sm text-ink-700">
        <h2 className="text-lg font-semibold text-ink-900">
          Before you send it
        </h2>
        <p>
          Not sure which date to put as your termination date? Use the{" "}
          <a href="/en/notice-period-calculator" className="text-accent-700 underline">
            Notice Period Calculator
          </a>{" "}
          first — its result links straight back into this form.
        </p>
      </div>

      <FaqSection items={faq} />
    </div>
  );
}
