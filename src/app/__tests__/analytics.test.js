import { describe, expect, it } from 'vitest';
import { stripUrl } from '../analytics';

describe('analytics', () => {
  it('sends addresses without query strings or fragments', () => {
    expect(stripUrl('https://x.app/sat/practicar?q=secret#t')).toBe('https://x.app/sat/practicar');
    expect(stripUrl('https://x.app/')).toBe('https://x.app/');
  });
});
