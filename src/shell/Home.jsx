import { useLanguage } from '../i18n';
import { useAccount } from '../account/accountContext';
import { Button, IndexRow, Stat } from '../ui';
import { cx } from '../ui/cx';
import { PATHS } from '../content/catalog';
import { lastPath, nextScheduledReview, overview } from '../practice/progress';
import ReviewSchedule from '../practice/ReviewSchedule';
import { loadProgress } from '../practice/storage';
import { nextWeekLabel, weeklySchedule } from '../practice/weekly';
import { GUTTER } from './AppShell';
import { PAGE_TITLE, TWO_COLUMNS } from './layout';
import usePageTitle from './usePageTitle';

const greetingKey = (hour) => (hour < 12 ? 'morning' : hour < 19 ? 'afternoon' : 'evening');

// Two rows of two columns, so the left side lines up with the right one: the greeting
// beside the table of contents, and the student's progress beside the problem of the week.
// The button starts a new student on the SAT and sends anyone else back to their last path.
export default function Home({ now = new Date() }) {
  const { t, lang } = useLanguage();
  const { week, archived, next: nextWeek } = weeklySchedule(now);
  useAccount(); // Read the progress again when a sync brings it from the cloud.
  usePageTitle();
  const sat = loadProgress('sat');
  const olympiad = loadProgress('olympiad');
  const { answered, unassisted, due, streak } = overview([sat, olympiad], now);
  const next = nextScheduledReview([sat, olympiad], now);
  const last = lastPath(sat, olympiad);
  const practice = PATHS.find((p) => p.id === (last ?? 'sat')).practice;
  return (
    <div className={cx(GUTTER, TWO_COLUMNS, 'lg:gap-y-12')}>
      <section className="flex flex-col gap-4 lg:justify-between">
        <h1 className={PAGE_TITLE}>
          <span className="block">{t(`greeting.${greetingKey(now.getHours())}`)}</span>
          <span className="block">{t('greeting.question')}</span>
        </h1>
        <p className="type-body m-0 max-w-[48ch] text-muted">{t('home.lead')}</p>
        <div>
          <Button size="lg" to={practice}>{t(last ? 'home.continue' : 'home.start')}</Button>
        </div>
      </section>

      <section aria-labelledby="home-index">
        <h2 id="home-index" className="type-caption m-0 mb-2 text-muted">{t('common.index')}</h2>
        <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
          {PATHS.map((p) => (
            <li key={p.id}>
              <IndexRow
                to={p.to}
                title={t(`paths.${p.id}.title`)}
                page={t(`paths.${p.id}.count`, { count: p.count })}
                pageTone={p.count === null ? 'accent' : undefined}
                description={t(`paths.${p.id}.description`)}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="home-progress">
        <h2 id="home-progress" className="type-caption m-0 mb-2 text-muted">{t('home.progress')}</h2>
        <div className="border-t border-ink py-3 sm:py-4">
          {answered ? (
            <div className="mb-5 flex flex-wrap gap-x-12 gap-y-4">
              <Stat value={streak} label={t(`home.streak.${streak === 1 ? 'one' : 'other'}`)} />
              <Stat value={answered} label={t(`home.answered.${answered === 1 ? 'one' : 'other'}`)} />
              <Stat value={unassisted} label={t(`home.unassisted.${unassisted === 1 ? 'one' : 'other'}`)} />
            </div>
          ) : null}
          <h3 className="type-ui mb-2 mt-0 font-semibold text-ink">{t('reviewQueue.heading')}</h3>
          <ReviewSchedule due={due} next={next} now={now} />
        </div>
      </section>

      <section aria-labelledby="home-weekly">
        <h2 id="home-weekly" className="type-caption m-0 mb-2 text-muted">{t('weekly.title')}</h2>
        <div className="border-t border-ink">
          <IndexRow
            size="md" to="/semana"
            title={archived ? t('weekly.archive') : t('weekly.week', { n: week })}
            description={nextWeek ? t('weekly.next', { date: nextWeekLabel(nextWeek, lang) }) : t(archived ? 'weekly.teaser' : 'weekly.last')}
          />
        </div>
      </section>
    </div>
  );
}
