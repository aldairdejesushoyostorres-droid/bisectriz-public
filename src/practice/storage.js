import { browserStorage } from '../app/browserStorage';
// Progress on this device (localStorage), one key per path. Reads never throw:
// private mode, blocked storage or corrupt data all read as empty progress, and
// a failed write is reported to the caller instead of crashing the session.
import { localChanged } from './changes';
import { MODULES, emptyProgress, normalizeProgress } from './progress';

const keyFor = (module) => `progress-v1:${module}`;

function assertModule(module) {
  if (!MODULES.includes(module)) throw new Error(`Unknown progress module: ${module}`);
}

export function loadProgress(module, storage = browserStorage()) {
  assertModule(module);
  try {
    const raw = storage?.getItem(keyFor(module));
    return raw ? normalizeProgress(JSON.parse(raw)) : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/** Save; returns false when the device refused (full or blocked storage). */
export function saveProgress(module, progress, storage = browserStorage()) {
  assertModule(module);
  try {
    storage.setItem(keyFor(module), JSON.stringify(normalizeProgress(progress)));
    localChanged(module);
    return true;
  } catch {
    return false;
  }
}
