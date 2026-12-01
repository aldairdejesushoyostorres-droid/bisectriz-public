import { useParams } from 'react-router-dom';
import { useLanguage } from '../i18n';
import NotFound from '../shell/NotFound';
import usePageTitle from '../shell/usePageTitle';
import GuideLayout from './GuideLayout';
import { strategyById, strategyTo } from './olimpiada';

// One Olimpiada strategy lesson (PLAN F4-4), on the same layout as the SAT guides.
// It lives under its path (/olimpiada/estrategias/<id> or /primaria/estrategias/<id>),
// so practising and going back stay in the student's own path.

export default function StrategyPage({ base = '/olimpiada' }) {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const lesson = strategyById(id);
  usePageTitle(lesson ? lesson.title[lang] : t('notFound.title'));
  if (!lesson) return <NotFound />;
  return (
    <GuideLayout
      guide={lesson}
      lang={lang}
      caption={t('strategies.title')}
      practice={{ to: `${base}/practicar`, label: t('pathPage.start') }}
      back={{ to: strategyTo(null, base), label: t('strategies.back') }}
    />
  );
}
