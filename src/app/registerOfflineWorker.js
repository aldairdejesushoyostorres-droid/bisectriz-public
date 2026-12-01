// Offline caching is optional. Some browsers decline to register the worker.
export async function registerOfflineWorker() {
  if (!('serviceWorker' in navigator)) return;

  const scope = import.meta.env.BASE_URL;
  try {
    await navigator.serviceWorker.register(`${scope}sw.js`, { scope });
  } catch (error) {
    console.warn('Could not enable offline mode', error);
  }
}
