// Only on a load failure. Workbox serves '/' from its precache even with no-store.
// A non-tracking query prevents that match. Do not forward the current URL.
export async function hasNewBuild(signal) {
  const current = document.querySelector('script[type="module"][src^="/assets/index-"]')?.getAttribute('src');
  if (!current) return false;
  try {
    const response = await fetch('/?check-version=1', {
      cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error', signal,
    });
    if (!response.ok || !response.headers.get('content-type')?.startsWith('text/html')) return false;
    const next = (await response.text()).match(/<script\b[^>]*\bsrc="(\/assets\/index-[\w-]+\.js)"/)?.[1];
    return Boolean(next && next !== current);
  } catch {
    return false;
  }
}

// A controlling worker may still serve the old index. Let an update take over
// before the user's reload, without blocking recovery on a stalled installation.
export async function refreshOfflineShell() {
  let timer;
  const controller = new AbortController();
  const update = async () => {
    const workers = navigator.serviceWorker;
    if (!workers?.controller) return;
    const registration = await workers.getRegistration();
    if (!registration || controller.signal.aborted) return;
    if (!registration.installing && !registration.waiting) await registration.update();
    const pending = registration.installing ?? registration.waiting ?? registration.active;
    if (!pending || controller.signal.aborted) return;
    await new Promise((resolve) => {
      const check = () => {
        if (pending.state === 'activated' || pending.state === 'redundant') resolve();
      };
      pending.addEventListener('statechange', check, { signal: controller.signal });
      check();
    });
  };
  try {
    await Promise.race([update(), new Promise((resolve) => { timer = setTimeout(resolve, 3500); })]);
  } catch {
    // Offline mode is optional. A failed update must not disable the reload.
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}
