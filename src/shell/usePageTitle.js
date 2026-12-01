import { useEffect } from 'react';
import { useLanguage } from '../i18n';
import { BRAND_NAME } from '../ui';

// Set the tab title for the current page (and again when the language changes).
// No page = the home title.
export default function usePageTitle(page) {
  const { t } = useLanguage();
  const title = page
    ? t('shell.pageTitle', { page, brand: BRAND_NAME })
    : t('shell.title', { brand: BRAND_NAME });
  useEffect(() => {
    document.title = title;
  }, [title]);
}
