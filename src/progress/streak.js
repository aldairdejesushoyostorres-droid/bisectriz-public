// Daily streak with earned streak freezes (Phase 2; replaces the XP-shop freeze).
//
// State fields (kept in the existing SAT stats blob, names unchanged):
//   streak         consecutive days
//   lastDate       Date#toDateString() of the last counted day
//   streakFreezes  freezes in hand (earned up to MAX_FREEZES)
//   longestStreak  best streak ever (for the 7- and 30-day badges)
//
// Days are local calendar days, never 24-hour spans. A freeze covers one
// missed day; one is earned each time the streak reaches a multiple of 7.

export const MAX_FREEZES = 2;
export const FREEZE_EVERY = 7;

const DAY_MS = 24 * 60 * 60 * 1000;

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Whole calendar days from `from` to `to` (DST-safe). NaN if either is invalid. */
export function daysBetween(from, to) {
  const a = startOfDay(from);
  const b = startOfDay(to);
  return Math.round((b - a) / DAY_MS);
}

const parseDay = (s) => {
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
};

// Freezes bought in the retired XP shop can exceed MAX_FREEZES; they are kept
// (no saved data is lost), only earning stops at the cap.
const toFreezes = (n) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

/**
 * Advance the streak to `today`. Returns a new state (or the same object when
 * today was already counted). Other fields on `state` are carried through.
 *
 * - same day: unchanged
 * - next day: +1
 * - missed days ≤ freezes in hand: spend one freeze per missed day, +1
 * - otherwise (or no valid lastDate): back to 1
 * Reaching a multiple of 7 earns a freeze, up to MAX_FREEZES.
 */
export function advanceStreak(state, today = new Date()) {
  const prev = state || {};
  const todayStr = today.toDateString();
  const prevStreak = Number.isFinite(prev.streak) && prev.streak > 0 ? Math.floor(prev.streak) : 0;
  let freezes = toFreezes(prev.streakFreezes);
  const longest = Math.max(Number.isFinite(prev.longestStreak) ? prev.longestStreak : 0, prevStreak);

  if (prev.lastDate === todayStr) {
    if (prev.longestStreak === longest && prev.streakFreezes === freezes) return prev;
    return { ...prev, streakFreezes: freezes, longestStreak: longest };
  }

  const last = parseDay(prev.lastDate);
  const gap = last ? daysBetween(last, today) : NaN;

  let streak;
  if (gap === 1) {
    streak = prevStreak + 1;
  } else if (gap > 1 && gap - 1 <= freezes && prevStreak > 0) {
    freezes -= gap - 1;
    streak = prevStreak + 1;
  } else if (gap <= 0) {
    // lastDate in the future (clock changed): keep the streak, count today.
    streak = Math.max(prevStreak, 1);
  } else {
    streak = 1;
  }

  if (streak > prevStreak && streak % FREEZE_EVERY === 0 && freezes < MAX_FREEZES) {
    freezes += 1;
  }

  return {
    ...prev,
    streak,
    lastDate: todayStr,
    streakFreezes: freezes,
    longestStreak: Math.max(longest, streak),
  };
}
