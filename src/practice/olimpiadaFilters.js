// What to practice from the Olimpiada bank (PLAN F4-3, F5-2): a school year, a topic
// and a level, any of them left open, kept in the address so a session can be linked.
// Secondary lives under /olimpiada and primary under /primaria:
//
//   /olimpiada/practicar?curso=s3&tema=geometry&nivel=hard            a session of 10
//   /primaria/practicar?curso=p5&modo=estudio                         study mode
//
// Study mode walks through every matching problem, easy to hard, one at a time, and
// the solution can be read without answering. What is already solved goes last, so
// coming back continues where the student left off.
import { DIFFICULTIES, STAGES, TARGETS, TOPICS, gradeKey } from '../data/olimpiada/schema';

/** The grade keys of a stage: 's1'…'s5' or 'p5', 'p6'. */
export const stageGrades = (stage) => STAGES[stage].grades.map((g) => `${STAGES[stage].letter}${g}`);

/** The topics a stage works on (primary has no algebra). */
export const stageTopics = (stage) => TOPICS.filter((topic) => stageGrades(stage).some((g) => TARGETS[g][topic] > 0));

const oneOf = (list, value) => (list.includes(value) ? value : null);

/** The filters in a URLSearchParams; anything unknown counts as not chosen. */
export function readFilters(params, stage = 'secondary') {
  return {
    grade: oneOf(stageGrades(stage), params.get('curso')),
    topic: oneOf(stageTopics(stage), params.get('tema')),
    level: oneOf(DIFFICULTIES, params.get('nivel')),
    study: params.get('modo') === 'estudio',
  };
}

/** The query string of some filters, without the "?". */
export function filtersQuery({ grade, topic, level, study }) {
  const params = new URLSearchParams();
  if (grade) params.set('curso', grade);
  if (topic) params.set('tema', topic);
  if (level) params.set('nivel', level);
  if (study) params.set('modo', 'estudio');
  return params.toString();
}

export const hasFilters = ({ grade, topic, level, study }) => Boolean(grade || topic || level || study);

/** The problems of a stage that match the filters. */
export function matchProblems(bank, { grade, topic, level }, stage = 'secondary') {
  return bank.filter((p) => p.stage === stage
    && (!grade || gradeKey(p) === grade)
    && (!topic || p.topic === topic)
    && (!level || p.difficulty === level));
}

/** Study order: not yet solved first, then by year and level, keeping the bank's order within them. */
export function studyOrder(problems, answers = {}) {
  const rank = (p) => [answers[p.id]?.best ? 1 : 0, p.grade, DIFFICULTIES.indexOf(p.difficulty)];
  return problems
    .map((p, i) => ({ p, i, r: rank(p) }))
    .sort((a, b) => a.r[0] - b.r[0] || a.r[1] - b.r[1] || a.r[2] - b.r[2] || a.i - b.i)
    .map(({ p }) => p);
}
