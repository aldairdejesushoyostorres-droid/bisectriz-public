import { useT } from '../i18n';
import { cx, FOCUS } from '../ui/cx';
import { withExtraTime } from './extraTime';

// The extra-time checkbox on an exam's intro (SAT mock, Olimpiada exam).
/** The checkbox on an exam's intro. `base` = the normal minutes. */
export default function ExtraTimeOption({ id, checked, onChange, base }) {
  const t = useT();
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-describedby={`${id}-hint`}
        className={cx('mt-1 h-5 w-5 flex-none cursor-pointer accent-accent', FOCUS)}
      />
      <div className="flex flex-col gap-1">
        <label htmlFor={id} className="type-body cursor-pointer font-medium text-ink">{t('extraTime.label')}</label>
        <p id={`${id}-hint`} className="m-0 max-w-[56ch] font-ui text-sm text-muted">
          {t('extraTime.hint', { minutes: withExtraTime(base, true), base })}
        </p>
      </div>
    </div>
  );
}
