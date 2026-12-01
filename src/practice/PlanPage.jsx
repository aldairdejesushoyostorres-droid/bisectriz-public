import { useLanguage } from '../i18n';
import { Button, Notice } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import StudyPlan from './StudyPlan';
import { loadDiagnostic } from './diagnostic';

// /sat/plan: the study plan from the last diagnostic on this device, or an
// invitation to take it.
export default function PlanPage() {
  const { t } = useLanguage();
  usePageTitle(t('diagnostic.planTitle'));
  const saved = loadDiagnostic();
  return (
    <div className={GUTTER}>
      {saved ? (
        <StudyPlan skills={saved.skills} date={saved.date} />
      ) : (
        <>
        <h1 className="sr-only">{t('diagnostic.planTitle')}</h1>
        <Notice
          title={t('diagnostic.noPlanTitle')}
          action={<Button to="/sat/diagnostico">{t('diagnostic.start')}</Button>}
          className="my-16 max-w-xl"
        >
          {t('diagnostic.intro')}
        </Notice>
        </>
      )}
    </div>
  );
}
