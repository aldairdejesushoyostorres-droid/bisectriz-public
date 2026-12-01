import { useEffect, useMemo, useState } from 'react';
import { useT } from '../i18n';
import { Button, Notice } from '../ui';
import { cx, FOCUS_WITHIN } from '../ui/cx';
import { DIFFICULTIES, gradeKey } from '../data/olimpiada/schema';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { filtersQuery, matchProblems, stageGrades, stageTopics } from './olimpiadaFilters';

// Choose what to practice (/olimpiada/elegir, /primaria/elegir): a year, a topic and
// a level, each "all" by default, and the two ways to work on them: a session of 10 or
// study mode (PLAN F4-3, F5-2). The choice travels in the address (olimpiadaFilters.js).
// The page shows at once; only the count waits for the bank.
const loadOlimpiada = () => import('../data/olimpiada').then((m) => m.OLIMPIADA_PROBLEMS);

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 border-t border-line p-0 pt-6">
      <legend className="type-heading float-left m-0 w-full p-0">{legend}</legend>
      <div className="clear-both flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o.value === value;
          return (
            <label
              key={o.label}
              className={cx(
                'type-ui flex min-h-11 cursor-pointer items-center rounded-control px-4 text-ink transition-colors duration-150',
                on ? 'border-[1.5px] border-accent bg-accent-soft' : 'border border-control bg-surface hover:border-ink',
                FOCUS_WITHIN,
              )}
            >
              <input type="radio" name={name} className="sr-only" checked={on} onChange={() => onChange(o.value)} />
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function OlimpiadaPickPage({ stage = 'secondary', loadBank = loadOlimpiada }) {
  const t = useT();
  usePageTitle(t('olimpiadaPick.title'));
  const [bank, setBank] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [grade, setGrade] = useState(null);
  const [topic, setTopic] = useState(null);
  const [level, setLevel] = useState(null);

  useEffect(() => {
    let live = true;
    loadBank()
      .then((raw) => { if (live) setBank(raw); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [loadBank, attempt]);

  const count = useMemo(() => (bank ? matchProblems(bank, { grade, topic, level }, stage).length : 0), [bank, grade, topic, level, stage]);
  // Only the years that already have problems (6.º grado arrives with its batches).
  const grades = useMemo(() => stageGrades(stage).filter((g) => !bank || bank.some((p) => gradeKey(p) === g)), [bank, stage]);
  const all = { value: null, label: t('olimpiadaPick.all') };
  const link = (study) => {
    const query = filtersQuery({ grade, topic, level, study });
    return `/${stage === 'primary' ? 'primaria' : 'olimpiada'}/practicar${query ? `?${query}` : ''}`;
  };

  if (failed) {
    return (
      <div className={GUTTER}>
        <Notice
          tone="error"
          title={t('practice.loadErrorTitle')}
          action={<Button variant="quiet" onClick={() => { setFailed(false); setAttempt((a) => a + 1); }}>{t('common.tryAgainNow')}</Button>}
          className="my-16 max-w-xl"
        >
          {t('practice.loadErrorBody')}
        </Notice>
      </div>
    );
  }

  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-8 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{t('olimpiadaPick.title')}</h1>
          <p className="type-body m-0 max-w-[48ch] text-muted">{t('olimpiadaPick.intro')}</p>
        </header>
        <Choice
          legend={t('olimpiadaPick.year')}
          name="curso"
          value={grade}
          onChange={setGrade}
          options={[all, ...grades.map((g) => ({ value: g, label: t(`olimpiadaExam.grades.${g}`) }))]}
        />
        <Choice
          legend={t('olimpiadaPick.topic')}
          name="tema"
          value={topic}
          onChange={setTopic}
          options={[all, ...stageTopics(stage).map((x) => ({ value: x, label: t(`olimpiadaExam.topics.${x}`) }))]}
        />
        <Choice
          legend={t('olimpiadaPick.level')}
          name="nivel"
          value={level}
          onChange={setLevel}
          options={[all, ...DIFFICULTIES.map((d) => ({ value: d, label: t(`olimpiadaPick.levels.${d}`) }))]}
        />
        <section className="flex flex-col gap-4 border-t border-ink pt-6">
          <p role="status" className="type-body m-0 text-ink">
            {!bank ? t('practice.loading') : count ? t(count === 1 ? 'olimpiadaPick.countOne' : 'olimpiadaPick.count', { count }) : t('olimpiadaPick.none')}
          </p>
          {count ? (
            <>
              <div className="flex flex-wrap gap-3">
                <Button to={link(false)}>{t('olimpiadaPick.practice', { count: Math.min(count, 10) })}</Button>
                <Button variant="quiet" to={link(true)}>{t('olimpiadaPick.study')}</Button>
              </div>
              <p className="type-body m-0 max-w-[56ch] text-muted">{t('olimpiadaPick.studyBody')}</p>
            </>
          ) : null}
        </section>
      </div>
    </div>
  );
}
