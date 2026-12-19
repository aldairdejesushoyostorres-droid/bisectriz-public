import { browserStorage } from '../app/browserStorage';
// The SAT diagnostic (PLAN F3-4): one Normal-level exercise per Digital SAT skill
// (19), then a study plan by skill. What it found lives on the device, apart from
// the practice progress (whose answers it also records, like any session):
//
//   { v: 1, date: 'YYYY-MM-DD', skills: { [skillId]: true | false } }
//
// Pure functions, except loadDiagnostic/saveDiagnostic, which never throw.
import { SAT_DOMAINS, SAT_SKILLS } from '../data/satSkills';
import { localChanged } from './changes';
import { completion, completionFields } from './completion';

export const DIAGNOSTIC_VERSION = 1;
export const DIAGNOSTIC_LEVEL = 'Normal';
const KEY = 'diagnostic-v1:sat';

/**
 * One exercise per skill, in blueprint order (domain by domain). A skill with no
 * Normal exercise falls back to any level, so the diagnostic always covers all 19.
 */
export function pickDiagnostic(bank, { answers = {}, random = Math.random } = {}) {
  const chosen = [];
  for (const { id } of SAT_SKILLS) {
    const mine = bank.filter((q) => q.satSkill === id);
    const normal = mine.filter((q) => q.difficulty === DIAGNOSTIC_LEVEL);
    const pool = normal.length ? normal : mine;
    if (!pool.length) continue;
    // Prefer a fresh question on a retake, then the least recently attempted.
    const last = (q) => answers[q.id]?.answeredAt ?? (answers[q.id] ? 0 : -1);
    const oldest = Math.min(...pool.map(last));
    const candidates = pool.filter((q) => last(q) === oldest);
    chosen.push(candidates[Math.floor(random() * candidates.length)]);
  }
  return chosen;
}

/** The share of the real test that one skill stands for (its domain's share, split evenly). */
export function skillWeight(skillId) {
  const skill = SAT_SKILLS.find((s) => s.id === skillId);
  if (!skill) return 0;
  const domain = SAT_DOMAINS.find((d) => d.id === skill.domain);
  return domain.share / SAT_SKILLS.filter((s) => s.domain === skill.domain).length;
}

/** Practice on one skill (PracticePage reads ?habilidad=). */
export const skillPracticeTo = (skill) => `/sat/practicar?habilidad=${encodeURIComponent(skill)}`;

/** Right/wrong per skill from a finished diagnostic ({ questionId: correct } + its questions). */
export function skillResults(questions, results) {
  const skills = {};
  for (const q of questions) if (q.skill) skills[q.skill] = Boolean(results[q.id]);
  return skills;
}

/**
 * The study plan: the skills to work on first (missed, the ones that weigh most on
 * the test first) and the ones already solid. Skills not in `skills` are left out.
 */
export function studyPlan(skills) {
  const order = SAT_SKILLS.map((s) => s.id).filter((id) => id in skills);
  const focus = order
    .filter((id) => !skills[id])
    .sort((a, b) => skillWeight(b) - skillWeight(a) || order.indexOf(a) - order.indexOf(b));
  const solid = order.filter((id) => skills[id]);
  return { focus, solid, right: solid.length, total: order.length };
}

/** Accept anything (old, corrupt or foreign data); return a valid diagnostic or null. */
export function normalizeDiagnostic(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== DIAGNOSTIC_VERSION) return null;
  if (typeof raw.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw.date)) return null;
  const known = new Set(SAT_SKILLS.map((s) => s.id));
  const skills = {};
  for (const [id, ok] of Object.entries(raw.skills && typeof raw.skills === 'object' ? raw.skills : {})) {
    if (known.has(id) && typeof ok === 'boolean') skills[id] = ok;
  }
  return Object.keys(skills).length ? { v: DIAGNOSTIC_VERSION, date: raw.date, skills, ...completionFields(raw) } : null;
}

export function loadDiagnostic(storage = browserStorage()) {
  try {
    const raw = storage?.getItem(KEY);
    return raw ? normalizeDiagnostic(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

/** Save; returns false when the device refused (full or blocked storage). */
export function saveDiagnostic(skills, { now = new Date(), storage = browserStorage() } = {}) {
  const clean = normalizeDiagnostic({ v: DIAGNOSTIC_VERSION, ...completion(now), skills });
  if (!clean) return false;
  try {
    storage.setItem(KEY, JSON.stringify(clean));
    localChanged('sat');
    return true;
  } catch {
    return false;
  }
}

/** Put back a diagnostic joined with the cloud copy (src/account). */
export function replaceDiagnostic(diagnostic, storage = browserStorage()) {
  const clean = normalizeDiagnostic(diagnostic);
  if (!clean) return;
  try {
    storage.setItem(KEY, JSON.stringify(clean));
  } catch {
    // Full or blocked storage: the cloud keeps it.
  }
}
