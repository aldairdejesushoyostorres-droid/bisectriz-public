// The new "Olimpiada" bank (PLAN F4-1): ORIGINAL problems in the style of a
// school math olympiad (five options, 3/4/5 points by difficulty), in Spanish and
// English. Every problem is written from scratch, solved twice and, when it needs a
// figure, drawn as SVG.
//
// One problem:
//
//   {
//     id: 'ol-s3-014',              ol-<stage letter><grade>-<nnn>: s1..s5 = 1.º–5.º año, p5/p6 = 5.º/6.º grado
//     stage: 'secondary' | 'primary',
//     grade: 1..5 (secondary) | 5 | 6 (primary),
//     topic: one of TOPICS,
//     difficulty: 'easy' | 'medium' | 'hard',     worth 3, 4 or 5 points (pointsFor)
//     question:  { es, en },                      MathText strings ($...$ is math)
//     options:   { es: [5], en: [5] },            same order in both languages
//     correctAnswer: 'A'..'E',
//     hint:        { es, en },
//     explanation: { es, en },
//     check: 'one line: the second, independent solution',   (e.g. brute force, another method)
//     figure?: { src: '/question-images/olimpiada/<id>.svg', alt: { es, en } },
//     source: 'original',
//   }
//
// validateProblem() lists everything wrong with one problem; the bank test runs it
// over the whole bank, so a malformed problem fails CI.

export const TOPICS = ['numbers', 'algebra', 'geometry', 'counting', 'logic', 'patterns'];
export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const STAGES = {
  secondary: { letter: 's', grades: [1, 2, 3, 4, 5] },
  primary: { letter: 'p', grades: [5, 6] },
};
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const POINTS = { easy: 3, medium: 4, hard: 5 };

/** Points a problem is worth in an exam: 3, 4 or 5 by difficulty. */
export const pointsFor = (difficulty) => POINTS[difficulty] ?? null;

/**
 * The launch target (decision "olimpiada-original": ~300, raised to ~400 on 2026-11-13
 * with 100 more secondary problems built on figures): 60 per secondary year
 * (300) and 50 per primary grade (100), by topic. Lower grades lean on numbers,
 * logic and patterns; upper years on geometry and algebra. Primary has no algebra.
 * Each grade splits its problems by difficulty like an exam: a third per level.
 */
export const TARGETS = {
  s1: { numbers: 15, logic: 12, geometry: 12, counting: 9, patterns: 6, algebra: 6 },
  s2: { numbers: 15, logic: 12, geometry: 12, counting: 9, patterns: 6, algebra: 6 },
  s3: { numbers: 12, geometry: 15, logic: 9, counting: 9, algebra: 9, patterns: 6 },
  s4: { geometry: 18, algebra: 12, numbers: 12, counting: 9, logic: 6, patterns: 3 },
  s5: { geometry: 18, algebra: 12, numbers: 12, counting: 9, logic: 6, patterns: 3 },
  p5: { numbers: 15, logic: 12, geometry: 10, patterns: 8, counting: 5, algebra: 0 },
  p6: { numbers: 15, logic: 12, geometry: 10, patterns: 8, counting: 5, algebra: 0 },
};

/** The grade key of a problem ('s3', 'p5'), or null. */
export function gradeKey(p) {
  const stage = STAGES[p?.stage];
  return stage && stage.grades.includes(p.grade) ? `${stage.letter}${p.grade}` : null;
}

/** A grade's total split by difficulty, a third each (the remainder goes to the easier levels). */
export function difficultyTargets(total) {
  const base = Math.floor(total / 3);
  const extra = total - 3 * base;
  return Object.fromEntries(DIFFICULTIES.map((d, i) => [d, base + (i < extra ? 1 : 0)]));
}

const filled = (s) => typeof s === 'string' && s.trim().length > 0;
const bilingual = (field) => field && filled(field.es) && filled(field.en);
// An even number of $ (an escaped \$ is a dollar sign, not math).
const balanced = (s) => (String(s).replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2 === 0;
const FORBIDDEN = /canguro|kangaroo|känguru/i;

/** Every problem text (both languages), for the checks that apply to all of them. */
function texts(p) {
  const out = [];
  for (const lang of ['es', 'en']) {
    out.push(p.question?.[lang], p.hint?.[lang], p.explanation?.[lang], ...(p.options?.[lang] ?? []));
    if (p.figure) out.push(p.figure.alt?.[lang]);
  }
  return out.filter((s) => s !== undefined);
}

/** Everything wrong with one problem, as short English messages (empty = valid). */
export function validateProblem(p) {
  const errors = [];
  if (!p || typeof p !== 'object') return ['not an object'];
  const key = gradeKey(p);
  if (!key) errors.push(`bad stage/grade: ${p.stage}/${p.grade}`);
  if (!/^ol-[sp]\d-\d{3}$/.test(p.id ?? '')) errors.push(`bad id: ${p.id}`);
  else if (key && !p.id.startsWith(`ol-${key}-`)) errors.push(`id ${p.id} does not match grade ${key}`);
  if (!TOPICS.includes(p.topic)) errors.push(`bad topic: ${p.topic}`);
  else if (key && TARGETS[key][p.topic] === 0) errors.push(`topic ${p.topic} is not planned for ${key}`);
  if (!DIFFICULTIES.includes(p.difficulty)) errors.push(`bad difficulty: ${p.difficulty}`);
  for (const f of ['question', 'hint', 'explanation']) if (!bilingual(p[f])) errors.push(`${f} needs es and en`);
  const es = p.options?.es;
  const en = p.options?.en;
  if (!Array.isArray(es) || !Array.isArray(en) || es.length !== 5 || en.length !== 5) errors.push('options need 5 in es and 5 in en');
  else {
    if (![...es, ...en].every(filled)) errors.push('an option is empty');
    if (new Set(es).size !== 5 || new Set(en).size !== 5) errors.push('options repeat');
  }
  if (!LETTERS.includes(p.correctAnswer)) errors.push(`bad correctAnswer: ${p.correctAnswer}`);
  if (!filled(p.check)) errors.push('check (the second, independent solution) is missing');
  if (p.source !== 'original') errors.push('source must be "original"');
  if (p.figure !== undefined) {
    if (p.figure?.src !== `/question-images/olimpiada/${p.id}.svg`) errors.push(`figure src must be /question-images/olimpiada/${p.id}.svg`);
    if (!bilingual(p.figure?.alt)) errors.push('figure alt needs es and en');
  }
  for (const s of texts(p)) {
    if (!balanced(s)) errors.push(`unbalanced $ in: ${String(s).slice(0, 40)}`);
    if (FORBIDDEN.test(String(s))) errors.push(`names the Canguro: ${String(s).slice(0, 40)}`);
  }
  return errors;
}

/** Problems per grade × topic and grade × difficulty against TARGETS (for the coverage plan). */
export function coverage(problems) {
  return Object.entries(TARGETS).map(([grade, topics]) => {
    const mine = problems.filter((p) => gradeKey(p) === grade);
    const total = Object.values(topics).reduce((s, n) => s + n, 0);
    const byTopic = Object.fromEntries(Object.entries(topics).map(([t, target]) => [t, { have: mine.filter((p) => p.topic === t).length, target }]));
    const byDifficulty = Object.fromEntries(Object.entries(difficultyTargets(total)).map(([d, target]) => [d, { have: mine.filter((p) => p.difficulty === d).length, target }]));
    return { grade, have: mine.length, target: total, byTopic, byDifficulty };
  });
}
