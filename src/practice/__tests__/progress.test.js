import { describe, expect, it } from 'vitest';
import { emptyProgress, lastPath, overview } from '../progress';

describe('overview', () => {
  const now = new Date(2026, 10, 7, 12);
  const blob = (over) => ({ ...emptyProgress(), ...over });

  it('is empty for a new student', () => {
    expect(overview([emptyProgress(), emptyProgress()], now)).toEqual({ answered: 0, due: 0, streak: 0 });
  });

  it('adds answers and what is due across paths, and keeps the best live streak', () => {
    const sat = blob({
      answers: { a: { best: 0, tries: 1, last: '2026-11-01', review: { step: 0, due: '2026-11-02' } }, b: { best: 1, tries: 1, last: '2026-11-07' } },
      streak: { streak: 3, lastDate: now.toDateString() },
    });
    const olympiad = blob({
      answers: { c: { best: 1, tries: 1, last: '2026-11-06' } },
      streak: { streak: 5, lastDate: new Date(2026, 10, 6).toDateString() },
    });
    expect(overview([sat, olympiad], now)).toEqual({ answered: 3, due: 1, streak: 5 });
  });

  it('counts a broken streak as 0, unless freezes cover the missed days', () => {
    const lastDate = new Date(2026, 10, 4).toDateString();
    expect(overview([blob({ streak: { streak: 9, lastDate } })], now).streak).toBe(0);
    expect(overview([blob({ streak: { streak: 9, lastDate, streakFreezes: 2 } })], now).streak).toBe(9);
  });
});

describe('lastPath', () => {
  const answered = (id, last) => ({ ...emptyProgress(), answers: { [id]: { best: 1, tries: 1, last } } });

  it('is null for a new student', () => {
    expect(lastPath(emptyProgress(), emptyProgress())).toBeNull();
  });

  it('picks the path answered in last, and reads the stage from the id', () => {
    const sat = answered('ch04-17', '2026-11-05');
    expect(lastPath(sat, emptyProgress())).toBe('sat');
    expect(lastPath(sat, answered('ol-p5-001', '2026-11-04'))).toBe('sat');
    expect(lastPath(sat, answered('ol-p5-001', '2026-11-06'))).toBe('primary');
    expect(lastPath(sat, answered('ol-s3-014', '2026-11-06'))).toBe('secondary');
  });
});
