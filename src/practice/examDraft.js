// Only this tab can resume a timed attempt. Never include its answers in the
// progress document. Store IDs, not the bank, and keep the original end time.
import { gradeKey } from '../data/olimpiada/schema';
import { withExtraTime } from './extraTime';

const scopes = ['sat', 'primary', 'secondary'];
const key = (scope) => 'timed-draft:' + scope;
const ids = (rows) => rows.map((row) => row.id);
const order = (rows) => rows.map((row) => row.choiceOrder ?? '').join('|');

export function discardDraft(scope) {
  try { sessionStorage.removeItem(key(scope)); } catch { /* Storage blocked. */ }
}

export function clearExamDrafts() {
  scopes.forEach(discardDraft);
}

export function retainDraftOwner(owner) {
  for (const scope of scopes) {
    try {
      const raw = sessionStorage.getItem(key(scope));
      if (raw && JSON.parse(raw)?.owner !== owner) discardDraft(scope);
    } catch { discardDraft(scope); }
  }
}

export function saveDraft({ scope, owner, first, second = [], ...details }, active = null) {
  try {
    sessionStorage.setItem(key(scope), JSON.stringify({
      v: 1, owner, ...details, first: ids(first), second: ids(second),
      order: order([...first, ...second]), active,
    }));
    return true;
  } catch {
    // Don't resume a stale snapshot after a failed write.
    discardDraft(scope);
    return false;
  }
}

function validAnswers(answers, rows, sat) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return false;
  return Object.entries(answers).every(([id, value]) => {
    const row = rows.find((q) => q.id === id);
    if (!row || typeof value !== 'string') return false;
    if (!value || row.type === 'free-response') return true;
    return sat ? /^[a-d]$/.test(value) : /^[A-E]$/.test(value);
  });
}

function restore(data, scope, owner, bank, size, minutes) {
  if (!data || data.v !== 1 || data.owner !== owner || typeof data.extra !== 'boolean') return null;
  const sat = scope === 'sat';
  const { phase, active, grade } = data;
  if (sat ? !['module1', 'pause', 'module2'].includes(phase) : phase !== 'exam') return null;
  const two = sat && phase !== 'module1';
  if (!Array.isArray(data.first) || data.first.length !== size
    || !Array.isArray(data.second) || data.second.length !== (two ? size : 0)) return null;
  const byId = new Map(bank.map((q) => [q.id, q]));
  const first = data.first.map((id) => byId.get(id));
  const second = data.second.map((id) => byId.get(id));
  const rows = [...first, ...second];
  if (new Set(rows).size !== rows.length || rows.some((q) => !q) || data.order !== order(rows)) return null;
  if (!sat && first.some((p) => p.stage !== scope || gradeKey(p) !== grade)) return null;
  if (two && !validAnswers(data.completed, first, true)) return null;
  if (phase !== 'pause') {
    const current = two ? second : first;
    if (!active || !Number.isInteger(active.index) || !current[active.index]
      || !Number.isSafeInteger(active.deadline) || active.deadline <= 0
      || active.deadline > Date.now() + withExtraTime(minutes, data.extra) * 60000
      || !Array.isArray(active.flagged) || !active.flagged.every((id) => current.some((q) => q.id === id))
      || !validAnswers(active.given, current, sat)) return null;
  }
  return { first, second, grade, phase, extra: data.extra, completed: two ? data.completed : {},
    active: phase === 'pause' ? null : active, timeUp: data.timeUp === true, saveFailed: data.saveFailed === true };
}

export function loadDraft(scope, owner, bank, size, minutes) {
  try {
    const raw = sessionStorage.getItem(key(scope));
    if (!raw) return null;
    const draft = restore(JSON.parse(raw), scope, owner, bank, size, minutes);
    if (draft) return draft;
  } catch { /* Missing storage or invalid JSON. */ }
  discardDraft(scope);
  return null;
}
