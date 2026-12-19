// One shape for every exercise the practice screen shows, whatever bank it comes
// from. The banks keep their own formats (src/data); these adapters read them.
//
//   {
//     id, module: 'sat' | 'olympiad',
//     kind: 'choice' | 'typed',
//     statement,                  MathText string
//     options: [{ letter, text, image?, alt? }], choice only; SAT letters a–d, Olimpiada A–E;
//                                 image = the choice is a graph, not text
//     answer,                     the right letter (choice) or the key (typed)
//     accepted: [],               other right entries (typed)
//     hint, explanation, others,  MathText strings; `others` = why the wrong options are wrong
//     figure: { src, alt } | null,
//     skill, level, points,       metadata for the margin (any may be null); SAT skill =
//                                 a Digital SAT skill id (src/data/satSkills.js)
//     domain, topic,              SAT: the skill's domain id and the book's finer topic;
//                                 Olimpiada: topic = a TOPICS id (src/data/olimpiada/schema.js)
//     lang: 'en' | 'es',          language of the text
//     kids: boolean,              primary: larger statement and answers
//   }
import { isAnswerCorrect } from '../utils/answerCheck';
import { domainOf } from '../data/satSkills';
import { pointsFor } from '../data/olimpiada/schema';

const SAT_LETTERS = 'abcdefgh';
const OLIMPIADA_LETTERS = 'ABCDEFGH';
// SAT explanations end with the wrong options, after this lead (scripts/sat-bank/README.md).
const OTHERS_LEAD = /\n\s*(?:Why the other choices are wrong|Por qué las otras opciones son incorrectas):\s*/;

/** A SAT bank question (src/data/sat/chNN.js) as a practice exercise. */
export function fromSAT(q, lang = 'en') {
  const localized = lang === 'es' ? q.es : null;
  const typed = q.type === 'free-response';
  // Keep the source index through localization. All views, including review,
  // use the same display letters even when a student switches languages.
  const order = typed ? '' : q.choiceOrder ?? SAT_LETTERS.slice(0, q.options?.length ?? 0);
  let right = null;
  const options = Array.from(order, (source, position) => {
    const i = SAT_LETTERS.indexOf(source);
    const letter = SAT_LETTERS[position];
    if (q.options[i] === q.correctAnswer) right = letter;
    return {
      letter,
      text: localized?.options?.[i] ?? q.options[i],
      image: q.optionImages?.[i] ?? null,
      alt: localized?.optionAlts?.[i] ?? q.optionAlts?.[i] ?? null,
    };
  });
  const [explanation, others = null] = String(localized?.explanation ?? q.explanation ?? '').split(OTHERS_LEAD);
  return {
    id: q.id,
    module: 'sat',
    kind: typed ? 'typed' : 'choice',
    statement: localized?.question ?? q.question,
    options,
    answer: typed ? q.correctAnswer : right,
    accepted: typed ? q.acceptedAnswers ?? [] : [],
    hint: localized?.hint ?? q.hint ?? null,
    explanation,
    others,
    figure: q.image ? { src: q.image, alt: localized?.imageAlt ?? q.imageAlt ?? null } : null,
    skill: q.satSkill ?? null,
    domain: domainOf(q.satSkill),
    topic: q.skill ?? null,
    level: q.difficulty ?? null,
    points: null,
    lang: localized ? 'es' : 'en',
  };
}

/**
 * An original Olimpiada problem (src/data/olimpiada) in `lang`.
 */
export function fromOlimpiada(p, lang = 'es') {
  const l = lang === 'en' ? 'en' : 'es';
  return {
    id: p.id,
    module: 'olympiad',
    kind: 'choice',
    statement: p.question[l],
    options: p.options[l].map((text, i) => ({ letter: OLIMPIADA_LETTERS[i], text })),
    answer: p.correctAnswer,
    accepted: [],
    hint: p.hint[l],
    explanation: p.explanation[l],
    others: null,
    figure: p.figure ? { src: p.figure.src, alt: p.figure.alt?.[l] ?? null } : null,
    skill: null,
    domain: null,
    topic: p.topic,
    level: p.difficulty,
    points: pointsFor(p.difficulty),
    lang: l,
    kids: p.stage === 'primary',
  };
}

/** Is `given` (a letter, or what the student typed) right? Typed answers follow the Digital SAT rules. */
export function isCorrect(question, given) {
  if (!question || given === undefined || given === null || given === '') return false;
  if (question.kind === 'choice') return given === question.answer;
  return isAnswerCorrect(
    { type: 'free-response', correctAnswer: question.answer, acceptedAnswers: question.accepted },
    given,
  );
}

/**
 * Plain words for a short LaTeX answer, for screen readers and length checks:
 * "$\\frac{3}{4}$" -> "3/4", "\\$2,340" -> "$2,340".
 */
export function plainMath(text) {
  return String(text ?? '')
    .replace(/\\\$/g, '¤')
    .replace(/\$/g, '')
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√$1')
    .replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/\\(cdot|times)/g, '×')
    .replace(/\\pi/g, 'π')
    .replace(/\\circ/g, '°')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}\\]/g, '')
    .replace(/¤/g, '$')
    .replace(/\s+/g, ' ')
    .trim();
}

const shortOptions = (options, max) => options.every((o) => plainMath(o.text).length <= max);

/**
 * How the answers are laid out. Boxed side by side only while answering: once
 * checked, the tags ("Correct", "Your answer") need the width of a ruled row.
 */
export function answerLayout(question, wide, checked) {
  if (question.options.some((o) => o.image)) return 'list';
  // Olimpiada tiles are five across a phone (~62px each): only for numbers like "12" or "3/4".
  if (question.module === 'olympiad') return shortOptions(question.options, 4) ? 'tiles' : 'list';
  // Boxed four across only for answers as short as a number; a little longer (an
  // equation, a fraction) gets two boxes per line, so it never spills out of its box.
  if (!wide || checked) return 'list';
  if (shortOptions(question.options, 8)) return 'row';
  return shortOptions(question.options, 22) ? 'grid' : 'list';
}

/** The AnswerChoice state of one letter, before or after checking. */
export function choiceState(letter, { selected, checked, answer }) {
  if (!checked) return letter === selected ? 'selected' : 'idle';
  if (letter === answer) return 'correct';
  if (letter === selected) return 'incorrect';
  return 'dimmed';
}

function shuffled(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Choose the exercises of one session: what is due for review comes first (oldest
 * first), then exercises never seen, then ones seen but not yet right, then the rest.
 * `dueIds` comes from dueForReview(); `answers` from the module's progress.
 */
export function pickSession(questions, { answers = {}, dueIds = [], size = 10, random = Math.random } = {}) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const chosen = [...new Set(dueIds)].filter((id) => byId.has(id)).slice(0, size).map((id) => byId.get(id));
  const taken = new Set(chosen.map((q) => q.id));
  const rest = questions.filter((q) => !taken.has(q.id));
  const unseen = shuffled(rest.filter((q) => !answers[q.id]), random);
  const missed = shuffled(rest.filter((q) => answers[q.id] && !answers[q.id].best), random);
  const others = shuffled(rest.filter((q) => answers[q.id]?.best), random);
  return [...chosen, ...unseen, ...missed, ...others].slice(0, size);
}
