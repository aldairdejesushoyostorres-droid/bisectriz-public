// The calendar of the problem of the week (PLAN F4-5). Week 1 starts on WEEKLY_START,
// a Monday. The first pair is open early. The last pair stays available in
// the archive after its week ends. Compare local calendar days, not elapsed hours.
// Kept apart from the problems so the home page does not load them.

export const WEEKLY_START = [2027, 0, 4];
export const WEEK_COUNT = 12;
export const LEVELS = { primaria: 'primary', secundaria: 'secondary' };

const DAY = 24 * 60 * 60 * 1000;

export function weeklySchedule(now = new Date()) {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const start = Date.UTC(...WEEKLY_START);
  const elapsed = Math.floor((today - start) / (7 * DAY));
  const week = Math.min(Math.max(elapsed + 1, 1), WEEK_COUNT);
  return {
    week, early: elapsed < 0, archived: elapsed >= WEEK_COUNT,
    next: week < WEEK_COUNT ? new Date(start + week * 7 * DAY) : null,
  };
}

export function currentWeek(now = new Date()) {
  return weeklySchedule(now).week;
}

export function nextWeekLabel(next, lang) {
  return next.toLocaleDateString(lang === 'es' ? 'es' : 'en-US', {
    timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric',
  });
}

/** Route of a week's problem; `level` is a key of LEVELS. */
export const weeklyTo = (week, level) => `/semana/${week}/${level}`;
