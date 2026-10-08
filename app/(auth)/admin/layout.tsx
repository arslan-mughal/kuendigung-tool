import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Bare wrapper for /admin/login: no sidebar, no public header/footer. */
export default function AdminAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-ink-50">{children}</div>;
}
