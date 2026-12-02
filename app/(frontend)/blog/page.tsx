import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SmartImage from "@/components/SmartImage";
import { tools } from "@/lib/tools";
import { prisma } from "@/lib/prisma";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/blog", {
    alternates: { canonical: "/blog" },
  });
}

function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

const shortcutHrefs = [
  "/arbeitsrecht/kuendigungsfrist-rechner",
  "/arbeitsrecht/kuendigungsschreiben-generator",
  "/wohnen/mietkuendigung-rechner",
  "/wohnen/mietkuendigung-generator",
  "/gewerbe/gewerbemietkuendigungsfrist-rechner",
  "/arbeitsrecht/stundenlohn-rechner",
  "/arbeitsrecht/abfindungsrechner",
  "/arbeitsrecht/resturlaubsrechner",
  "/arbeitsrecht/urlaubsabgeltung-rechner",
];

export default async function BlogListPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });
  const shortcuts = tools.filter((t) => shortcutHrefs.includes(t.href));

  return (
    <PageShell
      adScope="blog"
      eyebrow="Ratgeber"
      title="Ratgeber-Blog"
      lead="Verständliche Erklärungen zu Kündigungsfristen, Formvorschriften und Mustern, jeweils mit Rechtsgrundlage."
      tool={
        <div className="space-y-14">
          {posts.length === 0 ? (
            <p className="text-ink-500">Noch keine Beiträge.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className={`group flex flex-col rounded-xl border border-ink-200 bg-white p-6 transition-colors hover:border-accent-400 ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  {post.featuredImage && (
                    <SmartImage
                      src={post.featuredImage}
                      alt={post.featuredImageAlt || post.title}
                      width={800}
                      height={419}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="-mx-6 -mt-6 mb-4 aspect-[1.91/1] w-[calc(100%+3rem)] max-w-none rounded-t-xl object-cover"
                    />
                  )}
                  <p className="text-xs font-medium text-ink-500">{formatDateDE(post.createdAt)}</p>
                  <h2
                    className={`mt-2 font-serif font-bold leading-snug text-ink-900 group-hover:text-accent-700 ${
                      i === 0 ? "text-2xl" : "text-xl"
                    }`}
                  >
                    {post.title}
                  </h2>
                  {(post.excerpt || post.metaDescription) && (
                    <p className="mt-3 line-clamp-3 leading-relaxed text-ink-600">
                      {post.excerpt || post.metaDescription}
                    </p>
                  )}
                  <span className="mt-4 pt-1 text-sm font-medium text-accent-700">Weiterlesen →</span>
                </Link>
              ))}
            </div>
          )}

          <section aria-labelledby="shortcut-heading">
            <h2 id="shortcut-heading" className="font-serif text-2xl font-bold text-ink-900 mb-5">
              Direkt zum Werkzeug
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shortcuts.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="block rounded-xl border border-ink-200 bg-paper-dark p-5 transition-colors hover:border-accent-300"
                >
                  <p className="font-semibold text-ink-900">{t.title}</p>
                  <p className="mt-1 text-sm text-ink-600">{t.text}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      }
    />
  );
}
