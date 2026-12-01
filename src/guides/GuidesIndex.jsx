import { SAT_DOMAINS, SAT_SKILLS } from '../data/satSkills';
import { useLanguage } from '../i18n';
import { IndexRow } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { guideById, guideForSkill, guideTo } from './sat';

// The list of SAT guides (PLAN F3-6): /sat/guias, the test strategies and one guide per
// skill, domain by domain (skills without a guide yet say so). A page of its own, so it
// does not load KaTeX; the titles and summaries it shows are plain text.

// A skill taught inside another skill's guide (study design, in inference) has no row.
const covered = (skillId) => guideForSkill(skillId)?.skill !== skillId && guideForSkill(skillId) !== null;

export default function GuidesIndex() {
  const { t, lang } = useLanguage();
  const title = t('guides.title');
  usePageTitle(title);
  const strategies = guideById('estrategias');
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-10 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{title}</h1>
          <p className="type-body m-0 max-w-[48ch] text-muted">{t('guides.intro')}</p>
        </header>
        <ul className="m-0 list-none border-t border-ink p-0">
          <li>
            <IndexRow title={strategies.title[lang]} description={strategies.summary[lang]} to={guideTo(strategies.id)} />
          </li>
        </ul>
        {SAT_DOMAINS.map((d) => (
          <section key={d.id} aria-labelledby={`guides-${d.id}`}>
            <h2 id={`guides-${d.id}`} className="type-caption m-0 mb-2 text-muted">{t(`satDomains.${d.id}`)}</h2>
            <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
              {SAT_SKILLS.filter((s) => s.domain === d.id && !covered(s.id)).map((s) => {
                const guide = guideForSkill(s.id);
                return (
                  <li key={s.id}>
                    {guide
                      ? <IndexRow size="md" title={guide.title[lang]} to={guideTo(guide.id)} />
                      : <IndexRow size="md" title={t(`satSkills.${s.id}`)} page={t('guides.soon')} />}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
