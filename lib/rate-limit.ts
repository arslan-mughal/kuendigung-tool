import { prisma } from "@/lib/prisma";

const WINDOW_MS = 15 * 60 * 1000;
/** Failed attempts in the window before a login is refused. */
const MAX_PER_EMAIL_AND_IP = 5;
const MAX_PER_IP = 15;
/** Across all IPs. High on purpose: a low value would let anybody lock the owner out. */
const MAX_PER_EMAIL = 40;

export interface LoginThrottle {
  blocked: boolean;
  retryAfterMinutes: number;
}

/** Database-backed (serverless instances share no memory). */
export async function checkLoginThrottle(ip: string, email: string): Promise<LoginThrottle> {
  const since = new Date(Date.now() - WINDOW_MS);
  const [byBoth, byIp, byEmail] = await Promise.all([
    prisma.loginAttempt.count({ where: { ip, email, createdAt: { gte: since } } }),
    prisma.loginAttempt.count({ where: { ip, createdAt: { gte: since } } }),
    prisma.loginAttempt.count({ where: { email, createdAt: { gte: since } } }),
  ]);

  const blocked =
    byBoth >= MAX_PER_EMAIL_AND_IP || byIp >= MAX_PER_IP || byEmail >= MAX_PER_EMAIL;
  if (!blocked) return { blocked: false, retryAfterMinutes: 0 };

  const oldest = await prisma.loginAttempt.findFirst({
    where: { ip, createdAt: { gte: since } },
    orderBy: { createdAt: "asc" },
    select: { createdAt: true },
  });
  const unlockAt = (oldest?.createdAt.getTime() ?? Date.now()) + WINDOW_MS;
  return {
    blocked: true,
    retryAfterMinutes: Math.max(1, Math.ceil((unlockAt - Date.now()) / 60000)),
  };
}

export async function recordFailedLogin(ip: string, email: string): Promise<void> {
  await prisma.loginAttempt.create({ data: { ip, email: email.slice(0, 254) } });
  // Housekeeping: nothing older than a day is ever needed.
  await prisma.loginAttempt.deleteMany({
    where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
  });
}

export async function clearFailedLogins(ip: string, email: string): Promise<void> {
  await prisma.loginAttempt.deleteMany({ where: { ip, email } });
}

/* ------------------------------------------------------------------ */
/* Contact-form spam throttling (kontakt Server Action).               */
/*                                                                     */
/* In-memory sliding window: cheap and enough for a low-volume contact */
/* form. Note: serverless instances do not share this state, so this   */
/* is best-effort spam mitigation, not a hard guarantee. The contact   */
/* action additionally counts recent messages per e-mail address in the */
/* database, which is shared across instances.                         */
/* ------------------------------------------------------------------ */

const CONTACT_WINDOW_MS = 60 * 60 * 1000; // 1 h
/** Submissions per IP per window. */
const CONTACT_MAX_PER_IP = 10;
/** Submissions per e-mail address per window (DB-backed). */
const CONTACT_MAX_PER_EMAIL = 3;

const contactHitsByIp = new Map<string, number[]>();

export function checkContactIpThrottle(ip: string): { blocked: boolean; retryAfterMinutes: number } {
  const now = Date.now();
  const hits = (contactHitsByIp.get(ip) ?? []).filter((t) => now - t < CONTACT_WINDOW_MS);
  if (hits.length >= CONTACT_MAX_PER_IP) {
    const retryAfterMinutes = Math.max(
      1,
      Math.ceil((hits[0]! + CONTACT_WINDOW_MS - now) / 60000),
    );
    return { blocked: true, retryAfterMinutes };
  }
  hits.push(now);
  // Memory hygiene: drop the key entirely if it would grow without bound.
  contactHitsByIp.set(ip, hits.length > CONTACT_MAX_PER_IP * 2 ? hits.slice(-CONTACT_MAX_PER_IP) : hits);
  return { blocked: false, retryAfterMinutes: 0 };
}

/** Database-backed: the same e-mail address cannot spam the inbox. */
export async function checkContactEmailThrottle(email: string): Promise<boolean> {
  const since = new Date(Date.now() - CONTACT_WINDOW_MS);
  const count = await prisma.contactMessage.count({
    where: { email, createdAt: { gte: since } },
  });
  return count >= CONTACT_MAX_PER_EMAIL;
}
