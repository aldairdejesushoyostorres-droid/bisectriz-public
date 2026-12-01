import { Link } from 'react-router-dom';
import MathText from '../components/MathText';
import { useLanguage } from '../i18n';
import { cx, FOCUS } from '../ui/cx';
import { sat, olympiad } from 'virtual:practice-lesson-previews';

// The margin of a practice exercise (owner's choice C, 2026-11-13): the student's
// session at the top (one box per exercise: right, wrong, current, still to come) and
// a lesson that may help with this exercise: the guide of its SAT skill, or the
// Olimpiada strategy that fits its topic. The lesson opens in a new tab, so the
// session is not lost. Long runs (study mode, 100 problems) show the count only.

const STRATEGY_FOR_TOPIC = {
  numbers: 'paridad',
  algebra: 'hacia-atras',
  geometry: 'dibujar',
  counting: 'casos-pequenos',
  logic: 'descartar',
  patterns: 'patrones',
};
const MAP_MAX = 20;

const CELL = {
  right: 'border-correct text-correct',
  wrong: 'border-wrong text-wrong',
  current: 'border-accent bg-accent text-surface',
  todo: 'border-line text-muted',
};

export function SessionProgress({ session }) {
  const { t } = useLanguage();
  const { questions, results, index } = session;
  const answered = questions.filter((q) => results[q.id] !== undefined);
  const right = answered.filter((q) => results[q.id]).length;
  const state = (q, i) => (i === index ? 'current' : results[q.id] === true ? 'right' : results[q.id] === false ? 'wrong' : 'todo');
  return (
    <section aria-labelledby="practice-session" className="flex flex-col gap-3">
      <h2 id="practice-session" className="type-caption m-0 text-muted">{t('practice.session')}</h2>
      {questions.length <= MAP_MAX ? (
        <ol className="m-0 grid list-none grid-cols-5 gap-2 p-0">
          {questions.map((q, i) => {
            const s = state(q, i);
            return (
              <li
                key={q.id}
                aria-label={t('practice.sessionCell', { n: i + 1, state: t(`practice.cell.${s}`) })}
                aria-current={s === 'current' ? 'step' : undefined}
                className={cx('flex h-10 items-center justify-center rounded-control border-[1.5px] font-serif text-lg tabular-nums', CELL[s])}
              >
                {i + 1}
              </li>
            );
          })}
        </ol>
      ) : null}
      <p className="m-0 font-ui text-sm text-muted">
        {answered.length ? t('practice.sessionScore', { right, answered: answered.length }) : t('practice.sessionStart', { count: questions.length })}
      </p>
    </section>
  );
}

export function MayHelp({ question }) {
  const { t, lang } = useLanguage();
  const lesson = question.module === 'sat' ? sat[question.skill] : olympiad[STRATEGY_FOR_TOPIC[question.topic]];
  if (!lesson) return null;
  const to = question.kids ? lesson.primaryTo : lesson.to;
  return (
    <section aria-labelledby="practice-help" className="flex flex-col gap-2">
      <h2 id="practice-help" className="type-caption m-0 text-muted">{t('practice.mayHelp')}</h2>
      <Link to={to} target="_blank" rel="noopener" className={cx('group block border-t border-ink pt-3 no-underline', FOCUS)}>
        <span className="block font-serif text-xl text-ink group-hover:text-accent">{lesson.title[lang]}</span>
        <MathText text={lesson.summary[lang]} className="mt-1 block font-ui text-sm leading-relaxed text-muted" />
      </Link>
    </section>
  );
}
