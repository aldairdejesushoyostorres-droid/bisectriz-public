import { useT } from '../i18n';
import { Button, Notice } from '../ui';
import { GUTTER } from './layout';

export default function RouteLoadFailure() {
  const t = useT();
  return (
    <div className={`${GUTTER} my-16`}>
      <Notice
        tone="error"
        title={t('routeLoad.title')}
        className="max-w-xl"
        action={<Button onClick={() => window.location.reload()}>{t('routeLoad.reload')}</Button>}
      >
        {t('routeLoad.body')}
      </Notice>
      <Button variant="quiet" to="/" className="mt-4">{t('reviewQueue.home')}</Button>
    </div>
  );
}
