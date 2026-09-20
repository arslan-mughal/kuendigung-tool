import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Ratgeber-Blog",
  description: "Weitere Artikel rund um Kündigung, Kündigungsfrist und Aufhebungsvertrag.",
  alternates: { canonical: "/blog" },
};

function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default async function BlogListPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Ratgeber-Blog</h1>

      {posts.length === 0 ? (
        <p className="text-slate-500">Noch keine Beiträge.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-400 transition"
            >
              <p className="font-semibold text-slate-900">{post.title}</p>
              <p className="text-xs text-slate-500 mt-1">
                {formatDateDE(post.createdAt)}
              </p>
              {post.metaDescription && (
                <p className="text-sm text-slate-600 mt-2">
                  {post.metaDescription}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
