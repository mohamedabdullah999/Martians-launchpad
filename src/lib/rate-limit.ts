/**
 * Small fixed-window rate limiter kept in memory.
 * On Vercel each warm instance has its own memory, so this is a speed bump
 * against bursts, not a hard guarantee. For stricter limits use a shared
 * store (e.g. Upstash Redis) behind the same function.
 */
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.resetAt < now) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}
