import { describe, expect, it } from 'vitest';
import { OLIMPIADA_PROBLEMS } from '../olimpiada';
import {
  DIFFICULTIES, STAGES, TARGETS, TOPICS, coverage, difficultyTargets, gradeKey, pointsFor, validateProblem,
} from '../olimpiada/schema';

// A well-formed problem (for these tests only): the two-digit multiple of 7 whose
// digits add up to 5. Check: of 14, 23, 32, 41, 50 only 14 = 2·7.
const good = {
  id: 'ol-s1-001',
  stage: 'secondary',
  grade: 1,
  topic: 'numbers',
  difficulty: 'easy',
  question: {
    es: '¿Cuál de estos números es múltiplo de $7$ y tiene cifras que suman $5$?',
    en: 'Which of these numbers is a multiple of $7$ with digits that add up to $5$?',
  },
  options: { es: ['14', '23', '32', '41', '50'], en: ['14', '23', '32', '41', '50'] },
  correctAnswer: 'A',
  hint: { es: 'Todas las opciones suman 5: busca el múltiplo de 7.', en: 'Every choice adds up to 5: look for the multiple of 7.' },
  explanation: { es: '$14 = 2 \\cdot 7$; los demás dejan resto al dividir por 7.', en: '$14 = 2 \\cdot 7$; the others leave a remainder when divided by 7.' },
  check: 'Dividí las cinco opciones entre 7: solo 14 da exacto.',
  source: 'original',
};

describe('olimpiada schema', () => {
  it('accepts a well-formed problem', () => {
    expect(validateProblem(good)).toEqual([]);
    expect(validateProblem({ ...good, figure: { src: '/question-images/olimpiada/ol-s1-001.svg', alt: { es: 'Una figura.', en: 'A figure.' } } })).toEqual([]);
  });

  it.each([
    ['a bad id', { id: 'ol-s1-1' }, /bad id/],
    ['an id from another grade', { id: 'ol-s2-001' }, /does not match/],
    ['a bad grade', { grade: 6 }, /bad stage\/grade/],
    ['an unknown topic', { topic: 'trivia' }, /bad topic/],
    ['an unplanned topic', { stage: 'primary', grade: 5, id: 'ol-p5-001', topic: 'algebra' }, /not planned/],
    ['a bad difficulty', { difficulty: 'normal' }, /bad difficulty/],
    ['a missing translation', { hint: { es: 'Pista' } }, /hint needs es and en/],
    ['four options', { options: { es: ['1', '2', '3', '4'], en: ['1', '2', '3', '4'] } }, /5 in es/],
    ['repeated options', { options: { es: ['1', '1', '3', '4', '5'], en: ['1', '1', '3', '4', '5'] } }, /repeat/],
    ['a bad answer', { correctAnswer: 'F' }, /bad correctAnswer/],
    ['no second solution', { check: ' ' }, /check/],
    ['a non-original source', { source: 'canguro-2019' }, /original/],
    ['a misplaced figure', { figure: { src: '/x.svg', alt: { es: 'a', en: 'b' } } }, /figure src/],
    ['an unbalanced $', { explanation: { es: '$x', en: 'x' } }, /unbalanced/],
    ['the Canguro name', { question: { es: 'Como en el Canguro…', en: 'As in the Kangaroo…' } }, /Canguro/],
  ])('rejects %s', (_label, change, message) => {
    const errors = validateProblem({ ...good, ...change });
    expect(errors.join('\n')).toMatch(message);
  });

  it('gives 3, 4 or 5 points by difficulty', () => {
    expect(DIFFICULTIES.map(pointsFor)).toEqual([3, 4, 5]);
    expect(pointsFor('nope')).toBeNull();
  });

  it('plans 300 secondary and 100 primary problems, only with known topics', () => {
    const sum = (keys) => keys.reduce((s, k) => s + Object.values(TARGETS[k]).reduce((a, b) => a + b, 0), 0);
    expect(sum(['s1', 's2', 's3', 's4', 's5'])).toBe(300);
    expect(sum(['p5', 'p6'])).toBe(100);
    for (const topics of Object.values(TARGETS)) expect(Object.keys(topics).sort()).toEqual([...TOPICS].sort());
    const keys = Object.entries(STAGES).flatMap(([, s]) => s.grades.map((g) => `${s.letter}${g}`));
    expect(Object.keys(TARGETS).sort()).toEqual(keys.sort());
  });

  it('splits a grade by difficulty like an exam', () => {
    expect(difficultyTargets(40)).toEqual({ easy: 14, medium: 13, hard: 13 });
    expect(difficultyTargets(50)).toEqual({ easy: 17, medium: 17, hard: 16 });
    expect(difficultyTargets(60)).toEqual({ easy: 20, medium: 20, hard: 20 });
  });

  it('counts coverage by grade, topic and difficulty', () => {
    const rows = coverage([good]);
    const s1 = rows.find((r) => r.grade === 's1');
    expect(s1).toMatchObject({ have: 1, target: 60 });
    expect(s1.byTopic.numbers).toEqual({ have: 1, target: 15 });
    expect(s1.byDifficulty.easy).toEqual({ have: 1, target: 20 });
    expect(gradeKey({ stage: 'primary', grade: 6 })).toBe('p6');
    expect(gradeKey({ stage: 'primary', grade: 3 })).toBeNull();
  });
});

describe('OLIMPIADA_PROBLEMS', () => {
  it('has unique ids', () => {
    const ids = OLIMPIADA_PROBLEMS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has only well-formed problems', () => {
    const bad = OLIMPIADA_PROBLEMS.map((p) => [p.id, validateProblem(p)]).filter(([, e]) => e.length);
    expect(bad).toEqual([]);
  });

  it('stays within the plan', () => {
    for (const row of coverage(OLIMPIADA_PROBLEMS)) {
      for (const [topic, { have, target }] of Object.entries(row.byTopic)) {
        if (target === 0) expect(have, `${row.grade} ${topic}`).toBe(0);
      }
    }
  });
});
