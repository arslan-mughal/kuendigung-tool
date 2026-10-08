import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE } from "@/lib/auth";
import { getAdminSession, type AdminSessionInfo } from "@/lib/session";

/**
 * Guard for every admin page and Server Action. Redirects to the login if
 * there is no valid server-side session. Returns the current admin.
 */
export async function requireAdmin(): Promise<AdminSessionInfo> {
  const session = await getAdminSession();
  if (!session) {
    // A cookie that exists but is not valid = the session ran out.
    const hadCookie = (await cookies()).has(SESSION_COOKIE);
    redirect(hadCookie ? "/admin/login?expired=1" : "/admin/login");
  }
  return session;
}
