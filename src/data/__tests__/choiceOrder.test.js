import { describe, expect, it } from 'vitest';
import { ALL_SAT_QUESTIONS } from '../SATQuestions';
import { CHOICE_ORDER } from '../sat/choiceOrder';
import { fromSAT, isCorrect } from '../../practice/question';

const letters = 'abcd';
const choices = ALL_SAT_QUESTIONS.filter((q) => q.type === 'multiple-choice');

describe('SAT display order', () => {
  it('lists only existing multiple-choice items, with each source index exactly once', () => {
    const byId = new Map(choices.map((q) => [q.id, q]));
    for (const [id, order] of Object.entries(CHOICE_ORDER)) {
      expect(byId.get(id)?.choiceOrder, id).toBe(order);
      expect([...order].sort().join(''), id).toBe(letters);
    }
  });

  it('keeps every option, translation, figure, accessible description and grade together', () => {
    for (const q of choices) {
      const en = fromSAT(q, 'en');
      const es = fromSAT(q, 'es');
      expect(en.options.map((o) => o.letter).join(''), q.id).toBe(letters);
      const indices = en.options.map((o) => q.options.indexOf(o.text));
      expect([...indices].sort(), q.id).toEqual([0, 1, 2, 3]);
      for (const [position, i] of indices.entries()) {
        const letter = letters[position];
        const image = q.optionImages?.[i] ?? null;
        expect(en.options[position], q.id).toMatchObject({ image, alt: q.optionAlts?.[i] ?? null });
        expect(es.options[position], q.id).toEqual({
          letter, image, text: q.es.options?.[i] ?? q.options[i],
          alt: q.es.optionAlts?.[i] ?? q.optionAlts?.[i] ?? null,
        });
        const correct = q.options[i] === q.correctAnswer;
        expect(isCorrect(en, letter), q.id).toBe(correct);
        expect(isCorrect(es, letter), q.id).toBe(correct);
      }
    }
  });

  it('keeps positions explicitly referenced in solutions', () => {
    // These solutions refer to distractors by ordinal instead of letter.
    for (const id of [
      'ch05-n31', 'ch06-n03', 'ch06-n23', 'ch07-n25', 'ch07-n47',
      'ch08-n20', 'ch08-n57', 'ch13-n10', 'ch19-n07', 'ch23-n13',
    ]) expect(CHOICE_ORDER[id], id).toBeUndefined();

    for (const q of choices.filter((item) => item.choiceOrder)) {
      for (const lang of ['es', 'en']) {
        const view = fromSAT(q, lang);
        // In the original chapters standalone capital letters may name
        // distractors. Treat them conservatively, even in formulas.
        const prose = [view.statement, view.hint, view.explanation, view.others].join(' ');
        const references = q.origin === 'new'
          ? [...prose.matchAll(/\b(?:[Cc]hoice|[Oo]ption|[Oo]pción|[Rr]espuesta) ([A-D])\b/g)].map((m) => m[1])
          : prose.match(/\b[A-D]\b/g) ?? [];
        for (const ref of references) {
          const source = ref.toLowerCase();
          expect(q.choiceOrder[letters.indexOf(source)], q.id).toBe(source);
        }
      }
    }
  });

  it('balances the displayed keys overall and by skill, difficulty and domain', () => {
    const groups = new Map();
    for (const raw of choices) {
      const { domain, skill, level, answer } = fromSAT(raw);
      for (const group of ['all', skill, level, domain, domain + '/' + level, raw.origin === 'new' ? 'new' : 'original']) {
        if (!groups.has(group)) groups.set(group, { a: 0, b: 0, c: 0, d: 0 });
        groups.get(group)[answer]++;
      }
    }
    for (const [name, count] of groups) {
      const totals = Object.values(count);
      expect(Math.max(...totals) - Math.min(...totals), name + ' ' + totals).toBeLessThanOrEqual(1);
    }
  });
});
