const bucket = new Map<string, { count: number; resetAt: number }>();

export function enforceRateLimit(key: string, limit = 50, windowMs = 60_000) {
  const now = Date.now();
  const hit = bucket.get(key);
  if (!hit || hit.resetAt < now) {
    bucket.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  if (hit.count >= limit) {
    throw new Error("Rate limit exceeded");
  }
  hit.count += 1;
}
