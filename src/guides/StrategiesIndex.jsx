import { useLanguage } from '../i18n';
import { IndexRow } from '../ui';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { OLIMPIADA_STRATEGIES, strategyTo } from './olimpiada';

// The list of Olimpiada strategy lessons (PLAN F4-4), under the student's path:
// /olimpiada/estrategias or /primaria/estrategias. A page of its own, so it does not
// load KaTeX; the summaries are plain text.

export default function StrategiesIndex({ base = '/olimpiada' }) {
  const { t, lang } = useLanguage();
  const title = t('strategies.title');
  usePageTitle(title);
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-10 py-12 sm:py-20">
        <header className="flex flex-col gap-4">
          <h1 className="type-display m-0">{title}</h1>
          <p className="type-body m-0 max-w-[48ch] text-muted">{t('strategies.intro')}</p>
        </header>
        <ul className="m-0 list-none divide-y divide-line border-t border-ink p-0">
          {OLIMPIADA_STRATEGIES.map((s) => (
            <li key={s.id}>
              <IndexRow title={s.title[lang]} description={s.summary[lang]} to={strategyTo(s.id, base)} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
