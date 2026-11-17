import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { Suspense } from "react";
import ResignationLetterForm from "@/components/en/ResignationLetterForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";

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
  {
    frage: "How long is the statutory notice period in Germany?",
    antwort:
      "Under § 622 BGB the statutory minimum is 4 weeks to the 15th or the end of a calendar month. During the probation period (Probezeit) it is usually 2 weeks. Your contract may set a longer period — check it before you pick a date, or use the Notice Period Calculator to work it out.",
  },
  {
    frage: "What about my remaining vacation days?",
    antwort:
      "Take them during your notice period if you can — that is the default under German law. Only vacation you cannot take before your last day is paid out (Abgeltung). Agree the plan with your employer early so no days are lost.",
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
      path="/en/resignation-letter-generator"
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

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          Your notice period in Germany
        </h2>
        <p>
          The statutory minimum notice period for employees is 4 weeks
          to the 15th or the end of a calendar month (§ 622 BGB). During
          your probation period (Probezeit) it is usually 2 weeks. Your
          contract or collective agreement (Tarifvertrag) may set a
          longer period — and the longer period is the one that counts.
          The date in your letter must match that period exactly: a
          termination date one day too early is invalid, and your
          employer can reject it. If you are unsure, calculate the date
          first and let the result flow into this form.
        </p>

        <h2 className="text-lg font-semibold text-ink-900 pt-2">
          What happens after you hand it in
        </h2>
        <p>
          Print the letter, sign it by hand and give the original to
          your employer — or send it by registered post
          (Einschreiben) so you can prove it arrived. Email alone is
          not legally valid for a German termination. Your employer
          should confirm receipt in writing; keep that confirmation.
          Remaining vacation (Resturlaub) is normally taken during the
          notice period, and only days you cannot take are paid out.
          You also have a right to a written reference letter
          (Arbeitszeugnis) — ask for it in good time, ideally in the
          resignation letter itself or soon after.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
