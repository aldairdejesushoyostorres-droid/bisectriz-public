import { describe, it, expect } from 'vitest';
import { isAnswerCorrect, normalizeEntry, entryValue } from '../answerCheck.js';

const fr = (correctAnswer, extra) => ({ type: 'free-response', correctAnswer, ...extra });
const mc = { type: 'multiple-choice', correctAnswer: '$30$', options: ['$6$', '$30$', '$450$', '$900$'] };

describe('normalizeEntry / entryValue', () => {
  it('strips math formatting, spaces, commas and plus signs', () => {
    expect(normalizeEntry('$30$')).toBe('30');
    expect(normalizeEntry(' 1,200 ')).toBe('1200');
    expect(normalizeEntry('$\\frac{3}{4}$')).toBe('3/4');
    expect(normalizeEntry('$-\\dfrac{7}{2}$')).toBe('-7/2');
    expect(normalizeEntry('+5')).toBe('5');
    expect(normalizeEntry('−4')).toBe('-4');
  });

  it('reads decimals and fractions, rejects everything else', () => {
    expect(entryValue('.5')).toBe(0.5);
    expect(entryValue('-3/4')).toBe(-0.75);
    expect(entryValue('1/0')).toBeNull();
    expect(entryValue('x+1')).toBeNull();
    expect(entryValue('1 1/2')).toBeNull();
  });
});

describe('isAnswerCorrect', () => {
  it('multiple choice needs the exact option', () => {
    expect(isAnswerCorrect(mc, '$30$')).toBe(true);
    expect(isAnswerCorrect(mc, '$6$')).toBe(false);
    expect(isAnswerCorrect(mc, undefined)).toBe(false);
  });

  it('accepts a typed answer even when the key uses math formatting', () => {
    expect(isAnswerCorrect(fr('$30$'), '30')).toBe(true);
    expect(isAnswerCorrect(fr('30'), ' 30 ')).toBe(true);
    expect(isAnswerCorrect(fr('1200'), '1,200')).toBe(true);
  });

  it('treats equivalent fractions and decimals as equal', () => {
    expect(isAnswerCorrect(fr('1/2'), '.5')).toBe(true);
    expect(isAnswerCorrect(fr('1/2'), '0.5')).toBe(true);
    expect(isAnswerCorrect(fr('0.5'), '2/4')).toBe(true);
    expect(isAnswerCorrect(fr('-7/2'), '-3.5')).toBe(true);
    expect(isAnswerCorrect(fr('$\\frac{3}{4}$'), '.75')).toBe(true);
  });

  it('applies the SAT rule for decimals that do not fit: fill the box, round or truncate', () => {
    const q = fr('2/3');
    for (const ok of ['2/3', '.6666', '.6667', '0.666', '0.667', '4/6']) expect(isAnswerCorrect(q, ok)).toBe(true);
    for (const bad of ['.66', '.67', '0.66', '0.67', '.6']) expect(isAnswerCorrect(q, bad)).toBe(false);

    const neg = fr('-2/3');
    for (const ok of ['-.6666', '-.6667', '-0.666', '-0.667']) expect(isAnswerCorrect(neg, ok)).toBe(true);
    for (const bad of ['-.66', '-.67']) expect(isAnswerCorrect(neg, bad)).toBe(false);
  });

  it('rejects wrong values and non-numbers', () => {
    expect(isAnswerCorrect(fr('25'), '24')).toBe(false);
    expect(isAnswerCorrect(fr('25'), 'twenty-five')).toBe(false);
    expect(isAnswerCorrect(fr('25'), '')).toBe(false);
    expect(isAnswerCorrect(fr('8'), '1 1/2')).toBe(false);
  });

  it('accepts any listed alternative answer', () => {
    const q = fr('3', { acceptedAnswers: ['-5'] });
    expect(isAnswerCorrect(q, '3')).toBe(true);
    expect(isAnswerCorrect(q, '-5')).toBe(true);
    expect(isAnswerCorrect(q, '5')).toBe(false);
  });
});
