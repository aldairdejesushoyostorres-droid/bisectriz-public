// Keeps this device and the cloud joined while someone is signed in. Practice never
// waits for it: saving stays local, and this follows behind, at most once every 5 s
// (the database refuses two writes to a row within 2 s).
//
// Each conditional write uses the version read at the start of the pass.
// A competing write leaves the module pending for a fresh read and merge.
import { onLocalChange } from '../practice/changes';
import { MODULES, PROGRESS_VERSION } from '../practice/progress';
import { isEmptyDoc, localDoc, mergeDocs, sameDoc, writeDoc } from './cloudDoc';

export const SYNC_DELAY_MS = 5_000;
export const OFFLINE_RETRY_MS = 60_000;
const STALE_MS = 5 * 60_000;

const isThrottled = (error) => error?.code === '54000' || /too_many_writes/.test(error?.message ?? '');

export function createSync({ api, userId, onState = () => {}, storage = globalThis.localStorage }) {
  const dirty = new Set();
  let timer = null;
  let running = null;
  let writing = false;
  let stopped = false;
  let lastPass = 0;
  let unlisten = () => {};

  const schedule = (ms) => {
    if (timer !== null || stopped) return;
    timer = setTimeout(() => {
      timer = null;
      run();
    }, ms);
  };

  const pass = async (modules) => {
    onState({ status: 'syncing' });
    try {
      const rows = await api.pull(userId, modules);
      const cloudCopies = new Map(rows.map((row) => [row.module, row]));
      for (const module of modules) {
        if (stopped) return false;
        const row = cloudCopies.get(module);
        const cloud = row?.data ?? null;
        // Written by a newer version of the app: leave it alone until this one updates.
        if (cloud && cloud.v > PROGRESS_VERSION) continue;
        // No await from the read to the write: an answer saved meanwhile cannot be lost.
        const local = localDoc(module, storage);
        const merged = mergeDocs(module, local, cloud);
        if (!sameDoc(merged, local)) {
          writing = true;
          try {
            writeDoc(module, merged, storage);
          } finally {
            writing = false;
          }
        }
        if (sameDoc(merged, cloud) || (!cloud && isEmptyDoc(merged))) continue;
        const saved = await api.push(userId, module, merged, row ? row.updated_at : null);
        if (!saved) dirty.add(module);
      }
      if (stopped || dirty.size) return false;
      lastPass = Date.now();
      onState({ status: 'saved' });
      return true;
    } catch (error) {
      modules.forEach((module) => dirty.add(module));
      const throttled = isThrottled(error);
      if (!stopped) onState({ status: throttled ? 'syncing' : 'offline' });
      schedule(throttled ? SYNC_DELAY_MS : OFFLINE_RETRY_MS);
      return false;
    }
  };

  function run() {
    if (running) return running;
    if (!dirty.size || stopped) return Promise.resolve(true);
    const modules = [...dirty];
    dirty.clear();
    running = pass(modules).finally(() => {
      running = null;
      if (dirty.size) schedule(SYNC_DELAY_MS);
    });
    return running;
  }

  const everything = () => {
    MODULES.forEach((module) => dirty.add(module));
    return run();
  };

  const onVisibility = () => {
    if (document.visibilityState === 'hidden') run();
    else if (Date.now() - lastPass > STALE_MS) everything();
  };
  const onOnline = () => run();

  return {
    /** Join both copies now, and follow every change from here on. */
    start() {
      const stopListening = onLocalChange((module) => {
        if (writing) return;
        dirty.add(module);
        schedule(SYNC_DELAY_MS);
      });
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener('online', onOnline);
      unlisten = () => {
        stopListening();
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('online', onOnline);
      };
      return everything();
    },
    /** Send what is pending now. True when the cloud has everything. */
    async flush() {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      if (running) await running;
      await run();
      return !dirty.size;
    },
    stop() {
      stopped = true;
      if (timer !== null) clearTimeout(timer);
      timer = null;
      unlisten();
    },
  };
}
