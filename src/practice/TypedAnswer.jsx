import { useT } from '../i18n';
import { cx, FOCUS } from '../ui/cx';
import { commaPreview } from '../utils/answerCheck';

export default function TypedAnswer({ question, value, onChange, locked, tone }) {
  const t = useT();
  const preview = commaPreview(value);
  return (
    <div className="flex max-w-sm flex-col gap-2 font-ui">
      <label htmlFor={`typed-${question.id}`} className="text-[15px] font-medium text-ink">{t('practice.yourAnswer')}</label>
      <input
        id={`typed-${question.id}`}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        readOnly={locked}
        autoComplete="off"
        spellCheck={false}
        aria-describedby={`typed-help-${question.id}`}
        className={cx(
          'h-13 rounded-control border bg-surface px-4 font-serif text-xl text-ink tabular-nums',
          tone === 'correct' ? 'border-2 border-correct' : tone === 'wrong' ? 'border-2 border-wrong' : 'border-control',
          FOCUS,
        )}
      />
      <p id={`typed-help-${question.id}`} aria-live="polite" className="m-0 break-words text-sm text-muted">
        {preview ? t('practice.typedReading', { value: preview }) : t('practice.typedHelp')}
      </p>
    </div>
  );
}
