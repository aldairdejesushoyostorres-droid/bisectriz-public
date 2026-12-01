import { useParams } from 'react-router-dom';
import { SAT_SKILLS } from '../data/satSkills';
import { useLanguage } from '../i18n';
import NotFound from '../shell/NotFound';
import usePageTitle from '../shell/usePageTitle';
import { skillPracticeTo } from '../practice/diagnostic';
import GuideLayout from './GuideLayout';
import { guideById } from './sat';

// One SAT guide (PLAN F3-6): /sat/guias/<id>, on the shared guide layout.

export default function GuidePage() {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const guide = guideById(id);
  usePageTitle(guide ? guide.title[lang] : t('notFound.title'));
  if (!guide) return <NotFound />;
  return (
    <GuideLayout
      guide={guide}
      lang={lang}
      caption={guide.skill ? t(`satDomains.${SAT_SKILLS.find((s) => s.id === guide.skill).domain}`) : t('guides.title')}
      practice={guide.skill ? { to: skillPracticeTo(guide.skill), label: t('guides.practise') } : { to: '/sat/practicar', label: t('pathPage.start') }}
      back={{ to: '/sat/guias', label: t('guides.backToGuides') }}
    />
  );
}
