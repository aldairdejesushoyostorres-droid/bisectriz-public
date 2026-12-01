// The calendar of the problem of the week (PLAN F4-5). Week 1 starts on WEEKLY_START,
// a Monday (adjust it at launch); weeks change on Mondays. Before the start it is
// week 1, and after the last written week it stays there until more are added.
// Kept apart from the problems so the home page does not load them.

export const WEEKLY_START = [2027, 0, 4];
export const WEEK_COUNT = 12;
export const LEVELS = { primaria: 'primary', secundaria: 'secondary' };

const DAY = 24 * 60 * 60 * 1000;

/** The week showing on this local date. */
export function currentWeek(now = new Date()) {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const weeks = Math.floor((today - Date.UTC(...WEEKLY_START)) / (7 * DAY));
  return Math.min(Math.max(weeks + 1, 1), WEEK_COUNT);
}

/** Route of a week's problem; `level` is a key of LEVELS. */
export const weeklyTo = (week, level) => `/semana/${week}/${level}`;
