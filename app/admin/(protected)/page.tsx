import Link from "next/link";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  await requireAdmin();

  const [postCount, unreadCount] = await Promise.all([
    prisma.blogPost.count(),
    prisma.contactMessage.count({ where: { read: false } }),
  ]);

  return (
    <div className="px-8 py-10 max-w-3xl">
      <h1 className="text-xl font-bold text-ink-900 mb-8">Übersicht</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/blog"
          className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-400 transition-colors"
        >
          <p className="font-semibold text-ink-900">Blog</p>
          <p className="text-sm text-ink-600 mt-1">{postCount} Beiträge</p>
        </Link>
        <Link
          href="/admin/contact"
          className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-400 transition-colors"
        >
          <p className="font-semibold text-ink-900">Kontakt-Postfach</p>
          <p className="text-sm text-ink-600 mt-1">
            {unreadCount > 0 ? `${unreadCount} ungelesen` : "Alles gelesen"}
          </p>
        </Link>
        <Link
          href="/admin/settings"
          className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-400 transition-colors"
        >
          <p className="font-semibold text-ink-900">Einstellungen</p>
          <p className="text-sm text-ink-600 mt-1">Site-Name, SEO, Tracking</p>
        </Link>
      </div>
    </div>
  );
}
