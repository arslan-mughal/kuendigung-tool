import Link from "next/link";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { analyzeSeo } from "@/lib/seo-analysis";
import { Icon } from "@/components/admin/icons";
import { PillLinks } from "@/components/admin/PillTabs";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { Badge, Card, EmptyState, PageContainer, PageHeader, buttonClass, formatDateDE, scoreTone } from "@/components/admin/ui";
import { deletePostForm, togglePublishForm } from "./actions";

const FILTERS = ["all", "published", "draft"] as const;
type Filter = (typeof FILTERS)[number];

function href(filter: Filter, q: string): string {
  const params = new URLSearchParams();
  if (filter !== "all") params.set("filter", filter);
  if (q) params.set("q", q);
  const query = params.toString();
  return `/admin/blog${query ? `?${query}` : ""}`;
}

export default async function AdminBlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; q?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const filter: Filter = FILTERS.find((f) => f === params.filter) ?? "all";
  const q = (params.q ?? "").trim().slice(0, 100);

  const where: Prisma.BlogPostWhereInput = {
    ...(filter === "published" ? { published: true } : filter === "draft" ? { published: false } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
            { focusKeyword: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [posts, total, published] = await Promise.all([
    prisma.blogPost.findMany({ where, orderBy: { updatedAt: "desc" } }),
    prisma.blogPost.count(),
    prisma.blogPost.count({ where: { published: true } }),
  ]);

  const rows = posts.map((post) => ({
    post,
    report: analyzeSeo({
      title: post.title,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
      slug: post.slug,
      focusKeyword: post.focusKeyword,
      markdown: post.contentMarkdown,
      featuredImage: post.featuredImage,
      featuredImageAlt: post.featuredImageAlt,
    }),
  }));

  return (
    <PageContainer>
      <PageHeader
        title="Blog"
        description="Beiträge schreiben, optimieren und veröffentlichen."
        actions={
          <>
            <Link href="/admin/media" className={buttonClass("secondary")}>
              <Icon name="image" size={16} />
              Medien
            </Link>
            <Link href="/admin/blog/new" className={buttonClass("primary")}>
              <Icon name="plus" size={16} />
              Neuer Beitrag
            </Link>
          </>
        }
      />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <PillLinks
          label="Beiträge filtern"
          items={[
            { href: href("all", q), label: "Alle", count: total, active: filter === "all" },
            { href: href("published", q), label: "Veröffentlicht", count: published, active: filter === "published" },
            { href: href("draft", q), label: "Entwürfe", count: total - published, active: filter === "draft" },
          ]}
        />
        <form action="/admin/blog" method="get" role="search" className="relative w-full lg:w-72">
          {filter !== "all" ? <input type="hidden" name="filter" value={filter} /> : null}
          <label htmlFor="blog-search" className="sr-only">
            Beiträge durchsuchen
          </label>
          <Icon name="search" size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            id="blog-search"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Titel, Slug oder Keyword…"
            className="w-full rounded-full border border-ink-300 bg-white py-2 pl-10 pr-4 text-sm placeholder:text-ink-400 focus:border-accent-600"
          />
        </form>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon="file-text"
          title={q || filter !== "all" ? "Keine Beiträge gefunden" : "Noch keine Beiträge"}
          description="Schreibe deinen ersten Beitrag mit Live-SEO-Analyse."
          action={
            <Link href="/admin/blog/new" className={buttonClass("primary")}>
              <Icon name="plus" size={16} />
              Neuer Beitrag
            </Link>
          }
        />
      ) : (
        <Card padded={false} className="overflow-hidden">
          <ul className="divide-y divide-ink-100">
            {rows.map(({ post, report }) => {
              const tone = scoreTone(report.score);
              return (
                <li key={post.id} className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-ink-100">
                    {post.featuredImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.featuredImage} alt="" loading="lazy" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-ink-300">
                        <Icon name="image" size={22} />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <Link href={`/admin/blog/${post.id}/edit`} className="block truncate font-semibold text-ink-900 hover:text-accent-700">
                      {post.title}
                    </Link>
                    <p className="truncate font-mono text-xs text-ink-500">/blog/{post.slug}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Badge tone={post.published ? "green" : "amber"} dot>
                        {post.published ? "Veröffentlicht" : "Entwurf"}
                      </Badge>
                      {post.noindex ? <Badge tone="red">noindex</Badge> : null}
                      <Badge tone={tone.badge}>SEO {report.score}</Badge>
                      {post.focusKeyword ? <Badge tone="neutral">{post.focusKeyword}</Badge> : null}
                      <span className="text-xs text-ink-400">Aktualisiert {formatDateDE(post.updatedAt)}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Link href={`/admin/blog/${post.id}/edit`} className={buttonClass("secondary", "sm")}>
                      <Icon name="edit" size={14} />
                      Bearbeiten
                    </Link>
                    <form action={togglePublishForm}>
                      <input type="hidden" name="id" value={post.id} />
                      <button type="submit" className={buttonClass("ghost", "sm")}>
                        {post.published ? "Zurückziehen" : "Veröffentlichen"}
                      </button>
                    </form>
                    <ConfirmDialog
                      action={deletePostForm}
                      triggerLabel="Löschen"
                      triggerIcon="trash"
                      iconOnly
                      title="Beitrag löschen?"
                      description={`„${post.title}“ wird endgültig gelöscht.`}
                      confirmLabel="Endgültig löschen"
                    >
                      <input type="hidden" name="id" value={post.id} />
                    </ConfirmDialog>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
    </PageContainer>
  );
}
