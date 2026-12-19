import { useLanguage } from '../i18n';
import { useAccount } from '../account/accountContext';
import { Button, IndexRow } from '../ui';
import { cx } from '../ui/cx';
import { PATHS, STRATEGY_COUNT } from '../content/catalog';
import { SAT_SKILLS } from '../data/satSkills';
import { dueForReview } from '../practice/progress';
import { loadDiagnostic } from '../practice/diagnostic';
import { MODULE_MINUTES, MODULE_SIZE, loadMocks } from '../practice/mock';
import { EXAM_MINUTES, EXAM_SIZE, formatPoints, loadExams } from '../practice/olimpiadaExam';
import { formatDay } from '../practice/review';
import { loadProgress } from '../practice/storage';
import { GUTTER } from './AppShell';
import { PAGE_TITLE, TWO_COLUMNS } from './layout';
import usePageTitle from './usePageTitle';

// The landing page of one path, on the same two columns as the home page. Left: what
// it is and the main action, a session of 10 (what is due for review comes first).
// Right: the table of contents of everything else in the path, each with what the
// student last did there (the SAT's study plan and mock score, the Olimpiada's exam).
// The exams of the Asociación Venezolana de Competencias Matemáticas are linked, on
// its own site, and never copied (F4-6).
export const OFFICIAL_EXAMS = 'https://www.acmven.org/pruebas/';

const PRACTICE = {
  sat: { to: '/sat/practicar', module: 'sat' },
  secondary: { to: '/olimpiada/practicar', module: 'olympiad' },
  primary: { to: '/primaria/practicar', module: 'olympiad' },
};

function satEntries(t, lang) {
  const hasPlan = Boolean(loadDiagnostic());
  const lastMock = loadMocks()[0];
  return [
    {
      title: t('diagnostic.short'),
      to: hasPlan ? '/sat/plan' : '/sat/diagnostico',
      page: hasPlan ? t('pathPage.planReady') : t('pathPage.diagnosticCount', { count: SAT_SKILLS.length }),
      pageTone: hasPlan ? 'accent' : undefined,
      description: t('pathPage.diagnostic'),
    },
    {
      title: t('mock.short'),
      to: '/sat/simulacro',
      page: t('pathPage.mockCount', { count: MODULE_SIZE * 2 }),
      description: lastMock
        ? t('mock.last', { date: formatDay(lastMock.date, lang), correct: lastMock.right1 + lastMock.right2, total: MODULE_SIZE * 2 }) + (lastMock.extra ? t('extraTime.suffix') : '')
        : t('pathPage.mock', { minutes: MODULE_MINUTES }),
    },
    {
      title: t('guides.short'),
      to: '/sat/guias',
      page: t('pathPage.guidesCount', { count: SAT_SKILLS.length }),
      description: t('pathPage.guides'),
    },
  ];
}

function olimpiadaEntries(id, t, lang) {
  const base = { secondary: '/olimpiada', primary: '/primaria' }[id];
  const lastExam = loadExams().find((r) => r.grade[0] === id[0]);
  return [
    {
      title: t('pathPage.pickTitle'),
      to: `${base}/elegir`,
      page: t('pathPage.pickCount', { count: PATHS.find((p) => p.id === id).count }),
      description: t('pathPage.pick'),
    },
    {
      title: t('olimpiadaExam.title'),
      to: `${base}/examen`,
      page: t('pathPage.examCount', { count: EXAM_SIZE }),
      description: lastExam
        ? t('olimpiadaExam.last', {
          date: formatDay(lastExam.date, lang),
          score: formatPoints(lastExam.score, lang),
          max: lastExam.max,
          grade: t(`olimpiadaExam.grades.${lastExam.grade}`),
        }) + (lastExam.extra ? t('extraTime.suffix') : '')
        : t('pathPage.exam', { minutes: EXAM_MINUTES }),
    },
    {
      title: t('strategies.title'),
      to: `${base}/estrategias`,
      page: t('pathPage.strategiesCount', { count: STRATEGY_COUNT }),
      description: t('pathPage.strategies'),
    },
    {
      title: t('officialExams.title'),
      href: OFFICIAL_EXAMS,
      page: t('pathPage.officialSite'),
      description: t('pathPage.official'),
    },
  ];
}

export default function PathPage({ id }) {
  const { t, lang } = useLanguage();
  useAccount(); // Read again what is below when a sync brings progress from the cloud.
  const title = t(`paths.${id}.title`);
  usePageTitle(title);
  const practice = PRACTICE[id];
  const due = dueForReview(loadProgress(practice.module)).length;
  const entries = id === 'sat' ? satEntries(t, lang) : olimpiadaEntries(id, t, lang);
  return (
    <div className={cx(GUTTER, TWO_COLUMNS)}>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <h1 className={PAGE_TITLE}>{title}</h1>
          <p className="type-body m-0 max-w-[44ch] text-muted">{t(`paths.${id}.description`)}</p>
        </header>
        <section className="flex flex-col gap-6 border-t border-ink pt-6">
          <p className="type-body m-0 max-w-[44ch] text-ink">{t('pathPage.startBody')}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button size="lg" to={practice.to}>{t('pathPage.start')}</Button>
            {due ? (
              <p className="m-0 flex items-baseline gap-2">
                <span className="type-numeral text-accent">{due}</span>
                <span className="font-ui text-sm text-muted">{t('streak.toReviewLabel')}</span>
              </p>
            ) : null}
          </div>
        </section>
      </div>

      <section aria-labelledby="path-contents">
        <h2 id="path-contents" className="type-caption m-0 mb-2 text-muted">{t('pathPage.contents')}</h2>
        <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
          {entries.map((e) => (
            <li key={e.title}><IndexRow {...e} /></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
