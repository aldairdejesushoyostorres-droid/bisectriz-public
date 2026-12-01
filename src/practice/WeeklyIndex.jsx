import { useLanguage } from '../i18n';
import { Button, IndexRow } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { LEVELS, currentWeek, weeklyTo } from './weekly';

// The problem of the week (PLAN F4-5): /semana shows this week at both levels and the
// past weeks. A page of its own, so it loads neither the problems nor KaTeX.

export default function WeeklyIndex({ now = new Date() }) {
  const { t } = useLanguage();
  const title = t('weekly.title');
  usePageTitle(title);
  const week = currentWeek(now);
  const past = Array.from({ length: week - 1 }, (_, i) => week - 1 - i);
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-10 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{title}</h1>
          <p className="type-body m-0 max-w-[48ch] text-muted">{t('weekly.intro')}</p>
        </header>
        <section className="flex flex-col gap-4 border-t border-ink pt-6">
          <h2 className="type-heading m-0">{t('weekly.current')}: {t('weekly.week', { n: week })}</h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(LEVELS).map(([slug, key]) => (
              <Button key={slug} variant={key === 'secondary' ? 'quiet' : undefined} to={weeklyTo(week, slug)}>{t(`weekly.${key}`)}</Button>
            ))}
          </div>
        </section>
        {past.length ? (
          <section aria-labelledby="weekly-past">
            <h2 id="weekly-past" className="type-caption m-0 mb-2 text-muted">{t('weekly.past')}</h2>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              {past.flatMap((n) => Object.entries(LEVELS).map(([slug, key]) => (
                <li key={`${n}-${slug}`}>
                  <IndexRow size="md" title={t('weekly.solve', { level: t(`weekly.${key}`), n })} to={weeklyTo(n, slug)} />
                </li>
              )))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
