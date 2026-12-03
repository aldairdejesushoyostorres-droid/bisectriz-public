// Browsers can deny access to the storage property itself, before getItem runs.
export function browserStorage() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}
