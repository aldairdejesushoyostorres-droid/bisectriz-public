// Spaced review of mistakes (spec 4.1): a question you miss comes back after
// 1, 3, 7 and 14 days; answering it right when it is due moves it to the next
// interval, and right at the 14-day step means it is mastered (it leaves the
// review list). A miss at any time starts the ladder again.
//
// Pure functions. Days are local calendar days written 'YYYY-MM-DD'.

export const INTERVALS = [1, 3, 7, 14];

const pad = (n) => String(n).padStart(2, '0');

/** Local calendar day of a date, as 'YYYY-MM-DD'. */
export function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The local day `days` after `date`, as 'YYYY-MM-DD' (DST-safe: calendar arithmetic). */
export function addDays(date, days) {
  return dayKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() + days));
}

const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

/** A review entry is { step: 0..3, due: 'YYYY-MM-DD' }; anything else is treated as none. */
export function isReview(r) {
  return Boolean(r) && Number.isInteger(r.step) && r.step >= 0 && r.step < INTERVALS.length && isDay(r.due);
}

/** True when the review is due on `now`'s day or earlier. */
export function isDue(review, now = new Date()) {
  return isReview(review) && review.due <= dayKey(now);
}

/**
 * The next review state after one answer. Returns null when the question is not
 * (or no longer) under review.
 * - wrong: back to the first step, due tomorrow
 * - right and due: next step, or mastered (null) after the last one
 * - right but not due yet, or never missed: unchanged
 */
export function nextReview(review, { correct, now = new Date() }) {
  const current = isReview(review) ? review : null;
  if (!correct) return { step: 0, due: addDays(now, INTERVALS[0]) };
  if (!current || !isDue(current, now)) return current;
  const step = current.step + 1;
  if (step >= INTERVALS.length) return null;
  return { step, due: addDays(now, INTERVALS[step]) };
}

/** A day key ('2026-11-02') as words: "2 de noviembre" / "November 2". */
export function formatDay(date, lang) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'es' ? 'es' : 'en-US', { day: 'numeric', month: 'long' });
}
