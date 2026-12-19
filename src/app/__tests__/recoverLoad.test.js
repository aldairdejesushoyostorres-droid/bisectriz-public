import { afterEach, expect, it, vi } from 'vitest';
import { hasNewBuild, refreshOfflineShell } from '../recoverLoad';

afterEach(() => {
  document.head.querySelector('script[data-qa]')?.remove();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it('recognizes a changed entry without reporting a failed connection as an update', async () => {
  const entry = document.createElement('script');
  entry.dataset.qa = 'entry';
  entry.type = 'module';
  entry.src = '/assets/index-old.js';
  document.head.append(entry);
  const html = (text) => new Response(text, { headers: { 'content-type': 'text/html' } });
  const request = vi.fn()
    .mockResolvedValueOnce(html(entry.outerHTML))
    .mockResolvedValueOnce(html('Offline'))
    .mockRejectedValueOnce(new Error('Network error'))
    .mockResolvedValueOnce(html('<script type="module" src="/assets/index-xY_2-9.js"></script>'));
  vi.stubGlobal('fetch', request);
  for (const expected of [false, false, false, true]) {
    expect(await hasNewBuild()).toBe(expected);
  }
  expect(request).toHaveBeenCalledWith('/?check-version=1', expect.objectContaining({
    cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
  }));
});

it('waits for the updated offline shell to activate', async () => {
  const worker = Object.assign(new EventTarget(), { state: 'installing' });
  const registration = { update: vi.fn(async () => { registration.installing = worker; }) };
  vi.stubGlobal('navigator', { serviceWorker: { controller: {}, getRegistration: async () => registration } });
  const done = vi.fn();
  const result = refreshOfflineShell().then(done);
  await vi.waitFor(() => expect(registration.update).toHaveBeenCalledOnce());
  expect(done).not.toHaveBeenCalled();
  worker.state = 'activated';
  worker.dispatchEvent(new Event('statechange'));
  await result;
  expect(done).toHaveBeenCalledOnce();
});

it('allows a manual reload even if an update fails or hangs', async () => {
  vi.useFakeTimers();
  const getRegistration = vi.fn().mockRejectedValueOnce(new Error('Unavailable'))
    .mockReturnValueOnce(new Promise(() => {}));
  vi.stubGlobal('navigator', { serviceWorker: { controller: {}, getRegistration } });
  await expect(refreshOfflineShell()).resolves.toBeUndefined();
  const pending = refreshOfflineShell();
  await vi.advanceTimersByTimeAsync(3500);
  await expect(pending).resolves.toBeUndefined();
  expect(vi.getTimerCount()).toBe(0);
});
