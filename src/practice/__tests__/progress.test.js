import { describe, expect, it } from 'vitest';
import { emptyProgress, mergeProgress, recordAttempt, lastPath, overview } from '../progress';

describe('overview', () => {
  const now = new Date(2026, 10, 7, 12);
  const blob = (over) => ({ ...emptyProgress(), ...over });

  it('is empty for a new student', () => {
    expect(overview([emptyProgress(), emptyProgress()], now)).toEqual({ answered: 0, unassisted: 0, due: 0, streak: 0 });
  });

  it('adds answers and what is due across paths, and extends the best legacy streak with a later active day', () => {
    const sat = blob({
      answers: { a: { best: 0, tries: 1, last: '2026-11-01', review: { step: 0, due: '2026-11-02' } }, b: { best: 1, tries: 1, last: '2026-11-07' } },
      streak: { streak: 3, lastDate: now.toDateString() },
    });
    const olympiad = blob({
      answers: { c: { best: 1, tries: 1, last: '2026-11-06' } },
      streak: { streak: 5, lastDate: new Date(2026, 10, 6).toDateString() },
    });
    expect(overview([sat, olympiad], now)).toEqual({ answered: 3, unassisted: 2, due: 1, streak: 6 });
  });

  it('counts actual days once across repeated exercises, paths and merged devices', () => {
    const attempt = (p, date, usedHint = false) => recordAttempt(p, {
      questionId: 'q', correct: true, usedHint, now: new Date(2026, 10, date, 12),
    });
    const a = attempt(attempt(emptyProgress(), 4), 6);
    const b = attempt(emptyProgress(), 7);
    const c = attempt(attempt(emptyProgress(), 5, true), 7, true);
    const merged = mergeProgress(a, b);
    expect(mergeProgress(b, a)).toEqual(merged);
    expect(overview([merged, c], now)).toEqual({ answered: 2, unassisted: 1, streak: 4, due: 0 });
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

  it('uses time within the day across all paths and falls back to legacy dates', () => {
    const sat = answered('ch04-17', '2026-11-05');
    const olympiad = answered('ol-p5-001', '2026-11-05');
    sat.answers['ch04-17'].answeredAt = 16;
    expect(lastPath(sat, olympiad)).toBe('sat');
    olympiad.answers['ol-p5-001'].answeredAt = 10;
    expect(lastPath(sat, olympiad)).toBe('sat');
    olympiad.answers['ol-s3-014'] = { last: '2026-11-05', answeredAt: 17 };
    expect(lastPath(sat, olympiad)).toBe('secondary');
    olympiad.answers['ol-p5-001'].answeredAt = 18;
    expect(lastPath(sat, olympiad)).toBe('primary');
  });

  it('picks the path answered in last, and reads the stage from the id', () => {
    const sat = answered('ch04-17', '2026-11-05');
    expect(lastPath(sat, emptyProgress())).toBe('sat');
    expect(lastPath(sat, answered('ol-p5-001', '2026-11-04'))).toBe('sat');
    expect(lastPath(sat, answered('ol-p5-001', '2026-11-06'))).toBe('primary');
    expect(lastPath(sat, answered('ol-s3-014', '2026-11-06'))).toBe('secondary');
  });
});
