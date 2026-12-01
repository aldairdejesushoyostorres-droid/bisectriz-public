import { describe, it, expect } from 'vitest';
import { advanceStreak, daysBetween, MAX_FREEZES } from '../streak';

const day = (y, m, d, h = 12) => new Date(y, m - 1, d, h);
const ds = (y, m, d) => day(y, m, d).toDateString();
const TODAY = day(2026, 10, 17);

describe('daysBetween', () => {
  it('counts calendar days, not 24-hour spans', () => {
    expect(daysBetween(day(2026, 10, 16, 23), day(2026, 10, 17, 0))).toBe(1);
    expect(daysBetween(day(2026, 10, 17, 0), day(2026, 10, 17, 23))).toBe(0);
    expect(daysBetween(day(2026, 10, 10), TODAY)).toBe(7);
  });

  it('crosses month, year and DST boundaries', () => {
    expect(daysBetween(day(2026, 12, 31), day(2027, 1, 1))).toBe(1);
    expect(daysBetween(day(2026, 3, 7), day(2026, 3, 9))).toBe(2); // US DST change
    expect(daysBetween(day(2026, 10, 31), day(2026, 11, 2))).toBe(2);
  });
});

describe('advanceStreak', () => {
  it('leaves the same day alone (same object)', () => {
    const s = { streak: 4, lastDate: TODAY.toDateString(), streakFreezes: 0, longestStreak: 4 };
    expect(advanceStreak(s, TODAY)).toBe(s);
  });

  it('adds longestStreak on the same day when it was missing', () => {
    const s = { streak: 4, lastDate: TODAY.toDateString(), streakFreezes: 0 };
    expect(advanceStreak(s, TODAY)).toEqual({ ...s, longestStreak: 4 });
  });

  it('adds one day after yesterday', () => {
    const out = advanceStreak({ streak: 3, lastDate: ds(2026, 10, 16), streakFreezes: 0 }, TODAY);
    expect(out).toMatchObject({ streak: 4, lastDate: TODAY.toDateString(), streakFreezes: 0, longestStreak: 4 });
  });

  it('spends a freeze for one missed day', () => {
    const out = advanceStreak({ streak: 3, lastDate: ds(2026, 10, 15), streakFreezes: 1 }, TODAY);
    expect(out).toMatchObject({ streak: 4, streakFreezes: 0 });
  });

  it('spends two freezes for two missed days', () => {
    const out = advanceStreak({ streak: 3, lastDate: ds(2026, 10, 14), streakFreezes: 2 }, TODAY);
    expect(out).toMatchObject({ streak: 4, streakFreezes: 0 });
  });

  it('resets when the gap is bigger than the freezes in hand', () => {
    expect(advanceStreak({ streak: 9, lastDate: ds(2026, 10, 15), streakFreezes: 0, longestStreak: 9 }, TODAY))
      .toMatchObject({ streak: 1, streakFreezes: 0, longestStreak: 9 });
    expect(advanceStreak({ streak: 9, lastDate: ds(2026, 10, 13), streakFreezes: 2 }, TODAY))
      .toMatchObject({ streak: 1, streakFreezes: 2, longestStreak: 9 });
  });

  it('starts at 1 with no or invalid lastDate', () => {
    expect(advanceStreak({}, TODAY)).toMatchObject({ streak: 1, lastDate: TODAY.toDateString(), streakFreezes: 0, longestStreak: 1 });
    expect(advanceStreak(null, TODAY)).toMatchObject({ streak: 1 });
    expect(advanceStreak({ streak: 5, lastDate: 'garbage' }, TODAY)).toMatchObject({ streak: 1, longestStreak: 5 });
  });

  it('keeps the streak if lastDate is in the future (clock change)', () => {
    expect(advanceStreak({ streak: 5, lastDate: ds(2026, 10, 20) }, TODAY)).toMatchObject({ streak: 5, lastDate: TODAY.toDateString() });
  });

  it('earns a freeze at each multiple of 7, up to the cap', () => {
    expect(advanceStreak({ streak: 6, lastDate: ds(2026, 10, 16), streakFreezes: 0 }, TODAY))
      .toMatchObject({ streak: 7, streakFreezes: 1 });
    expect(advanceStreak({ streak: 13, lastDate: ds(2026, 10, 16), streakFreezes: 1 }, TODAY))
      .toMatchObject({ streak: 14, streakFreezes: 2 });
    expect(advanceStreak({ streak: 20, lastDate: ds(2026, 10, 16), streakFreezes: MAX_FREEZES }, TODAY))
      .toMatchObject({ streak: 21, streakFreezes: MAX_FREEZES });
    expect(advanceStreak({ streak: 7, lastDate: ds(2026, 10, 16), streakFreezes: 0 }, TODAY))
      .toMatchObject({ streak: 8, streakFreezes: 0 });
  });

  it('earns a freeze even on the day a freeze was spent', () => {
    expect(advanceStreak({ streak: 6, lastDate: ds(2026, 10, 15), streakFreezes: 1 }, TODAY))
      .toMatchObject({ streak: 7, streakFreezes: 1 });
  });

  it('does not earn a freeze when a reset lands on 1', () => {
    expect(advanceStreak({ streak: 6, lastDate: ds(2026, 10, 1), streakFreezes: 0 }, TODAY))
      .toMatchObject({ streak: 1, streakFreezes: 0 });
  });

  it('keeps legacy shop freezes above the cap (no saved data lost) but earns no more', () => {
    expect(advanceStreak({ streak: 6, lastDate: ds(2026, 10, 16), streakFreezes: 5 }, TODAY))
      .toMatchObject({ streak: 7, streakFreezes: 5 });
  });

  it('carries other fields through untouched', () => {
    const out = advanceStreak({ streak: 1, lastDate: ds(2026, 10, 16), xp: 120, badges: ['first_step'] }, TODAY);
    expect(out).toMatchObject({ xp: 120, badges: ['first_step'] });
  });

  it('simulates a month of daily use: 30-day streak, freezes capped', () => {
    let s = { streak: 1, lastDate: ds(2026, 10, 1), streakFreezes: 0 };
    for (let d = 2; d <= 30; d++) s = advanceStreak(s, day(2026, 10, d));
    expect(s).toMatchObject({ streak: 30, longestStreak: 30, streakFreezes: MAX_FREEZES });
  });

  it('daily use with one gap covered by a freeze', () => {
    let s = { streak: 1, lastDate: ds(2026, 10, 1), streakFreezes: 0 };
    for (let d = 2; d <= 7; d++) s = advanceStreak(s, day(2026, 10, d)); // 7 → +1 freeze
    expect(s.streakFreezes).toBe(1);
    s = advanceStreak(s, day(2026, 10, 9)); // missed the 8th
    expect(s).toMatchObject({ streak: 8, streakFreezes: 0 });
  });
});
