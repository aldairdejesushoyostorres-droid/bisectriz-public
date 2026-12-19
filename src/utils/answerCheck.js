// Grading for SAT questions.
//
// Multiple choice: the chosen option must be the correct option (exact match).
//
// Keep equivalent fractions/decimals exact. Only approximate an answer
// that cannot be written exactly as a decimal in five places (minus excluded).
const WIDTH = 5;
const DECIMAL_RE = /^-?(\d+\.?\d*|\.\d+)$/;
const FRACTION_RE = /^(-?\d+)\/(-?\d+)$/;
const GROUPED = /^-?[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/;

export function normalizeEntry(raw) {
  const input = String(raw ?? '').trim();
  if (input.length > 64) return '';
  const entry = input
    .replace(/\$/g, '')
    .replace(/\\[dt]?frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g, '$1/$2')
    .replace(/\\left|\\right|\\,|\\!|\\;/g, '')
    .replace(/[−–]/g, '-')
    .trim().replace(/^\+/, '')
    .replace(/\s*\/\s*/g, '/');
  if (GROUPED.test(entry)) return entry.replace(/,/g, '');
  return /^-?\d*,\d+$/.test(entry) ? entry.replace(',', '.') : entry;
}

// Avoid losing precision to floating point, even on long or repeating inputs.
function ratio(entry) {
  if (!entry || entry.length > 64) return null;
  const fraction = entry.match(FRACTION_RE);
  if (fraction) {
    const n = BigInt(fraction[1]);
    const d = BigInt(fraction[2]);
    if (d === 0n) return null;
    return d < 0n ? [-n, -d] : [n, d];
  }
  if (!DECIMAL_RE.test(entry)) return null;
  const places = entry.split('.')[1]?.length ?? 0;
  return [BigInt(entry.replace('.', '')), 10n ** BigInt(places)];
}

export function entryValue(entry) {
  const parts = ratio(entry);
  return parts ? Number(parts[0]) / Number(parts[1]) : null;
}

export function commaPreview(raw) {
  if (!raw?.includes(',')) return null;
  const entry = normalizeEntry(raw);
  return ratio(entry) ? entry : null;
}

function matchesValue(entry, [n, d], key) {
  const truth = ratio(key);
  if (!truth) return false;
  const [a, b] = truth;
  if (n * b === a * d) return true;

  // Padding, a trailing dot or a fraction must never buy a coarser rounding.
  const digits = entry.replace(/^-/, '');
  if (digits.length !== WIDTH || !/^(?:[1-9]\d*|0)?\.\d+$/.test(digits)) return false;
  if (n === 0n || (n < 0n) !== (a < 0n)) return false;
  const magnitude = a < 0n ? -a : a;
  const whole = magnitude / b;
  // Below one, omit the leading zero when checking whether the exact value fits.
  const places = WIDTH - 1 - (whole ? String(whole).length : 0);
  if (places < 1 || (magnitude * 10n ** BigInt(places)) % b === 0n) return false;
  const scaled = magnitude * d;
  const truncated = scaled / b;
  const rounded = truncated + (2n * (scaled % b) >= b ? 1n : 0n);
  const answer = n < 0n ? -n : n;
  return answer === truncated || answer === rounded;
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
  const value = ratio(entry);
  if (!value) return false;
  return [question.correctAnswer, ...(question.acceptedAnswers || [])]
    .some((key) => matchesValue(entry, value, normalizeEntry(key)));
}
