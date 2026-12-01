import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerOfflineWorker } from '../registerOfflineWorker';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('offline worker registration', () => {
  it('registers the worker at the app scope', async () => {
    const register = vi.fn().mockResolvedValue({});
    vi.stubGlobal('navigator', { serviceWorker: { register } });

    await registerOfflineWorker();

    expect(register).toHaveBeenCalledOnce();
    expect(register).toHaveBeenCalledWith('/sw.js', { scope: '/' });
  });

  it('handles a rejected registration without propagating the rejection', async () => {
    const error = new Error('Rejected');
    vi.stubGlobal('navigator', { serviceWorker: { register: vi.fn().mockRejectedValue(error) } });
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await expect(registerOfflineWorker()).resolves.toBeUndefined();

    expect(warn).toHaveBeenCalledWith('Could not enable offline mode', error);
  });

  it('works when the browser does not support service workers', async () => {
    vi.stubGlobal('navigator', {});

    await expect(registerOfflineWorker()).resolves.toBeUndefined();
  });
});
