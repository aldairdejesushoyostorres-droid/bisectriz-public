import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { createRateLimiter } from '../rateLimiter.js';

describe('createRateLimiter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('allows the first attempt', () => {
    const limiter = createRateLimiter({ maxAttempts: 3, windowMs: 60_000 });
    expect(limiter.allow()).toBe(true);
  });

  it('allows attempts up to maxAttempts', () => {
    const limiter = createRateLimiter({ maxAttempts: 3, windowMs: 60_000 });
    expect(limiter.allow()).toBe(true);
    expect(limiter.allow()).toBe(true);
    expect(limiter.allow()).toBe(true);
  });

  it('blocks the attempt that exceeds maxAttempts', () => {
    const limiter = createRateLimiter({ maxAttempts: 3, windowMs: 60_000 });
    limiter.allow();
    limiter.allow();
    limiter.allow();
    // 4th attempt — should trigger cooldown and be blocked
    expect(limiter.allow()).toBe(false);
  });

  it('remains blocked during the cooldown period', () => {
    const limiter = createRateLimiter({
      maxAttempts: 2,
      windowMs: 60_000,
      cooldownMs: 30_000,
    });
    limiter.allow();
    limiter.allow();
    limiter.allow(); // triggers cooldown

    // Advance by less than cooldown duration
    vi.advanceTimersByTime(15_000);
    expect(limiter.allow()).toBe(false);
  });

  it('allows attempts again after cooldown expires', () => {
    const limiter = createRateLimiter({
      maxAttempts: 2,
      windowMs: 60_000,
      cooldownMs: 30_000,
    });
    limiter.allow();
    limiter.allow();
    limiter.allow(); // triggers cooldown

    // Advance past cooldown
    vi.advanceTimersByTime(30_001);
    expect(limiter.allow()).toBe(true);
  });

  describe('message()', () => {
    it('returns a countdown message when in cooldown', () => {
      const limiter = createRateLimiter({
        maxAttempts: 1,
        windowMs: 60_000,
        cooldownMs: 30_000,
      });
      limiter.allow();
      limiter.allow(); // triggers cooldown

      const msg = limiter.message();
      expect(msg).toMatch(/Too many attempts/i);
      expect(msg).toMatch(/wait/i);
      expect(msg).toMatch(/\d+ seconds/);
    });

    it('returns a generic slow-down message when not in cooldown', () => {
      const limiter = createRateLimiter({ maxAttempts: 5, windowMs: 60_000 });
      const msg = limiter.message();
      expect(msg).toMatch(/Too many attempts/i);
    });
  });

  describe('reset()', () => {
    it('clears the attempt count so allow() returns true again', () => {
      const limiter = createRateLimiter({ maxAttempts: 2, windowMs: 60_000 });
      limiter.allow();
      limiter.allow();
      limiter.allow(); // triggers cooldown

      limiter.reset();
      expect(limiter.allow()).toBe(true);
    });

    it('clears the cooldown so allow() is not blocked', () => {
      const limiter = createRateLimiter({
        maxAttempts: 1,
        windowMs: 60_000,
        cooldownMs: 60_000,
      });
      limiter.allow();
      limiter.allow(); // triggers cooldown

      // Still within cooldown window
      vi.advanceTimersByTime(1_000);
      expect(limiter.allow()).toBe(false);

      limiter.reset();
      expect(limiter.allow()).toBe(true);
    });
  });

  it('sliding window: old attempts expire and allow new ones', () => {
    const limiter = createRateLimiter({
      maxAttempts: 3,
      windowMs: 10_000,
      cooldownMs: 30_000,
    });
    limiter.allow(); // t=0
    limiter.allow(); // t=0
    limiter.allow(); // t=0

    // Advance past the window so all three old attempts expire
    vi.advanceTimersByTime(10_001);
    // Now the window is clear — the next call should succeed
    expect(limiter.allow()).toBe(true);
  });
});
