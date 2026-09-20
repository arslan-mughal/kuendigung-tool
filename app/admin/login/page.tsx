import type { Metadata } from "next";
import { loginAction } from "./actions";

export const metadata: Metadata = {
  title: "Admin-Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-xl font-bold text-slate-900 mb-6">Admin-Login</h1>
      <form action={loginAction} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="E-Mail"
          required
          autoFocus
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <input
          type="password"
          name="password"
          placeholder="Passwort"
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          Anmelden
        </button>
        {params.error && (
          <p className="text-sm text-red-600">Falsche E-Mail oder falsches Passwort.</p>
        )}
      </form>
    </div>
  );
}
