// Local-first progress for one path ('sat' | 'olympiad' | 'primary'): what the
// student answered, what comes back for review, and the streak. It lives on the
// device (storage.js) and, with an account, is mirrored to the cloud
// (supabase/schema.sql, table `progress`) and merged with mergeProgress().
//
// Shape (version 1; keep it small, the cloud copy is capped at 256 KB):
//   {
//     v: 1,
//     answers: { [questionId]: { best, tries, last, review? } },
//       best   1 = right without a hint, 0.5 = right with the hint, 0 = never right
//       tries  times answered
//       last   'YYYY-MM-DD' of the last answer
//        answeredAt  timestamp of the last answer, when available
//       review { step, due } while the question is in spaced review (review.js)
//     streak: { streak, lastDate, streakFreezes, longestStreak } (src/progress/streak.js)
//   }
// Pure functions: they return new objects and never touch storage.
import { advanceStreak, daysBetween } from '../progress/streak';
import { dayKey, isDue, isReview, nextReview } from './review';

export const PROGRESS_VERSION = 1;
export const MODULES = ['sat', 'olympiad', 'primary'];
export const BEST_FULL = 1;
export const BEST_HINTED = 0.5;

export const emptyProgress = () => ({ v: PROGRESS_VERSION, answers: {}, streak: {}, days: [] });

const VALID_BEST = new Set([0, BEST_HINTED, BEST_FULL]);
const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

// Store actual calendar days, including repeated practice on the same item.
// Bound the size of this field in the 256 KB progress document.
function activeDays(...lists) {
  return [...new Set(lists.flat().filter(isDay))].sort().slice(-3660);
}

function cleanAnswer(a) {
  if (!a || typeof a !== 'object') return null;
  const out = {
    best: VALID_BEST.has(a.best) ? a.best : 0,
    tries: Number.isInteger(a.tries) && a.tries > 0 ? a.tries : 1,
    last: isDay(a.last) ? a.last : null,
  };
  if (Number.isSafeInteger(a.answeredAt) && a.answeredAt > 0) out.answeredAt = a.answeredAt;
  if (isReview(a.review)) out.review = { step: a.review.step, due: a.review.due };
  return out;
}

/**
 * Accept anything (old, corrupt or foreign data) and return valid progress.
 * Unknown fields and malformed entries are dropped.
 */
export function normalizeProgress(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== PROGRESS_VERSION) return emptyProgress();
  const answers = {};
  for (const [id, a] of Object.entries(raw.answers && typeof raw.answers === 'object' ? raw.answers : {})) {
    const clean = cleanAnswer(a);
    if (id && clean) answers[id] = clean;
  }
  const streak = raw.streak && typeof raw.streak === 'object' ? raw.streak : {};
  const days = activeDays(Array.isArray(raw.days) ? raw.days : [], Object.values(answers).map((a) => a.last));
  return { v: PROGRESS_VERSION, answers, streak, days };
}

/** Record one answer: best result, tries, spaced review and the day's streak. */
export function recordAttempt(progress, { questionId, correct, usedHint = false, now = new Date() }) {
  const base = normalizeProgress(progress);
  if (!questionId) return base;
  const prev = base.answers[questionId];
  const value = correct ? (usedHint ? BEST_HINTED : BEST_FULL) : 0;
  const entry = {
    best: Math.max(prev?.best ?? 0, value),
    tries: (prev?.tries ?? 0) + 1,
    last: dayKey(now),
    answeredAt: now.getTime(),
  };
  const review = nextReview(prev?.review, { correct, now });
  if (review) entry.review = review;
  return {
    ...base,
    answers: { ...base.answers, [questionId]: entry },
    streak: advanceStreak(base.streak, now),
    days: activeDays(base.days, [entry.last]),
  };
}

/** Ids due for review on `now`'s day, oldest due first (ties by id, for a stable order). */
export function dueForReview(progress, now = new Date()) {
  return Object.entries(normalizeProgress(progress).answers)
    .filter(([, a]) => isDue(a.review, now))
    .sort(([ia, a], [ib, b]) => (a.review.due === b.review.due ? (ia < ib ? -1 : 1) : (a.review.due < b.review.due ? -1 : 1)))
    .map(([id]) => id);
}

/** Earliest scheduled review after today and how many exercises are due that day. */
export function nextScheduledReview(progresses, now = new Date()) {
  const today = dayKey(now);
  let next = null;
  for (const { answers } of progresses) {
    for (const { review } of Object.values(answers)) {
      const day = review?.due;
      if (!day || day <= today) continue;
      if (!next || day < next.day) next = { day, count: 0 };
      if (day === next.day) next.count += 1;
    }
  }
  return next;
}

/** Summary for one set of questions (a skill, a topic, a whole path). */
export function summarize(progress, questionIds) {
  const { answers } = normalizeProgress(progress);
  let seen = 0;
  let mastered = 0;
  for (const id of questionIds) {
    const a = answers[id];
    if (!a) continue;
    seen += 1;
    if (a.best === BEST_FULL && !a.review) mastered += 1;
  }
  return { total: questionIds.length, seen, mastered };
}

const laterDay = (a, b) => (!a ? b : !b ? a : a >= b ? a : b);

function mergeAnswer(a, b) {
  if (!a) return b;
  if (!b) return a;
  const out = { best: Math.max(a.best, b.best), tries: Math.max(a.tries, b.tries), last: laterDay(a.last, b.last) };
  // Old data only has a calendar date. Within that date, prefer a recorded
  // timestamp, then keep the earliest pending review if both copies still tie.
  const order = compareAnswers(a, b);
  const reviewOrder = a.review && b.review
    ? a.review.due.localeCompare(b.review.due) || a.review.step - b.review.step
    : Number(Boolean(b.review)) - Number(Boolean(a.review));
  const sooner = reviewOrder <= 0 ? a : b;
  const newer = order > 0 ? a : order < 0 ? b : sooner;
  if (newer.answeredAt) out.answeredAt = newer.answeredAt;
  if (newer.review) out.review = newer.review;
  return out;
}

function mergeStreak(a = {}, b = {}) {
  const time = (s) => Date.parse(s.lastDate) || 0;
  const order = time(a) - time(b) || (a.streak || 0) - (b.streak || 0)
    || (a.streakFreezes || 0) - (b.streakFreezes || 0);
  const pick = order >= 0 ? a : b;
  const longest = Math.max(a.longestStreak || 0, b.longestStreak || 0, a.streak || 0, b.streak || 0);
  return { ...pick, longestStreak: longest };
}

/**
 * Join this device's progress with the cloud copy when signing in (spec 2: "the
 * local progress joins the cloud's"). Nothing is lost: best results and tries
 * keep the maximum, the most recent review state wins.
 */
export function mergeProgress(local, cloud) {
  const a = normalizeProgress(local);
  const b = normalizeProgress(cloud);
  const answers = { ...a.answers };
  for (const [id, entry] of Object.entries(b.answers)) answers[id] = mergeAnswer(answers[id], entry);
  return { v: PROGRESS_VERSION, answers, days: activeDays(a.days, b.days), streak: mergeStreak(a.streak, b.streak) };
}

/**
 * What the home page shows, across the given progress blobs: exercises answered, what
 * is due today, and the streak that is still alive (a broken one counts as 0).
 */
export function overview(progresses, now = new Date()) {
  const alive = ({ streak, lastDate, streakFreezes }) => {
    if (!streak || !lastDate) return 0;
    const missed = daysBetween(new Date(lastDate), now) - 1;
    return missed <= (streakFreezes ?? 0) ? streak : 0;
  };
  const answers = progresses.flatMap((p) => Object.values(p.answers));
  const days = activeDays(...progresses.map((p) => p.days ?? []), answers.map((a) => a.last));
  const today = dayKey(now);
  const calendar = days.filter((day) => day <= today).map((day) => new Date(day + 'T12:00:00'))
    .filter((date) => Number.isFinite(date.getTime()));
  // Reuse the earned-freeze rules. Legacy streaks are snapshots, not evidence
  // of which days were practiced. Extend them only with later recorded days.
  const replay = (state) => {
    const last = state.lastDate ? new Date(state.lastDate) : null;
    return calendar.reduce((current, date) => last && date <= last ? current : advanceStreak(current, date), state);
  };
  return {
    answered: answers.length,
    unassisted: answers.filter((a) => a.best === BEST_FULL).length,
    due: progresses.reduce((n, p) => n + dueForReview(p, now).length, 0),
    streak: Math.max(alive(replay({})), ...progresses.map((p) => alive(replay(p.streak)))),
  };
}

/** Old data has only a date. Use the answer time where available and a stable
 * ID tie-break for simultaneous answers, independent of storage order. */
export function lastPath(sat, olympiad) {
  const newest = (p) => Object.entries(p.answers).reduce((best, [id, a]) => {
    if (!a.last) return best;
    if (!best || compareAnswers(a, best) > 0 || (compareAnswers(a, best) === 0 && id > best.id)) return { ...a, id };
    return best;
  }, null);
  const a = newest(sat);
  const b = newest(olympiad);
  if (!a && !b) return null;
  if (!b || (a && compareAnswers(a, b) > 0)) return 'sat';
  return b.id.startsWith('ol-p') ? 'primary' : 'secondary';
}

function compareAnswers(a, b) {
  return (a.last ?? '').localeCompare(b.last ?? '') || (a.answeredAt ?? 0) - (b.answeredAt ?? 0);
}
