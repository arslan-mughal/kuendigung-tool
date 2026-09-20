import Link from "next/link";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { logoutAction } from "./login/actions";

export default async function AdminDashboardPage() {
  await requireAdmin();

  const [postCount, unreadCount] = await Promise.all([
    prisma.blogPost.count(),
    prisma.contactMessage.count({ where: { read: false } }),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl font-bold text-slate-900">Admin</h1>
        <form action={logoutAction}>
          <button type="submit" className="text-sm text-slate-500 hover:text-slate-800 underline">
            Abmelden
          </button>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/blog"
          className="rounded-xl border border-slate-200 bg-white p-6 hover:border-blue-400 transition"
        >
          <p className="font-semibold text-slate-900">Blog</p>
          <p className="text-sm text-slate-600 mt-1">{postCount} Beiträge</p>
        </Link>
        <Link
          href="/admin/contact"
          className="rounded-xl border border-slate-200 bg-white p-6 hover:border-blue-400 transition"
        >
          <p className="font-semibold text-slate-900">Kontakt-Postfach</p>
          <p className="text-sm text-slate-600 mt-1">
            {unreadCount > 0 ? `${unreadCount} ungelesen` : "Alles gelesen"}
          </p>
        </Link>
      </div>
    </div>
  );
}
