// Extra time for a timed exam (SAT mock, Olimpiada exam), like the SAT accommodation:
// 50% more. The result is saved with `extra: true` and shown as not comparable.
export const EXTRA_TIME = 1.5;
export const withExtraTime = (minutes, extra) => (extra ? Math.ceil(minutes * EXTRA_TIME) : minutes);
