/**
 * Lightweight in-memory IP rate limiter factory.
 * Automatically purges expired entries to keep memory bounded.
 */
export function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map();

  // Periodic cleanup of expired IP windows
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now >= entry.resetAt) {
        hits.delete(key);
      }
    }
  }, Math.min(windowMs, 15 * 60 * 1000));
  cleanupTimer.unref?.();

  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const existing = hits.get(ip);

    if (!existing || now >= existing.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (existing.count >= max) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.set('Retry-After', String(retryAfterSec));
      return res.status(429).json({ error: message });
    }

    existing.count += 1;
    return next();
  };
}

// Max 20 Google OAuth redirects per IP per 15 minutes
export const oauthLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many sign-in attempts from this IP. Please wait 15 minutes and try again.'
});

// Max 10 resume analyses per IP per 24 hours (prevents multi-account credit bypass)
export const analyzeLimiter = createRateLimiter({
  windowMs: 24 * 60 * 60 * 1000,
  max: 10,
  message: 'Daily IP analysis limit reached. Please try again tomorrow.'
});
