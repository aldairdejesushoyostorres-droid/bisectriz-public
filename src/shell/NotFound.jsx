import { useLanguage } from '../i18n';
import { Button, Notice } from '../ui';
import { GUTTER } from './AppShell';
import usePageTitle from './usePageTitle';

export default function NotFound() {
  const { t } = useLanguage();
  usePageTitle(t('notFound.title'));
  return (
    <div className={GUTTER}>
      <div className="max-w-3xl py-12 sm:py-20">
        <h1 className="sr-only">{t('notFound.title')}</h1>
        <Notice
          title={t('notFound.title')}
          action={<Button variant="quiet" to="/">{t('pathPage.backToIndex')}</Button>}
        >
          {t('notFound.body')}
        </Notice>
      </div>
    </div>
  );
}
