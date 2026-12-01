import { beforeEach, describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { ThemeProvider, useTheme } from '../theme';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('ThemeProvider', () => {
  it('follows the device until the student pins a theme', () => {
    const { result } = renderHook(() => useTheme(), { wrapper: ThemeProvider });
    expect(result.current.preference).toBe('system');
    expect(document.documentElement).not.toHaveAttribute('data-theme');

    act(() => result.current.setPreference('dark'));
    expect(result.current.resolved).toBe('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('bisectriz-theme')).toBe('dark');

    act(() => result.current.setPreference('system'));
    expect(document.documentElement).not.toHaveAttribute('data-theme');
  });

  it('ignores unknown values', () => {
    localStorage.setItem('bisectriz-theme', 'sepia');
    const { result } = renderHook(() => useTheme(), { wrapper: ThemeProvider });
    expect(result.current.preference).toBe('system');
    act(() => result.current.setPreference('neon'));
    expect(result.current.preference).toBe('system');
  });
});
