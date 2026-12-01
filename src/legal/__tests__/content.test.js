import { describe, expect, it } from 'vitest';
import { LEGAL } from '../content';

// The two languages must say the same things: same sections, same paragraph counts.
describe('legal texts', () => {
  it('mirror each other in Spanish and English', () => {
    for (const doc of ['privacy', 'terms']) {
      const es = LEGAL.es[doc].sections.map((s) => s.body.length);
      const en = LEGAL.en[doc].sections.map((s) => s.body.length);
      expect(en, doc).toEqual(es);
    }
    expect(Object.keys(LEGAL.en).sort()).toEqual(Object.keys(LEGAL.es).sort());
  });
});
