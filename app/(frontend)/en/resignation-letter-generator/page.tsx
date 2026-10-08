import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { Suspense } from "react";
import ResignationLetterForm from "@/components/en/ResignationLetterForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";
import ToolSidebar from "@/components/ToolSidebar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/en/resignation-letter-generator", {
    alternates: {
      canonical: "/en/resignation-letter-generator",
      languages: {
        de: `${siteConfig.url}/arbeitsrecht/kuendigungsschreiben-generator`,
        en: `${siteConfig.url}/en/resignation-letter-generator`,
      },
    },
  });
}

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
    <PageShell
      title="Resignation Letter Generator"
      lead={
        <>
          Fill in the form and download your correctly formatted German
        resignation letter as a PDF.
        </>
      }
      aside={<ToolSidebar current="/en/resignation-letter-generator" lang="en" />}
      tool={
      <Suspense fallback={<p className="text-ink-500">Loading…</p>}>
        <ResignationLetterForm />
      </Suspense>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-prose">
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
    </PageShell>
  );
}
