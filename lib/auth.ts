import crypto from "node:crypto";

/**
 * Production uses the `__Host-` prefix: the browser then only accepts the
 * cookie if it is Secure, has Path=/ and no Domain attribute, which blocks
 * overwriting it from sibling sub-domains. (Needs HTTPS, so not in dev.)
 */
export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-admin_session" : "admin_session";

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "SESSION_SECRET is not set — generate one with: openssl rand -hex 32",
    );
  }
  return secret;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

/** Burn the same CPU time as a real check, so "unknown e-mail" is not faster. */
const DUMMY_HASH = hashPassword("dummy-password-for-timing");
export function verifyPasswordDummy(password: string): void {
  verifyPassword(password, DUMMY_HASH);
}

/** 256 bits of randomness, URL-safe. This is what the browser stores. */
export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

/** What the database stores: a keyed hash, never the token itself. */
export function hashSessionToken(token: string): string {
  return crypto.createHmac("sha256", getSecret()).update(token).digest("hex");
}

export const MIN_PASSWORD_LENGTH = 12;

/** Returns an error message, or null if the password is acceptable. */
export function validateNewPassword(password: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen lang sein.`;
  }
  if (password.length > 200) return "Das Passwort ist zu lang (max. 200 Zeichen).";
  if (/^(.)\1+$/.test(password)) return "Das Passwort darf nicht nur aus einem Zeichen bestehen.";
  const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((re) => re.test(password)).length;
  if (classes < 3) {
    return "Bitte Groß- und Kleinbuchstaben, Ziffern oder Sonderzeichen mischen (mindestens 3 von 4).";
  }
  return null;
}
