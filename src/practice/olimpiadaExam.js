import { browserStorage } from '../app/browserStorage';
// The timed "Olimpiada" exam (PLAN F4-3), scored olympiad-style: every problem is
// worth 3, 4 or 5 points by difficulty, a wrong answer loses a quarter of its value,
// a blank one neither adds nor loses, and the student starts with one point per
// problem so the score never drops below zero. One exam = one school year of the
// original bank (src/data/olimpiada), ten problems per level, easy to hard. Past
// results live on the device:
//
//   { v: 1, runs: [{ date: 'YYYY-MM-DD', grade: 's1', score, max, right, wrong, blank }] }
//
// Pure functions, except loadExams/saveExam, which never throw.
import { DIFFICULTIES, gradeKey, pointsFor } from '../data/olimpiada/schema';
import { localChanged } from './changes';
import { completion, completionFields } from './completion';

export const PER_LEVEL = 10;
export const EXAM_SIZE = PER_LEVEL * DIFFICULTIES.length;
export const EXAM_MINUTES = 75;
/** The share of its value that a wrong answer loses. */
export const PENALTY = 1 / 4;
export const EXAM_VERSION = 1;
const KEY = 'exam-v1:olimpiada';
const KEEP = 10;

/** The most an exam of these problems can score: the starting points plus every problem right. */
export const maxScore = (problems) => problems.length + problems.reduce((s, p) => s + pointsFor(p.difficulty), 0);

/** A score with up to two decimals in the reader's language: 41.75 → "41,75" in Spanish. */
export const formatPoints = (n, lang) => new Intl.NumberFormat(lang === 'en' ? 'en' : 'es', { maximumFractionDigits: 2 }).format(n);

/** The grade keys of a stage ('s1', 'p5') with enough problems for an exam (PER_LEVEL of each level), in bank order. */
export function examGrades(bank, stage = 'secondary') {
  const counts = new Map();
  for (const p of bank) {
    const g = gradeKey(p);
    if (!g || p.stage !== stage) continue;
    const row = counts.get(g) ?? Object.fromEntries(DIFFICULTIES.map((d) => [d, 0]));
    if (p.difficulty in row) row[p.difficulty] += 1;
    counts.set(g, row);
  }
  return [...counts].filter(([, row]) => DIFFICULTIES.every((d) => row[d] >= PER_LEVEL)).map(([g]) => g);
}

function shuffled(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Pick one exam of `grade` from the bank: PER_LEVEL problems of each level, the
 * easy ones first, as in an olympiad paper. Problems never answered on this device
 * come first (`answers` from the olympiad progress). Fewer than EXAM_SIZE only when
 * the grade is short (examGrades() lists the complete ones).
 */
export function pickExam(bank, grade, { answers = {}, random = Math.random } = {}) {
  const mine = bank.filter((p) => gradeKey(p) === grade);
  return DIFFICULTIES.flatMap((d) => {
    const s = shuffled(mine.filter((p) => p.difficulty === d), random);
    return [...s.filter((p) => !answers[p.id]), ...s.filter((p) => answers[p.id])].slice(0, PER_LEVEL);
  });
}

/**
 * The score of an exam: `problems` from the bank, `given` = { id: letter } (a missing
 * or empty answer is blank). Returns the counts and points by level, for the results.
 */
export function scoreExam(problems, given) {
  const out = { start: problems.length, right: 0, wrong: 0, blank: 0, gained: 0, lost: 0, max: maxScore(problems) };
  out.byLevel = DIFFICULTIES.map((d) => ({ level: d, points: pointsFor(d), right: 0, total: 0 }));
  for (const p of problems) {
    const value = pointsFor(p.difficulty);
    const level = out.byLevel.find((r) => r.level === p.difficulty);
    if (level) level.total += 1;
    const answer = given[p.id];
    if (!answer) out.blank += 1;
    else if (answer === p.correctAnswer) {
      out.right += 1;
      out.gained += value;
      if (level) level.right += 1;
    } else {
      out.wrong += 1;
      out.lost += value * PENALTY;
    }
  }
  out.score = out.start + out.gained - out.lost;
  return out;
}

const quarter = (n) => typeof n === 'number' && Number.isFinite(n) && Number.isInteger(n * 4);
const count = (n) => Number.isInteger(n) && n >= 0 && n <= EXAM_SIZE;
const isRun = (r) => r && typeof r === 'object'
  && typeof r.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date)
  && typeof r.grade === 'string' && /^[sp][1-6]$/.test(r.grade)
  && [r.right, r.wrong, r.blank].every(count) && r.right + r.wrong + r.blank <= EXAM_SIZE
  && Number.isInteger(r.max) && r.max > 0 && r.max <= 6 * EXAM_SIZE
  && quarter(r.score) && r.score >= 0 && r.score <= r.max;

/** Accept anything (old, corrupt or foreign data); return the valid runs, newest first. */
export function normalizeExams(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== EXAM_VERSION || !Array.isArray(raw.runs)) return [];
  return raw.runs.filter(isRun).slice(0, KEEP)
    .map(({ date, grade, score, max, right, wrong, blank, extra, ...rest }) => ({
      date, grade, score, max, right, wrong, blank, ...completionFields(rest), ...(extra === true ? { extra } : {}),
    }));
}

export function loadExams(storage = browserStorage()) {
  try {
    const raw = storage?.getItem(KEY);
    return raw ? normalizeExams(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

/** Add a finished exam (newest first, the last 10 kept); false when the device refused. */
export function saveExam(run, { now = new Date(), storage = browserStorage() } = {}) {
  const entry = { ...run, ...completion(now) };
  if (!isRun(entry)) return false;
  try {
    const runs = [entry, ...loadExams(storage)].slice(0, KEEP);
    storage.setItem(KEY, JSON.stringify({ v: EXAM_VERSION, runs }));
    localChanged('olympiad');
    return true;
  } catch {
    return false;
  }
}

/** Put back the runs joined with the cloud copy (src/account). */
export function replaceExams(runs, storage = browserStorage()) {
  try {
    storage.setItem(KEY, JSON.stringify({ v: EXAM_VERSION, runs }));
  } catch {
    // Full or blocked storage: the cloud keeps them.
  }
}
