import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { ALL_SAT_QUESTIONS, ALL_SAT_BANKS, SAT_CATEGORIES } from '../SATQuestions.js';
import { entryValue, normalizeEntry, isAnswerCorrect } from '../../utils/answerCheck.js';
import { SAT_DOMAINS, SAT_SKILLS, categoryOf, domainOf } from '../satSkills.js';
import { fromSAT } from '../../practice/question.js';

// Integrity checks for the original SAT bank (src/data/sat/chNN.js and
// src/data/sat/new/chNN.js).
// Originality vs. the official tests is checked separately (it needs the
// official PDFs, which never enter the repo): scripts/sat-bank/check-originality.mjs

const publicDir = path.resolve(__dirname, '../../../public');
const DIFFICULTIES = ['Easy', 'Normal', 'Hard'];

/** Math segments of a MathText string ("$...$", with "\$" as a literal dollar). */
const mathSegments = (s) => String(s).replace(/\\\$/g, '').split('$').filter((_, i) => i % 2 === 1);
const allText = (q) => [q.question, q.hint, q.explanation, ...(q.optionImages ? [] : q.options || [])];

describe('SAT question bank', () => {
  it('has unique, well-formed ids', () => {
    const ids = ALL_SAT_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^ch\d\d-n?\d\d$/);
  });

  it('files every question under a known category and difficulty', () => {
    for (const q of ALL_SAT_QUESTIONS) {
      expect(Object.keys(SAT_CATEGORIES), q.id).toContain(q.category);
      expect(DIFFICULTIES, q.id).toContain(q.difficulty);
      expect(['book', 'rewritten', 'new'], q.id).toContain(q.origin);
      expect(q.id.includes('-n'), q.id).toBe(q.origin === 'new');
    }
    const counted = Object.values(ALL_SAT_BANKS).flatMap((d) => Object.values(d)).flat().length;
    expect(counted).toBe(ALL_SAT_QUESTIONS.length);
  });

  it('maps every question to a Digital SAT skill, in its chapter domain except listed ones', () => {
    // `category` is the book chapter's domain; a few questions test a skill of another domain.
    const otherDomain = ['ch11-08', 'ch11-11']; // linear functions in the functions chapter
    const skills = SAT_SKILLS.map((x) => x.id);
    for (const q of ALL_SAT_QUESTIONS) expect(skills, q.id).toContain(q.satSkill);
    const moved = ALL_SAT_QUESTIONS.filter((q) => categoryOf(domainOf(q.satSkill)) !== q.category).map((q) => q.id);
    expect(moved).toEqual(otherDomain);
  });

  it('covers all 19 skills of the 4 domains', () => {
    expect(SAT_DOMAINS.map((d) => d.category).sort()).toEqual(Object.keys(SAT_CATEGORIES).sort());
    expect(SAT_DOMAINS.reduce((sum, d) => sum + d.share, 0)).toBeCloseTo(1);
    expect(SAT_SKILLS).toHaveLength(19);
    const used = new Set(ALL_SAT_QUESTIONS.map((q) => q.satSkill));
    for (const { id } of SAT_SKILLS) expect(used.has(id), id).toBe(true);
  });

  it('gives every category enough questions at each difficulty', () => {
    for (const [cat, byDiff] of Object.entries(ALL_SAT_BANKS)) {
      for (const d of DIFFICULTIES) expect(byDiff[d].length, `${cat} ${d}`).toBeGreaterThanOrEqual(20);
    }
  });

  it('has a question, hint and explanation for every item', () => {
    for (const q of ALL_SAT_QUESTIONS) {
      expect(q.question.trim(), q.id).not.toBe('');
      expect(q.hint.trim(), `${q.id} hint`).not.toBe('');
      expect(q.explanation.trim(), q.id).not.toBe('');
    }
  });

  it('keeps miles and kilometers distinct in translated questions, including densities', () => {
    for (const q of ALL_SAT_QUESTIONS) {
      const miles = /\bmiles?\b/i.test(q.question);
      const km = /\bkilometers?\b/i.test(q.question);
      if (miles || km) {
        expect(/\bmillas?\b/i.test(q.es.question), q.id).toBe(miles);
        expect(/\bkilómetros?\b/i.test(q.es.question), q.id).toBe(km);
      }
    }
    const deer = ALL_SAT_QUESTIONS.find((q) => q.id === 'ch14-20');
    expect(deer.es.question).toContain('por milla cuadrada');
    expect(deer.correctAnswer).toBe('$' + 3591 / 171 + '$');
  });

  it('checks the revised sample projections independently of option order', () => {
    const cases = {
      'ch19-01': 80 * 0.15, 'ch19-02': (540 - 360) * 7200 / 900,
      'ch19-03': 18 * 500 / 25, 'ch19-n18': 800 * 12 / 50, 'ch19-n20': 3000 * 18 / 120,
      'ch19-n23': 2400 * 3 / 40, 'ch19-n26': 1500 * 4.5, 'ch19-n29': 9200 * 35 / 140,
      'ch19-n32': 18000 * (250 - 40) / 250,
    };
    for (const [id, expected] of Object.entries(cases)) {
      const raw = ALL_SAT_QUESTIONS.find((q) => q.id === id);
      for (const lang of ['es', 'en']) {
        const q = fromSAT(raw, lang);
        const key = q.kind === 'typed' ? q.answer : q.options.find((o) => o.letter === q.answer).text;
        expect(Number(key.replace(/\$|\{,\}/g, '')), id).toBe(expected);
      }
    }
  });

  it('provides Spanish text for the whole bank and preserves its math and choice order', () => {
    const formulas = (text) => mathSegments(text).map((math) => math.replace(/\\text\{[^{}]*\}/g, '\\text{}')).sort();
    const numbers = (text) => (text.match(/(?<!\w)[-+]\d+(?:[.,]\d+)*|\d+(?:[.,]\d+)*/g) ?? []).sort();
    for (const q of ALL_SAT_QUESTIONS) {
      expect(q.es?.question.trim(), q.id).toBeTruthy();
      expect(fromSAT(q, 'es').answer, q.id).toBe(fromSAT(q, 'en').answer);
      const { es, ...english } = q;
      // Formula order can change within a sentence in translation. The formulas
      // themselves, including repeated ones, must carry over exactly.
      const translated = { ...english, ...es };
      const originalText = allText(english);
      expect(allText(translated), q.id).toHaveLength(originalText.length);
      for (const [index, text] of allText(translated).entries()) {
        expect(formulas(text), q.id).toEqual(formulas(originalText[index]));
        expect(numbers(text), q.id).toEqual(numbers(originalText[index]));
        expect(text, q.id).not.toMatch(/ZXQ|⁇|�/);
        const original = String(originalText[index] ?? '');
        const prose = original.replace(/(?<!\\)\$(?:\\.|[^$\\])+?\$/g, '');
        if (/\b[A-Za-z]{3,}\b/.test(prose)) expect(text, q.id).not.toBe(original);
      }
      if (es.options) expect(new Set(es.options).size, q.id).toBe(q.options.length);
      if (q.imageAlt) {
        expect(es.imageAlt?.trim(), q.id).toBeTruthy();
        expect(numbers(es.imageAlt), q.id).toEqual(numbers(q.imageAlt));
      }
      if (q.optionAlts) {
        expect(es.optionAlts, q.id).toHaveLength(q.optionAlts.length);
        for (const [index, alt] of es.optionAlts.entries()) {
          expect(alt.trim(), q.id).toBeTruthy();
          expect(numbers(alt), q.id).toEqual(numbers(q.optionAlts[index]));
        }
      }
    }
  });

  it('multiple choice: four distinct options and the key is one of them', () => {
    for (const q of ALL_SAT_QUESTIONS.filter((x) => x.type === 'multiple-choice')) {
      expect(q.options, q.id).toHaveLength(4);
      expect(new Set(q.options).size, q.id).toBe(4);
      expect(q.options, q.id).toContain(q.correctAnswer);
      expect(isAnswerCorrect(q, q.correctAnswer), q.id).toBe(true);
      if (q.optionImages) expect(q.optionImages, q.id).toHaveLength(4);
    }
  });

  it('student-produced responses: numeric keys that grade as correct', () => {
    for (const q of ALL_SAT_QUESTIONS.filter((x) => x.type === 'free-response')) {
      expect(q.options, q.id).toBeUndefined();
      for (const a of [q.correctAnswer, ...(q.acceptedAnswers || [])]) {
        expect(entryValue(normalizeEntry(a)), `${q.id} key "${a}"`).not.toBeNull();
        expect(isAnswerCorrect(q, a), q.id).toBe(true);
      }
    }
  });

  it('never awards an inexact integer padded to five digits across the written bank', () => {
    const written = ALL_SAT_QUESTIONS.filter((q) => q.type === 'free-response');
    expect(written.length).toBeGreaterThanOrEqual(329);
    for (const q of written) {
      const keys = [q.correctAnswer, ...(q.acceptedAnswers ?? [])].map((key) => entryValue(normalizeEntry(key)));
      for (const key of keys) {
        for (const n of [Math.trunc(key), Math.round(key)]) {
          if (keys.includes(n)) continue;
          const padded = (key < 0 ? '-' : '') + String(Math.abs(n)).padStart(5, '0');
          expect(isAnswerCorrect(q, padded), q.id + ' / ' + padded).toBe(false);
        }
      }
    }
  });

  it('every figure file exists', () => {
    for (const q of ALL_SAT_QUESTIONS) {
      if (q.image) expect(q.imageAlt, q.id).toMatch(/^[A-Z0-9L].{20,}\.$/);
      if (q.optionImages) expect(q.optionAlts?.every((alt) => alt && alt.length > 20), q.id).toBe(true);
      for (const src of [q.image, ...(q.optionImages || [])].filter(Boolean)) {
        expect(fs.existsSync(path.join(publicDir, src)), `${q.id}: ${src}`).toBe(true);
      }
    }
  });

  it('uses no LaTeX that KaTeX silently prints as text', () => {
    // e.g. \begin{aligned}[t]: KaTeX ignores the [t] option and shows "[t]".
    for (const q of ALL_SAT_QUESTIONS) {
      for (const text of allText(q)) expect(String(text), q.id).not.toMatch(/\\begin\{(aligned|array)\}\[/);
    }
  });

  it('all math renders in KaTeX without errors', () => {
    for (const q of ALL_SAT_QUESTIONS) {
      for (const text of allText(q)) {
        expect(String(text).replace(/\\\$/g, '').split('$').length % 2, `${q.id}: unbalanced $`).toBe(1);
        for (const m of mathSegments(text)) {
          expect(() => katex.renderToString(m, { throwOnError: true, trust: false }), `${q.id}: ${m}`).not.toThrow();
        }
      }
    }
  });
});
