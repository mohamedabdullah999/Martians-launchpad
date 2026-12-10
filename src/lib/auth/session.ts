/**
 * Admin session: a signed cookie, no session table.
 *
 * Cookie value = "<expiresAtMs>.<hex HMAC-SHA256 of expiresAtMs>". The key is
 * SESSION_SECRET if set, otherwise derived from ADMIN_USERNAME + ADMIN_PASSWORD,
 * so changing the password logs everyone out. Uses Web Crypto so it runs in the
 * proxy (edge) and in server actions alike.
 *
 * Laravel later: replace with the built-in session guard (see docs/ARCHITECTURE.md).
 */
export const SESSION_COOKIE = "martians_admin";
export const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export function adminConfigured() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD);
}

const encoder = new TextEncoder();

async function key() {
  const secret =
    process.env.SESSION_SECRET || `${process.env.ADMIN_USERNAME}:${process.env.ADMIN_PASSWORD}:martians-admin`;
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload: string) {
  const sig = await crypto.subtle.sign("HMAC", await key(), encoder.encode(payload));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createSessionValue() {
  const expires = String(Date.now() + SESSION_TTL_MS);
  return `${expires}.${await sign(expires)}`;
}

export async function verifySessionValue(value: string | undefined) {
  if (!value || !adminConfigured()) return false;
  const [expires, sig] = value.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return safeEqual(sig, await sign(expires));
}

/** Constant-time comparison so timing does not leak how much matched. */
export function safeEqual(a: string, b: string) {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}
