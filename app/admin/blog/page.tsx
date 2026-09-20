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
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-900">Blog-Beiträge</h1>
        <Link
          href="/admin/blog/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Neuer Beitrag
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-slate-500">Noch keine Beiträge.</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="font-medium text-slate-900 truncate">
                  {post.title}
                </p>
                <p className="text-xs text-slate-500">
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
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                >
                  Bearbeiten
                </Link>
                <form action={togglePublish.bind(null, post.id)}>
                  <button
                    type="submit"
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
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
