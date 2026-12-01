// Grading for SAT questions.
//
// Multiple choice: the chosen option must be the correct option (exact match).
//
// Student-produced responses follow the Digital SAT rules, so equivalent
// entries are accepted:
//   - fractions and decimals are interchangeable: 1/2 = .5 = 0.5 = 2/4
//   - "$...$" math formatting, spaces, thousands commas and a leading "+"
//     are ignored; "−" (Unicode minus) counts as "-"
//   - a decimal that does not fit the answer box may be rounded OR truncated,
//     but must use every available space (5 characters for a positive answer,
//     6 for a negative one): for 2/3, .6666 / .6667 / 0.666 / 0.667 are right,
//     .66 / .67 / 0.66 are not
// A question may list extra acceptable entries in `acceptedAnswers`
// (e.g. either solution of a quadratic).

const MAX_LEN_POSITIVE = 5;
const MAX_LEN_NEGATIVE = 6;
const EPS = 1e-9;

/** Strip formatting so "$\\frac{3}{4}$", " 3/4 " and "3/4" compare equal. */
export function normalizeEntry(raw) {
  return String(raw ?? '')
    .replace(/\$/g, '')
    .replace(/\\[dt]?frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g, '$1/$2')
    .replace(/\\left|\\right|\\,|\\!|\\;/g, '')
    .replace(/[−–]/g, '-')
    .replace(/\s+/g, '')
    .replace(/(\d),(?=\d{3}(\D|$))/g, '$1')
    .replace(/^\+/, '');
}

const DECIMAL_RE = /^-?(\d+\.?\d*|\.\d+)$/;
const FRACTION_RE = /^(-?\d+)\/(-?\d+)$/;

/** Numeric value of a normalized entry, or null if it is not a number. */
export function entryValue(entry) {
  if (DECIMAL_RE.test(entry)) return Number(entry);
  const f = entry.match(FRACTION_RE);
  if (f) {
    const den = Number(f[2]);
    return den === 0 ? null : Number(f[1]) / den;
  }
  return null;
}

const decimalPlaces = (entry) => {
  const dot = entry.indexOf('.');
  return dot === -1 ? 0 : entry.length - dot - 1;
};

/** Does a typed (normalized) entry count as `truth` under SAT rules? */
function matchesValue(entry, truth) {
  const value = entryValue(entry);
  if (value === null) return false;
  if (Math.abs(value - truth) < EPS) return true;
  // Inexact decimal: must be truth rounded or truncated to the places shown,
  // and must fill the answer box.
  if (!DECIMAL_RE.test(entry)) return false;
  const maxLen = value < 0 ? MAX_LEN_NEGATIVE : MAX_LEN_POSITIVE;
  if (entry.length < maxLen) return false;
  const p = 10 ** decimalPlaces(entry);
  const rounded = Math.round(truth * p) / p;
  const truncated = Math.trunc(truth * p) / p;
  return Math.abs(value - rounded) < EPS || Math.abs(value - truncated) < EPS;
}

/**
 * Is `given` a correct answer to `question`?
 * @param {{type?: string, correctAnswer: string, acceptedAnswers?: string[]}} question
 * @param {string|undefined|null} given
 */
export function isAnswerCorrect(question, given) {
  if (!question || given === undefined || given === null || given === '') return false;
  if (question.type !== 'free-response') return given === question.correctAnswer;

  const entry = normalizeEntry(given);
  if (!entry) return false;
  const keys = [question.correctAnswer, ...(question.acceptedAnswers || [])].map(normalizeEntry);
  if (keys.includes(entry)) return true;
  return keys.some((key) => {
    const truth = entryValue(key);
    return truth !== null && matchesValue(entry, truth);
  });
}
