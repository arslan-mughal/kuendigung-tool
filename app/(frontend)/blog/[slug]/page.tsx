import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";
import ToolCta from "@/components/ToolCta";
import PageShell from "@/components/PageShell";
import ArticleToc from "@/components/ArticleToc";
import SmartImage from "@/components/SmartImage";
import { addHeadingIds } from "@/lib/toc";

/** Thematisch passendes Tool je Artikel (Slug → CTA unter dem Beitrag). */
const relatedTools: Record<string, { href: string; title: string; description: string }> = {
  "gewerbemietvertrag-kuendigungsfrist": {
    href: "/gewerbe/gewerbemietkuendigungsfrist-rechner",
    title: "Gewerbemietvertrag Kündigungsfrist Rechner",
    description:
      "Zugangsdatum eingeben und sofort Stichtag, Vertragsende und Fristwahrung nach § 580a BGB sehen — kostenlos.",
  },
};

function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

async function getPost(slug: string) {
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return null;
  return post;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const seoTitle = post.metaTitle.trim() || post.title;
  const description = post.metaDescription || post.excerpt || undefined;
  const canonical = post.canonicalUrl || `/blog/${post.slug}`;
  const image = post.featuredImage
    ? [{ url: post.featuredImage, alt: post.featuredImageAlt || post.title }]
    : undefined;

  return {
    title: post.metaTitle.trim() ? { absolute: post.metaTitle.trim() } : post.title,
    description,
    alternates: { canonical },
    robots: post.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title: seoTitle,
      description,
      url: `/blog/${post.slug}`,
      locale: "de_DE",
      publishedTime: post.createdAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      images: image,
    },
    twitter: image ? { card: "summary_large_image", title: seoTitle, description, images: [post.featuredImage] } : undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { html, toc } = addHeadingIds(await marked.parse(post.contentMarkdown));

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const publisher = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription || post.excerpt || undefined,
        image: post.featuredImage
          ? [post.featuredImage.startsWith("/") ? `${siteConfig.url}${post.featuredImage}` : post.featuredImage]
          : undefined,
        inLanguage: "de-DE",
        datePublished: post.createdAt.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        url,
        mainEntityOfPage: url,
        author: publisher,
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Ratgeber-Blog", item: `${siteConfig.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  const relatedTool = relatedTools[post.slug];

  return (
    <PageShell
      adScope="blog"
      readingProgress
      eyebrow={`Ratgeber · ${formatDateDE(post.createdAt)}`}
      title={post.title}
      lead={post.metaDescription || post.excerpt || undefined}
      aside={
        <>
          {relatedTool && (
            <div className="hidden lg:block">
              <ToolCta
                href={relatedTool.href}
                title={relatedTool.title}
                description={relatedTool.description}
              />
            </div>
          )}
          <div className="hidden lg:block">
            <ArticleToc items={toc} />
          </div>
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {post.featuredImage ? (
        <SmartImage
          src={post.featuredImage}
          alt={post.featuredImageAlt || post.title}
          width={1200}
          height={628}
          sizes="(max-width: 1024px) 100vw, 768px"
          className="mb-8 aspect-[1.91/1] w-full rounded-xl border border-ink-200 object-cover"
        />
      ) : null}
      <div className="mb-8 lg:hidden">
        <ArticleToc items={toc} />
      </div>
      <div
        className="prose prose-slate max-w-none lg:prose-lg prose-a:text-accent-700 prose-headings:text-ink-900 prose-blockquote:border-accent-300 prose-blockquote:bg-accent-50 prose-blockquote:py-1 prose-blockquote:not-italic"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {relatedTool && (
        <div className="mt-10 lg:hidden">
          <ToolCta
            href={relatedTool.href}
            title={relatedTool.title}
            description={relatedTool.description}
          />
        </div>
      )}
    </PageShell>
  );
}
