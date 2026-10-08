import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin-Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ expired?: string }>;
}) {
  // Already signed in: no reason to show the form.
  if (await getAdminSession()) redirect("/admin");

  const params = await searchParams;
  return <LoginForm expired={params.expired === "1"} />;
}
