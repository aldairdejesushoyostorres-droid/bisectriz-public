import { browserStorage } from '../app/browserStorage';
// The SAT mock test (PLAN F3-5): two modules of 22 exercises, 35 minutes each, like
// the Digital SAT math section. Module 1 mixes the three levels; module 2 is easier
// or harder depending on module 1. The score is an estimate on the 200–800 scale
// (our own model, not the College Board's). Past results live on the device:
//
//   { v: 1, runs: [{ date: 'YYYY-MM-DD', score, route: 'easier' | 'harder', right1, right2 }] }
//
// Pure functions, except loadMocks/saveMock, which never throw.
import { SAT_DOMAINS, domainOf } from '../data/satSkills';
import { localChanged } from './changes';
import { dayKey } from './review';

export const MODULE_SIZE = 22;
export const MODULE_MINUTES = 35;
/** Right answers in module 1 (of 22) that send module 2 to the harder route. */
export const HARDER_FROM = 13;
export const MOCK_VERSION = 1;
const KEY = 'mock-v1:sat';
const KEEP = 10;

const LEVELS = ['Easy', 'Normal', 'Hard'];
/** The share of each level in a module: the first mixes them; the second leans one way. */
export const MIXES = {
  first: { Easy: 1 / 3, Normal: 1 / 3, Hard: 1 / 3 },
  easier: { Easy: 0.5, Normal: 0.4, Hard: 0.1 },
  harder: { Easy: 0.1, Normal: 0.4, Hard: 0.5 },
};

/** Split `total` by `shares` ({ key: share }) into whole numbers (largest remainder; ties keep key order). */
export function apportion(total, shares) {
  const keys = Object.keys(shares);
  const sum = keys.reduce((s, k) => s + shares[k], 0);
  const exact = keys.map((k) => (total * shares[k]) / sum);
  const out = Object.fromEntries(keys.map((k, i) => [k, Math.floor(exact[i])]));
  let left = total - keys.reduce((s, k) => s + out[k], 0);
  const order = keys.map((k, i) => i).sort((a, b) => (exact[b] % 1) - (exact[a] % 1) || a - b);
  for (const i of order) {
    if (left <= 0) break;
    out[keys[i]] += 1;
    left -= 1;
  }
  return out;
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
 * Pick one module from the SAT bank (raw questions from src/data/sat): 22 exercises
 * in the real test's domain proportions (8 algebra, 8 advanced math, 3 data, 3
 * geometry) and the level mix of `mix` ('first' | 'easier' | 'harder'). Exercises
 * never answered on this device come first (`answers` from the SAT progress); ids in
 * `exclude` (module 1) are never repeated. A cell short of exercises borrows from the
 * nearest level of the same domain, then from anywhere. Ordered easy to hard, like
 * the real test.
 */
export function pickModule(bank, mix, { answers = {}, exclude = [], random = Math.random } = {}) {
  const levels = MIXES[mix] ?? MIXES.first;
  const skip = new Set(exclude);
  const fresh = (pool) => {
    const s = shuffled(pool, random);
    return [...s.filter((q) => !answers[q.id]), ...s.filter((q) => answers[q.id])];
  };
  const available = bank.filter((q) => !skip.has(q.id) && domainOf(q.satSkill));
  const taken = new Set();
  const chosen = [];
  const take = (pool, n) => {
    const got = pool.filter((q) => !taken.has(q.id)).slice(0, n);
    for (const q of got) { taken.add(q.id); chosen.push(q); }
    return got.length;
  };

  const domains = apportion(MODULE_SIZE, Object.fromEntries(SAT_DOMAINS.map((d) => [d.id, d.share])));
  for (const d of SAT_DOMAINS) {
    const mine = available.filter((q) => domainOf(q.satSkill) === d.id);
    const want = apportion(domains[d.id], levels);
    let short = 0;
    for (const level of LEVELS) short += want[level] - take(fresh(mine.filter((q) => q.difficulty === level)), want[level]);
    // Borrow from the middle level first, then the others, then the whole domain.
    for (const level of ['Normal', ...LEVELS, null]) {
      if (short <= 0) break;
      short -= take(fresh(level ? mine.filter((q) => q.difficulty === level) : mine), short);
    }
  }
  if (chosen.length < MODULE_SIZE) take(fresh(available), MODULE_SIZE - chosen.length);
  const rank = (q) => (LEVELS.indexOf(q.difficulty) + 3) % 3;
  return shuffled(chosen, random).sort((a, b) => rank(a) - rank(b));
}

/** Where module 2 goes after `right1` right answers in module 1. */
export const routeAfter = (right1) => (right1 >= HARDER_FROM ? 'harder' : 'easier');

/**
 * The estimated score, 200–800 in steps of 10, from the right answers of each module
 * and the route. The easier route scales 0–44 right onto 200–600 and the harder one
 * onto 350–800, so a strong module 1 raises the ceiling, as on the real test. It is a
 * rough guide: the real scale depends on each question's statistics.
 */
export function estimateScore(right1, right2, route) {
  const total = Math.max(0, Math.min(2 * MODULE_SIZE, right1 + right2));
  const [low, span] = route === 'harder' ? [350, 450] : [200, 400];
  const score = Math.round((low + (span * total) / (2 * MODULE_SIZE)) / 10) * 10;
  return Math.max(200, Math.min(800, score));
}

/** Right/total per domain id, for the results ({ questions, results: { id: correct } }). */
export function domainResults(questions, results) {
  const out = SAT_DOMAINS.map((d) => ({ domain: d.id, right: 0, total: 0 }));
  for (const q of questions) {
    const row = out.find((r) => r.domain === q.domain);
    if (!row) continue;
    row.total += 1;
    if (results[q.id]) row.right += 1;
  }
  return out.filter((r) => r.total);
}

/** "mm:ss" for a number of milliseconds left (never negative). */
export function clock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

const isRun = (r) => r && typeof r === 'object'
  && typeof r.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.date)
  && Number.isInteger(r.score) && r.score >= 200 && r.score <= 800
  && (r.route === 'easier' || r.route === 'harder')
  && [r.right1, r.right2].every((n) => Number.isInteger(n) && n >= 0 && n <= MODULE_SIZE);

/** Accept anything (old, corrupt or foreign data); return the valid runs, newest first. */
export function normalizeMocks(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== MOCK_VERSION || !Array.isArray(raw.runs)) return [];
  return raw.runs.filter(isRun).slice(0, KEEP)
    .map(({ date, score, route, right1, right2 }) => ({ date, score, route, right1, right2 }));
}

export function loadMocks(storage = browserStorage()) {
  try {
    const raw = storage?.getItem(KEY);
    return raw ? normalizeMocks(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

/** Add a finished mock (newest first, the last 10 kept); false when the device refused. */
export function saveMock(run, { now = new Date(), storage = browserStorage() } = {}) {
  const entry = { ...run, date: dayKey(now) };
  if (!isRun(entry)) return false;
  try {
    const runs = [entry, ...loadMocks(storage)].slice(0, KEEP);
    storage.setItem(KEY, JSON.stringify({ v: MOCK_VERSION, runs }));
    localChanged('sat');
    return true;
  } catch {
    return false;
  }
}

/** Put back the runs joined with the cloud copy (src/account). */
export function replaceMocks(runs, storage = browserStorage()) {
  try {
    storage.setItem(KEY, JSON.stringify({ v: MOCK_VERSION, runs }));
  } catch {
    // Full or blocked storage: the cloud keeps them.
  }
}
