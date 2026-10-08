import { cache } from "react";
import { cookies, headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, generateSessionToken, hashSessionToken } from "@/lib/auth";

/** Hard cap: a session never lives longer than this, however active. */
export const SESSION_ABSOLUTE_MS = 12 * 60 * 60 * 1000; // 12 h
/** Logged out after this long without any admin request. */
export const SESSION_IDLE_MS = 2 * 60 * 60 * 1000; // 2 h
/** lastSeenAt is refreshed at most this often (saves a write per request). */
const TOUCH_INTERVAL_MS = 60 * 1000;

export interface AdminSessionInfo {
  sessionId: string;
  userId: string;
  email: string;
  /** Previous login time of this user (before the current session). */
  lastLoginAt: Date | null;
  sessionCreatedAt: Date;
}

/** Best-effort client IP behind a proxy (Vercel sets x-forwarded-for). */
export function clientIpFrom(h: Headers): string {
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (forwarded || h.get("x-real-ip") || "unknown").slice(0, 64);
}

/**
 * Create a server-side session and set the cookie. Only callable from a
 * Server Action or Route Handler (it writes a cookie).
 *
 * The cookie has NO max-age: it is a browser-session cookie. Real expiry is
 * enforced server-side (absolute + idle), so a stolen or forgotten cookie
 * stops working even if the browser keeps it.
 */
export async function createSession(userId: string): Promise<void> {
  const token = generateSessionToken();
  const h = await headers();
  const now = new Date();

  await prisma.adminSession.create({
    data: {
      tokenHash: hashSessionToken(token),
      userId,
      expiresAt: new Date(now.getTime() + SESSION_ABSOLUTE_MS),
      ip: clientIpFrom(h),
      userAgent: h.get("user-agent")?.slice(0, 255) ?? null,
    },
  });

  // Housekeeping: drop dead sessions of everybody.
  await prisma.adminSession.deleteMany({
    where: {
      OR: [
        { expiresAt: { lt: now } },
        { lastSeenAt: { lt: new Date(now.getTime() - SESSION_IDLE_MS) } },
      ],
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  });
}

/**
 * The current admin, or null. Cached per request, so layout + page + action
 * checks cost a single query. Never throws for a bad cookie.
 */
export const getAdminSession = cache(async (): Promise<AdminSessionInfo | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token || token.length > 128) return null;

  const row = await prisma.adminSession.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    select: {
      id: true,
      createdAt: true,
      expiresAt: true,
      lastSeenAt: true,
      user: { select: { id: true, email: true, lastLoginAt: true } },
    },
  });
  if (!row) return null;

  const now = Date.now();
  const expired =
    row.expiresAt.getTime() <= now || now - row.lastSeenAt.getTime() > SESSION_IDLE_MS;
  if (expired) {
    await prisma.adminSession.deleteMany({ where: { id: row.id } });
    return null;
  }

  if (now - row.lastSeenAt.getTime() > TOUCH_INTERVAL_MS) {
    await prisma.adminSession
      .update({ where: { id: row.id }, data: { lastSeenAt: new Date(now) } })
      .catch(() => undefined);
  }

  return {
    sessionId: row.id,
    userId: row.user.id,
    email: row.user.email,
    lastLoginAt: row.user.lastLoginAt,
    sessionCreatedAt: row.createdAt,
  };
});

/** Log out: delete the session row (really ends it) and the cookie. */
export async function destroyCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token && token.length <= 128) {
    await prisma.adminSession.deleteMany({ where: { tokenHash: hashSessionToken(token) } });
  }
  cookieStore.delete(SESSION_COOKIE);
}
