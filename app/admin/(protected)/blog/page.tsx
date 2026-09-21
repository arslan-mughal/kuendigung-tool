import Link from "next/link";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { deletePost, togglePublish } from "./actions";

export default async function AdminBlogListPage() {
  await requireAdmin();
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="px-8 py-10 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-ink-900">Blog-Beiträge</h1>
        <Link
          href="/admin/blog/new"
          className="rounded-lg bg-accent-600 px-4 py-2 text-sm font-medium text-white hover:bg-accent-700"
        >
          Neuer Beitrag
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-ink-500">Noch keine Beiträge.</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl border border-ink-200 bg-white p-4 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="font-medium text-ink-900 truncate">
                  {post.title}
                </p>
                <p className="text-xs text-ink-500">
                  /{post.slug} —{" "}
                  {post.published ? (
                    <span className="text-green-700">veröffentlicht</span>
                  ) : (
                    <span className="text-amber-700">Entwurf</span>
                  )}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/admin/blog/${post.id}/edit`}
                  className="rounded-lg border border-ink-300 px-3 py-1.5 text-sm text-ink-700 hover:bg-ink-50"
                >
                  Bearbeiten
                </Link>
                <form action={togglePublish.bind(null, post.id)}>
                  <button
                    type="submit"
                    className="rounded-lg border border-ink-300 px-3 py-1.5 text-sm text-ink-700 hover:bg-ink-50"
                  >
                    {post.published ? "Verbergen" : "Veröffentlichen"}
                  </button>
                </form>
                <form action={deletePost.bind(null, post.id)}>
                  <button
                    type="submit"
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
                  >
                    Löschen
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
