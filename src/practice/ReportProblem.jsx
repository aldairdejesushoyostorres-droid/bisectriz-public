import { useT } from '../i18n';
import { CONTACT_EMAIL } from '../legal/content';
import { cx, FOCUS } from '../ui/cx';

// Build a draft only from the public exercise reference. Keep the URL, session,
// student identity, selected answer and progress out of the email.
export default function ReportProblem({ id, lang }) {
  const t = useT();
  const reference = `${id} · ${lang.toUpperCase()}`;
  const subject = encodeURIComponent(`Bisectriz · ${reference}`);
  const body = encodeURIComponent(t('report.prompt') + '\r\n');
  return (
    <details className="text-sm text-muted">
      <summary className={cx('w-fit cursor-pointer py-3 hover:text-ink', FOCUS)}>{t('report.title')}</summary>
      <div className="flex max-w-prose flex-col gap-3 border-l-2 border-line pl-4">
        <p className="m-0 font-semibold text-ink">{reference}</p>
        <p className="m-0">{t('report.notice')}</p>
        <a className={cx('w-fit text-accent underline underline-offset-4', FOCUS)}
          href={`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`}>{t('report.compose')}</a>
        <p className="m-0 break-words">{t('report.fallback', { email: CONTACT_EMAIL })}</p>
      </div>
    </details>
  );
}
