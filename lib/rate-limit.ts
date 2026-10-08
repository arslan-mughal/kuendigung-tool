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
