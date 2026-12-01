import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { GUTTER } from './AppShell';

// The frame of a practice session: no site header or footer, only the session bar
// the page draws, so the exercise has the whole screen.
export default function PracticeFrame() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Suspense fallback={<p role="status" className={`${GUTTER} type-body py-16 text-muted`}>{t('practice.loading')}</p>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
