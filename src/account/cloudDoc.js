import { browserStorage } from '../app/browserStorage';
// The cloud copy of one path: its progress plus the results saved apart on the
// device (diagnostic and mocks for the SAT, exams for the Olimpiada). One JSON
// document per path (supabase/schema.sql, table `progress`, capped at 256 KB).
import { DIAGNOSTIC_VERSION, loadDiagnostic, normalizeDiagnostic, replaceDiagnostic } from '../practice/diagnostic';
import { MOCK_VERSION, loadMocks, normalizeMocks, replaceMocks } from '../practice/mock';
import { EXAM_VERSION, loadExams, normalizeExams, replaceExams } from '../practice/olimpiadaExam';
import { mergeProgress, PROGRESS_VERSION } from '../practice/progress';
import { loadProgress, saveProgress } from '../practice/storage';

const KEEP_RUNS = 10;

export function needsUpdate(module, cloud) {
  return cloud?.v > PROGRESS_VERSION || (module === 'sat' && cloud?.diagnostic?.v > DIAGNOSTIC_VERSION);
}

export function localDoc(module, storage = browserStorage()) {
  const doc = loadProgress(module, storage);
  if (module === 'sat') {
    doc.diagnostic = loadDiagnostic(storage);
    doc.mocks = loadMocks(storage);
  }
  if (module === 'olympiad') doc.exams = loadExams(storage);
  return doc;
}

const descending = (x, y) => x === y ? 0 : x > y ? -1 : 1;

// Stable for legacy records and ties, independent of device connection order.
function newestFirst(a, b) {
  return descending(a.date, b.date)
    || descending(a.completedAt ?? 0, b.completedAt ?? 0)
    || descending(a.attemptId ?? '', b.attemptId ?? '')
    || descending(canonical(a), canonical(b));
}

function mergeRuns(a, b) {
  const seen = new Set();
  const scores = new Set();
  return [...a, ...b].sort(newestFirst).filter((run) => {
    const key = canonical({ ...run, completedAt: undefined, attemptId: undefined });
    // An older client may have stripped the ID from a copy of a new run.
    if (run.attemptId ? seen.has(run.attemptId) : scores.has(key)) return false;
    if (run.attemptId) seen.add(run.attemptId);
    scores.add(key);
    return true;
  }).slice(0, KEEP_RUNS);
}

const newerDiagnostic = (a, b) => [a, b].filter(Boolean).sort(newestFirst)[0] ?? null;

/** Join two copies; nothing either of them holds is lost (see mergeProgress). */
export function mergeDocs(module, local, cloud) {
  const merged = mergeProgress(local, cloud);
  if (module === 'sat') {
    merged.diagnostic = newerDiagnostic(
      normalizeDiagnostic(local?.diagnostic ?? null),
      normalizeDiagnostic(cloud?.diagnostic ?? null),
    );
    merged.mocks = mergeRuns(
      normalizeMocks({ v: MOCK_VERSION, runs: local?.mocks ?? [] }),
      normalizeMocks({ v: MOCK_VERSION, runs: cloud?.mocks ?? [] }),
    );
  }
  if (module === 'olympiad') {
    merged.exams = mergeRuns(
      normalizeExams({ v: EXAM_VERSION, runs: local?.exams ?? [] }),
      normalizeExams({ v: EXAM_VERSION, runs: cloud?.exams ?? [] }),
    );
  }
  return merged;
}

export function writeDoc(module, doc, storage = browserStorage()) {
  saveProgress(module, doc, storage);
  if (module === 'sat') {
    if (doc.diagnostic?.v === DIAGNOSTIC_VERSION) replaceDiagnostic(doc.diagnostic, storage);
    replaceMocks(doc.mocks ?? [], storage);
  }
  if (module === 'olympiad') replaceExams(doc.exams ?? [], storage);
}

// JSON with its keys sorted: two copies are the same whatever order they were built in.
function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') {
    const entries = Object.keys(value).filter((k) => value[k] !== undefined).sort();
    return `{${entries.map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

export const sameDoc = (a, b) => canonical(a) === canonical(b);

export const isEmptyDoc = (doc) => !Object.keys(doc.answers ?? {}).length
  && !doc.streak?.lastDate
  && !doc.diagnostic
  && !doc.mocks?.length
  && !doc.exams?.length;
