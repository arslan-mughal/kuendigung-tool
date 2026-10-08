import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // First line of defence. Layouts do not re-run on client-side navigation
  // between sibling pages, so every admin page and every Server Action
  // still calls requireAdmin() itself — keep it that way.
  const session = await requireAdmin();
  const unreadMessages = await prisma.contactMessage.count({
    where: { read: false, archived: false },
  });

  return (
    <AdminShell unreadMessages={unreadMessages} userEmail={session.email}>
      {children}
    </AdminShell>
  );
}
