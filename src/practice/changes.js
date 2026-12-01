// Tells whoever listens that something saved on this device changed (the cloud sync,
// when there is an account). Kept apart from storage so that saving stays free of
// anything about accounts.
const listeners = new Set();

export function onLocalChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function localChanged(module) {
  for (const listener of listeners) listener(module);
}
