import { useEffect, useState } from 'react';
import { hasNewBuild, refreshOfflineShell } from '../app/recoverLoad';
import { useT } from '../i18n';
import { Button, Notice } from '../ui';
import { GUTTER } from './layout';

export default function RouteLoadFailure({ bank = false }) {
  const t = useT();
  const [updated, setUpdated] = useState(false);
  const [reloading, setReloading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    hasNewBuild(controller.signal).then((changed) => {
      if (changed && !controller.signal.aborted) setUpdated(true);
    });
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const reload = async (event) => {
    if (reloading) return;
    const button = event.currentTarget;
    const url = window.location.href;
    setReloading(true);
    await refreshOfflineShell();
    // Don't reload a different screen if the student left while updating.
    if (!button.isConnected) return;
    if (window.location.href === url) window.location.reload();
    else setReloading(false);
  };
  return (
    <div className={`${GUTTER} my-16`}>
      <Notice
        tone="error"
        title={t(bank ? 'practice.loadErrorTitle' : 'routeLoad.title')}
        className="max-w-xl"
        action={(
          <Button disabled={reloading} onClick={reload}>
            {t(reloading ? 'routeLoad.reloading' : 'routeLoad.reload')}
          </Button>
        )}
      >
        {t(updated ? 'routeLoad.updated' : 'routeLoad.body')}
      </Notice>
      <Button variant="quiet" to="/" className="mt-4">{t('reviewQueue.home')}</Button>
    </div>
  );
}
