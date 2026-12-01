/**
 * Simple client-side rate limiter.
 * Prevents rapid repeated calls (e.g. brute-force login attempts).
 *
 * Usage:
 *   const limiter = createRateLimiter({ maxAttempts: 5, windowMs: 60_000 });
 *   if (!limiter.allow()) throw new Error(limiter.message());
 */
export function createRateLimiter({ maxAttempts = 5, windowMs = 60_000, cooldownMs = 30_000 } = {}) {
  let attempts = [];
  let cooldownUntil = 0;

  return {
    allow() {
      const now = Date.now();

      // If in cooldown period, reject
      if (now < cooldownUntil) return false;

      // Remove attempts outside the current window
      attempts = attempts.filter((t) => now - t < windowMs);

      if (attempts.length >= maxAttempts) {
        // Start cooldown
        cooldownUntil = now + cooldownMs;
        attempts = [];
        return false;
      }

      attempts.push(now);
      return true;
    },

    message() {
      const now = Date.now();
      if (now < cooldownUntil) {
        const secsLeft = Math.ceil((cooldownUntil - now) / 1000);
        return `Too many attempts. Please wait ${secsLeft} seconds.`;
      }
      return `Too many attempts. Please slow down.`;
    },

    reset() {
      attempts = [];
      cooldownUntil = 0;
    },
  };
}
