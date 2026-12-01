import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderTokens, SOURCE, THEME_CSS, TOKENS_CSS } from '../../../scripts/brand/build-tokens.mjs';

const tokens = JSON.parse(readFileSync(SOURCE, 'utf8'));
// Git may check the generated files out with CRLF on Windows.
const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

// WCAG 2.1 relative luminance and contrast ratio.
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum]: 4.5 for text (1.4.3), 3 for control edges and focus (1.4.11).
const PAIRS = [
  ...['paper', 'surface', 'accent-soft', 'correct-soft', 'wrong-soft'].map((bg) => ['ink', bg, 4.5]),
  ['muted', 'paper', 4.5], ['muted', 'surface', 4.5],
  ['accent', 'paper', 4.5], ['accent', 'surface', 4.5], ['accent', 'accent-soft', 4.5],
  ['on-accent', 'accent', 4.5],
  ['correct', 'paper', 4.5], ['correct', 'surface', 4.5], ['correct', 'correct-soft', 4.5],
  ['wrong', 'paper', 4.5], ['wrong', 'surface', 4.5], ['wrong', 'wrong-soft', 4.5],
  ['control', 'paper', 3], ['control', 'surface', 3],
  ['focus', 'paper', 3], ['focus', 'surface', 3],
];

describe('Cuaderno tokens', () => {
  for (const mode of ['light', 'dark']) {
    const palette = tokens.color[mode];
    it(`${mode}: every text and control pair meets WCAG 2.1 AA`, () => {
      const failures = PAIRS
        .map(([fg, bg, min]) => ({ fg, bg, min, ratio: contrast(palette[fg], palette[bg]) }))
        .filter((p) => p.ratio < p.min)
        .map((p) => `${p.fg} on ${p.bg}: ${p.ratio.toFixed(2)} < ${p.min}`);
      expect(failures).toEqual([]);
    });
  }

  it('light and dark define the same colours', () => {
    expect(Object.keys(tokens.color.dark)).toEqual(Object.keys(tokens.color.light));
  });

  it('generated CSS is up to date (run `npm run tokens`)', () => {
    const { tokensCss, themeCss } = renderTokens(tokens);
    expect(read(TOKENS_CSS)).toBe(tokensCss);
    expect(read(THEME_CSS)).toBe(themeCss);
  });
});
