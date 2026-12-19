// SAT question bank (v4)
//
// Every question is ORIGINAL: from Aldair Hoyos Torres's own material (2026),
// adapted for this app, one module per chapter of that material in
// src/data/sat/; questions written later for the bank (PLAN F3-3) live in
// src/data/sat/new/, one module per chapter topic (ids "chNN-nNN"). Each
// question must pass scripts/sat-bank/check-originality.mjs (no long
// word-for-word overlap with the official practice tests) and the bank
// validation test (src/data/__tests__/SATQuestions.test.js).
//
// Exports keep the shape the app has always used:
//   ALL_SAT_BANKS[category][Easy|Normal|Hard] -> question[]

import { FIGURE_ALTS } from './sat/figureAlts.js';
import { CHOICE_ORDER } from './sat/choiceOrder.js';
import SPANISH from './sat/spanish.json' with { type: 'json' };
import ch03 from './sat/ch03.js';
import ch04 from './sat/ch04.js';
import ch05 from './sat/ch05.js';
import ch06 from './sat/ch06.js';
import ch07 from './sat/ch07.js';
import ch08 from './sat/ch08.js';
import ch09 from './sat/ch09.js';
import ch10 from './sat/ch10.js';
import ch11 from './sat/ch11.js';
import ch12 from './sat/ch12.js';
import ch13 from './sat/ch13.js';
import ch14 from './sat/ch14.js';
import ch15 from './sat/ch15.js';
import ch16 from './sat/ch16.js';
import ch17 from './sat/ch17.js';
import ch18 from './sat/ch18.js';
import ch19 from './sat/ch19.js';
import ch20 from './sat/ch20.js';
import ch21 from './sat/ch21.js';
import ch22 from './sat/ch22.js';
import ch23 from './sat/ch23.js';
import new03 from './sat/new/ch03.js';
import new04 from './sat/new/ch04.js';
import new05 from './sat/new/ch05.js';
import new06 from './sat/new/ch06.js';
import new07 from './sat/new/ch07.js';
import new08 from './sat/new/ch08.js';
import new09 from './sat/new/ch09.js';
import new10 from './sat/new/ch10.js';
import new12 from './sat/new/ch12.js';
import new13 from './sat/new/ch13.js';
import new14 from './sat/new/ch14.js';
import new15 from './sat/new/ch15.js';
import new16 from './sat/new/ch16.js';
import new17 from './sat/new/ch17.js';
import new18 from './sat/new/ch18.js';
import new19 from './sat/new/ch19.js';
import new20 from './sat/new/ch20.js';
import new21 from './sat/new/ch21.js';
import new22 from './sat/new/ch22.js';
import new23 from './sat/new/ch23.js';

export const QUESTION_BANK_VERSION = '4.0.0';
export const LAST_UPDATED = '2026-11-02';

// Category configuration for UI rendering
export const SAT_CATEGORIES = {
  'Algebra': { color: '#005A8D', lightBg: 'blue', icon: 'BrainCircuit', desc: 'Linear equations, systems, inequalities, functions' },
  'Advanced Math': { color: '#7c3aed', lightBg: 'violet', icon: 'Sparkles', desc: 'Polynomials, quadratics, exponentials, radicals' },
  'Problem-Solving & Data Analysis': { color: '#f59e0b', lightBg: 'amber', icon: 'PieChart', desc: 'Ratios, percentages, probability, statistics' },
  'Geometry & Trigonometry': { color: '#00965E', lightBg: 'emerald', icon: 'Shapes', desc: 'Area, volume, angles, circles, trigonometry' },
};

/** Every question: the book's, in book order (chapter 3 to 23), then the new ones. */
const RAW_QUESTIONS = [
  ...ch03, ...ch04, ...ch05, ...ch06, ...ch07, ...ch08, ...ch09, ...ch10, ...ch11, ...ch12, ...ch13,
  ...ch14, ...ch15, ...ch16, ...ch17, ...ch18, ...ch19, ...ch20, ...ch21, ...ch22, ...ch23,
  ...new03, ...new04, ...new05, ...new06, ...new07, ...new08, ...new09, ...new10, ...new12, ...new13, ...new14, ...new15, ...new16, ...new17, ...new18, ...new19, ...new20, ...new21, ...new22, ...new23,
];

// Every figure's text alternative, generated from its spec (scripts/sat-bank/figure-alts.mjs).
const altOf = (src) => FIGURE_ALTS[src.split('/').pop().replace('.svg', '')] ?? null;

export const ALL_SAT_QUESTIONS = RAW_QUESTIONS.map((q) => ({
  ...q,
  es: SPANISH[q.id],
  ...(CHOICE_ORDER[q.id] ? { choiceOrder: CHOICE_ORDER[q.id] } : {}),
  ...(q.image ? { imageAlt: altOf(q.image) } : {}),
  ...(q.optionImages ? { optionAlts: q.optionImages.map(altOf) } : {}),
}));

const DIFFICULTIES = ['Easy', 'Normal', 'Hard'];
const pick = (category, difficulty) =>
  ALL_SAT_QUESTIONS.filter((q) => q.category === category && q.difficulty === difficulty);

export const ALL_SAT_BANKS = Object.fromEntries(
  Object.keys(SAT_CATEGORIES).map((category) => [
    category,
    Object.fromEntries(DIFFICULTIES.map((d) => [d, pick(category, d)])),
  ]),
);

export const ALGEBRA_EASY_BANK = ALL_SAT_BANKS['Algebra'].Easy;
export const ALGEBRA_NORMAL_BANK = ALL_SAT_BANKS['Algebra'].Normal;
export const ALGEBRA_HARD_BANK = ALL_SAT_BANKS['Algebra'].Hard;
export const ADVANCED_MATH_EASY_BANK = ALL_SAT_BANKS['Advanced Math'].Easy;
export const ADVANCED_MATH_NORMAL_BANK = ALL_SAT_BANKS['Advanced Math'].Normal;
export const ADVANCED_MATH_HARD_BANK = ALL_SAT_BANKS['Advanced Math'].Hard;
export const PROBLEM_SOLVING_EASY_BANK = ALL_SAT_BANKS['Problem-Solving & Data Analysis'].Easy;
export const PROBLEM_SOLVING_NORMAL_BANK = ALL_SAT_BANKS['Problem-Solving & Data Analysis'].Normal;
export const PROBLEM_SOLVING_HARD_BANK = ALL_SAT_BANKS['Problem-Solving & Data Analysis'].Hard;
export const GEOMETRY_EASY_BANK = ALL_SAT_BANKS['Geometry & Trigonometry'].Easy;
export const GEOMETRY_NORMAL_BANK = ALL_SAT_BANKS['Geometry & Trigonometry'].Normal;
export const GEOMETRY_HARD_BANK = ALL_SAT_BANKS['Geometry & Trigonometry'].Hard;

// Legacy aliases (older imports in SATContext)
export const EASY_ALGEBRA_BANK = ALGEBRA_EASY_BANK;
export const NORMAL_ALGEBRA_BANK = ALGEBRA_NORMAL_BANK;
export const HARD_ALGEBRA_BANK = ALGEBRA_HARD_BANK;
export const GEOMETRY_BANK = [...GEOMETRY_EASY_BANK, ...GEOMETRY_NORMAL_BANK, ...GEOMETRY_HARD_BANK];
export const STATS_BANK = [...PROBLEM_SOLVING_EASY_BANK, ...PROBLEM_SOLVING_NORMAL_BANK, ...PROBLEM_SOLVING_HARD_BANK];
