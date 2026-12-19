import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { WEEKLY_PROBLEMS } from '../data/olimpiada/weekly';
import { useLanguage } from '../i18n';
import { LanguageSwitch, SessionBar, ToolButton } from '../ui';
import { GUTTER } from '../shell/AppShell';
import NotFound from '../shell/NotFound';
import usePageTitle from '../shell/usePageTitle';
import { fromOlimpiada } from './question';
import QuestionStep from './QuestionStep';
import useWide from './useWide';
import { LEVELS, currentWeek } from './weekly';

// One problem of the week (PLAN F4-5): /semana/<n>/<primaria|secundaria>, solved as in
// study mode. Weeks to come stay closed, and these problems are not part of the progress.

export default function WeeklyProblem({ now = new Date() }) {
  const { t, lang } = useLanguage();
  const { week, level } = useParams();
  const navigate = useNavigate();
  const wide = useWide();
  const [hintOpen, setHintOpen] = useState(false);
  const n = /^\d+$/.test(week ?? '') ? Number(week) : 0;
  const key = LEVELS[level];
  const open = key && n >= 1 && n <= currentWeek(now);
  const raw = open ? WEEKLY_PROBLEMS.find((w) => w.week === n)?.[key] : null;
  const question = useMemo(() => (raw ? fromOlimpiada(raw, lang) : null), [raw, lang]);
  const title = key ? t('weekly.solve', { level: t(`weekly.${key}`), n }) : t('weekly.title');
  usePageTitle(question ? title : t('notFound.title'));
  if (!question) return <NotFound />;
  return (
    <div className="flex flex-1 flex-col">
      <SessionBar title={t('weekly.title')} heading subtitle={title} backTo="/semana" backLabel={t('pathPage.backToPath')}>
        <ToolButton icon="hint" label={t('practice.hint')} iconOnly={!wide} pressed={hintOpen} onClick={() => setHintOpen((o) => !o)} />
        <LanguageSwitch />
      </SessionBar>
      <div className={GUTTER}>
        <p className="m-0 max-w-prose pt-5 text-sm text-muted">{t('weekly.untracked')}</p>
        <QuestionStep
          key={question.id}
          question={question}
          number={1}
          total={1}
          wide={wide}
          hintOpen={hintOpen}
          onHintClose={() => setHintOpen(false)}
          canReveal
          onNext={() => navigate('/semana')}
          nextLabel={t('weekly.back')}
          isLast
        />
      </div>
    </div>
  );
}
