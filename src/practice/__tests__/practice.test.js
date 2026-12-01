import { describe, expect, it } from 'vitest';
import { addDays, dayKey, INTERVALS, isDue, nextReview } from '../review';
import {
  dueForReview, emptyProgress, mergeProgress, normalizeProgress, recordAttempt, summarize,
} from '../progress';
import { loadProgress, saveProgress } from '../storage';

const day = (s) => new Date(`${s}T10:00:00`); // local time, mid-morning

describe('review ladder (1, 3, 7, 14 days)', () => {
  it('uses the spec intervals', () => {
    expect(INTERVALS).toEqual([1, 3, 7, 14]);
  });

  it('formats and adds local days across month ends', () => {
    expect(dayKey(day('2026-11-01'))).toBe('2026-11-01');
    expect(addDays(day('2026-11-28'), 3)).toBe('2026-12-01');
    expect(addDays(day('2026-12-31'), 1)).toBe('2027-01-01');
  });

  it('walks a missed question to mastery', () => {
    let r = nextReview(undefined, { correct: false, now: day('2026-11-01') });
    expect(r).toEqual({ step: 0, due: '2026-11-02' });
    r = nextReview(r, { correct: true, now: day('2026-11-02') });
    expect(r).toEqual({ step: 1, due: '2026-11-05' });
    r = nextReview(r, { correct: true, now: day('2026-11-05') });
    expect(r).toEqual({ step: 2, due: '2026-11-12' });
    r = nextReview(r, { correct: true, now: day('2026-11-12') });
    expect(r).toEqual({ step: 3, due: '2026-11-26' });
    r = nextReview(r, { correct: true, now: day('2026-11-30') }); // late still counts
    expect(r).toBeNull();
  });

  it('does not advance before the due day, and restarts on a miss', () => {
    const r = { step: 2, due: '2026-11-12' };
    expect(nextReview(r, { correct: true, now: day('2026-11-10') })).toBe(r);
    expect(nextReview(r, { correct: false, now: day('2026-11-10') })).toEqual({ step: 0, due: '2026-11-11' });
  });

  it('leaves never-missed questions out of review', () => {
    expect(nextReview(undefined, { correct: true, now: day('2026-11-01') })).toBeNull();
    expect(isDue({ step: 9, due: '2026-11-01' }, day('2026-11-05'))).toBe(false);
  });
});

describe('recordAttempt', () => {
  it('keeps the best result, counts tries and schedules mistakes', () => {
    let p = recordAttempt(emptyProgress(), { questionId: 'ch04-17', correct: false, now: day('2026-11-01') });
    expect(p.answers['ch04-17']).toEqual({ best: 0, tries: 1, last: '2026-11-01', answeredAt: day('2026-11-01').getTime(), review: { step: 0, due: '2026-11-02' } });
    p = recordAttempt(p, { questionId: 'ch04-17', correct: true, usedHint: true, now: day('2026-11-02') });
    expect(p.answers['ch04-17']).toEqual({ best: 0.5, tries: 2, last: '2026-11-02', answeredAt: day('2026-11-02').getTime(), review: { step: 1, due: '2026-11-05' } });
    p = recordAttempt(p, { questionId: 'ch04-17', correct: false, now: day('2026-11-03') });
    expect(p.answers['ch04-17'].best).toBe(0.5); // a later miss never lowers the best
  });

  it('counts the streak by calendar day', () => {
    let p = recordAttempt(emptyProgress(), { questionId: 'a', correct: true, now: day('2026-11-01') });
    p = recordAttempt(p, { questionId: 'b', correct: true, now: day('2026-11-01') });
    expect(p.streak.streak).toBe(1);
    p = recordAttempt(p, { questionId: 'c', correct: true, now: day('2026-11-02') });
    expect(p.streak.streak).toBe(2);
  });

  it('ignores an answer without a question id', () => {
    expect(recordAttempt(emptyProgress(), { correct: true })).toEqual(emptyProgress());
  });
});

describe('dueForReview and summarize', () => {
  const p = {
    v: 1,
    answers: {
      a: { best: 0, tries: 1, last: '2026-11-01', review: { step: 0, due: '2026-11-02' } },
      b: { best: 1, tries: 2, last: '2026-10-20', review: { step: 1, due: '2026-10-25' } },
      c: { best: 1, tries: 1, last: '2026-11-01' },
      d: { best: 0, tries: 1, last: '2026-11-01', review: { step: 0, due: '2026-11-09' } },
    },
    streak: {},
  };

  it('lists the due ones, oldest first', () => {
    expect(dueForReview(p, day('2026-11-02'))).toEqual(['b', 'a']);
  });

  it('counts seen and mastered (right without hint and out of review)', () => {
    expect(summarize(p, ['a', 'b', 'c', 'zz'])).toEqual({ total: 4, seen: 3, mastered: 1 });
  });
});

describe('normalizeProgress', () => {
  it('turns junk into empty progress', () => {
    for (const junk of [null, 'x', 42, [], { v: 2 }]) expect(normalizeProgress(junk)).toEqual(emptyProgress());
  });

  it('drops malformed entries and fields', () => {
    const p = normalizeProgress({
      v: 1,
      answers: { ok: { best: 1, tries: 3, last: '2026-11-01', extra: 'x' }, bad: 'nope', odd: { best: 7, review: { step: 99, due: 'soon' } } },
      streak: { streak: 2 },
    });
    expect(p.answers).toEqual({ ok: { best: 1, tries: 3, last: '2026-11-01' }, odd: { best: 0, tries: 1, last: null } });
  });
});

describe('mergeProgress (sign-in)', () => {
  it('keeps the best of both copies and the newest review state', () => {
    const device = { v: 1, answers: {
      a: { best: 1, tries: 2, last: '2026-11-03' },
      b: { best: 0, tries: 1, last: '2026-11-03', review: { step: 0, due: '2026-11-04' } },
    }, streak: { streak: 3, lastDate: new Date(2026, 10, 3).toDateString(), longestStreak: 3 } };
    const cloud = { v: 1, answers: {
      a: { best: 0.5, tries: 5, last: '2026-10-30', review: { step: 1, due: '2026-11-02' } },
      c: { best: 1, tries: 1, last: '2026-10-01' },
    }, streak: { streak: 1, lastDate: new Date(2026, 9, 1).toDateString(), longestStreak: 9 } };
    const m = mergeProgress(device, cloud);
    expect(m.answers.a).toEqual({ best: 1, tries: 5, last: '2026-11-03' }); // device answered later: out of review
    expect(m.answers.b.review).toEqual({ step: 0, due: '2026-11-04' });
    expect(m.answers.c).toEqual({ best: 1, tries: 1, last: '2026-10-01' });
    expect(m.streak.streak).toBe(3);
    expect(m.streak.longestStreak).toBe(9);
  });

  it('keeps the newer schedule when devices answer on the same day', () => {
    const pending = recordAttempt(emptyProgress(), { questionId: 'a', correct: false, now: day('2026-11-01') });
    const early = recordAttempt(pending, { questionId: 'a', correct: true, now: day('2026-11-02') });
    const later = recordAttempt(early, { questionId: 'a', correct: false, now: new Date('2026-11-02T15:00:00') });
    expect(mergeProgress(early, later).answers.a.review).toEqual({ step: 0, due: '2026-11-03' });
    expect(mergeProgress(later, early).answers.a.review).toEqual({ step: 0, due: '2026-11-03' });
  });

  it('keeps a pending review on a same-day tie', () => {
    const x = { v: 1, answers: { a: { best: 1, tries: 1, last: '2026-11-03' } }, streak: {} };
    const y = { v: 1, answers: { a: { best: 0, tries: 1, last: '2026-11-03', review: { step: 0, due: '2026-11-04' } } }, streak: {} };
    expect(mergeProgress(x, y).answers.a.review).toEqual({ step: 0, due: '2026-11-04' });
    expect(mergeProgress(y, x).answers.a.review).toEqual({ step: 0, due: '2026-11-04' });
  });
});

describe('device storage', () => {
  const memory = () => {
    const m = new Map();
    return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v), m };
  };

  it('round-trips progress per path', () => {
    const s = memory();
    const p = recordAttempt(emptyProgress(), { questionId: 'q1', correct: true, now: day('2026-11-01') });
    expect(saveProgress('sat', p, s)).toBe(true);
    expect(loadProgress('sat', s)).toEqual(p);
    expect(loadProgress('olympiad', s)).toEqual(emptyProgress());
    expect([...s.m.keys()]).toEqual(['progress-v1:sat']);
  });

  it('never throws on blocked or corrupt storage', () => {
    const blocked = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('full'); } };
    expect(loadProgress('sat', blocked)).toEqual(emptyProgress());
    expect(saveProgress('sat', emptyProgress(), blocked)).toBe(false);
    const corrupt = { getItem: () => '{not json', setItem: () => {} };
    expect(loadProgress('primary', corrupt)).toEqual(emptyProgress());
  });

  it('rejects unknown paths', () => {
    expect(() => loadProgress('ap', memory())).toThrow(/Unknown/);
  });
});
