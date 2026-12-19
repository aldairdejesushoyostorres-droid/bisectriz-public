import { useLanguage } from '../i18n';
import { Button } from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { addDays, formatDay } from './review';

export default function ReviewSchedule({ due, next, now }) {
  const { t, lang } = useLanguage();
  const tomorrow = next?.day === addDays(now, 1);
  const date = next ? formatDay(next.day, lang) : null;
  const nextKey = tomorrow ? 'tomorrow' : 'later';

  return (
    <div className="flex max-w-[48ch] flex-col items-start gap-3">
      {due || next ? <p className="type-small m-0 text-muted">{t('reviewQueue.purpose')}</p> : null}
      {due > 0 ? (
        <Button to="/repaso">{t(due === 1 ? 'reviewQueue.start.one' : 'reviewQueue.start.other', { count: due })}</Button>
      ) : (
        <p className="type-small m-0 text-muted">
          {next
            ? t(`reviewQueue.${nextKey}.${next.count === 1 ? 'one' : 'other'}`, { count: next.count, date })
            : t('reviewQueue.emptyBody')}
        </p>
      )}
      {due > 0 && next ? <p className="type-small m-0 text-muted">{t('reviewQueue.also', { date })}</p> : null}
      <details className="type-small text-muted">
        <summary className={cx('w-fit cursor-pointer rounded-control py-2 text-accent underline underline-offset-4', FOCUS)}>
          {t('reviewQueue.how')}
        </summary>
        <ul className="m-0 list-disc space-y-1 py-1 ps-5">
          <li>{t('reviewQueue.firstStep')}</li>
          <li>{t('reviewQueue.rightStep')}</li>
          <li>{t('reviewQueue.wrongStep')}</li>
        </ul>
      </details>
    </div>
  );
}
