import { useLanguage } from '../i18n';
import { Button, IndexRow, Notice, Score } from '../ui';
import { domainOf } from '../data/satSkills';
import { skillPracticeTo, studyPlan } from './diagnostic';
import { formatDay } from './review';

// The study plan a SAT diagnostic leaves (PLAN F3-4): how many skills went right,
// the skills to practise first (each one opens practice on that skill) and the ones
// answered correctly on this attempt. Shown at the end of the diagnostic (which passes `onRedo` to start
// over in place) and at /sat/plan.

export default function StudyPlan({ skills, date, saveFailed = false, onRedo }) {
  const { t, lang } = useLanguage();
  const { focus, solid, right, total } = studyPlan(skills);
  const row = (skill, pageKey, tone) => (
    <li key={skill}>
      <IndexRow
        size="md"
        title={t(`satSkills.${skill}`)}
        description={t(`satDomains.${domainOf(skill)}`)}
        page={t(pageKey)}
        pageTone={tone}
        to={skillPracticeTo(skill)}
      />
    </li>
  );
  return (
    <div className="grid gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24">
      <section className="flex flex-col gap-6">
        <h1 className="type-caption m-0 text-muted">{t('diagnostic.caption', { date: formatDay(date, lang) })}</h1>
        <Score correct={right} total={total} label={t('diagnostic.score', { right, total })} />
        <p className="type-body m-0 max-w-[44ch] text-muted">
          {focus.length
            ? t(focus.length === 1 ? 'diagnostic.focusBodyOne' : 'diagnostic.focusBody', { count: focus.length })
            : t('diagnostic.allSolidBody')}
        </p>
        {saveFailed ? <Notice tone="error" title={t('diagnostic.saveFailed')} className="max-w-xl" /> : null}
        <div className="flex flex-wrap gap-3">
          <Button to={focus.length ? skillPracticeTo(focus[0]) : '/sat/practicar'}>
            {t(focus.length ? 'diagnostic.startFocus' : 'pathPage.start')}
          </Button>
          {onRedo
            ? <Button variant="quiet" onClick={onRedo}>{t('diagnostic.redo')}</Button>
            : <Button variant="quiet" to="/sat/diagnostico">{t('diagnostic.redo')}</Button>}
          <Button variant="quiet" to="/sat">{t('pathPage.backToPath')}</Button>
        </div>
      </section>
      <div className="flex flex-col gap-10 lg:pt-3">
        {focus.length ? (
          <section aria-labelledby="plan-focus">
            <h2 id="plan-focus" className="type-caption m-0 mb-2 text-muted">{t('diagnostic.focusTitle')}</h2>
            <ol className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              {focus.map((skill) => row(skill, 'diagnostic.practise', 'accent'))}
            </ol>
          </section>
        ) : null}
        {solid.length ? (
          <section aria-labelledby="plan-solid">
            <h2 id="plan-solid" className="type-caption m-0 mb-2 text-muted">{t('diagnostic.solidTitle')}</h2>
            <p className="m-0 mb-4 font-ui text-sm text-muted">{t('diagnostic.recheck')}</p>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              {solid.map((skill) => row(skill, 'diagnostic.solid'))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
