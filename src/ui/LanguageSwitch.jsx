import { useLanguage } from '../i18n';
import { cx } from './cx';

const OPTIONS = [
  { value: 'es', label: 'ES' },
  { value: 'en', label: 'EN' },
];

// Spanish / English switch, on every screen: two quiet words, the current one in ink.
// Uncontrolled by default (drives the interface language); pass value + onChange to
// control something else, such as the language of one Olympiad problem.
export default function LanguageSwitch({ value, onChange, label, options = OPTIONS, className }) {
  const { lang, setLang, t } = useLanguage();
  const current = value ?? lang;
  const select = onChange ?? setLang;
  return (
    <div role="group" aria-label={label ?? t('common.language')} className={cx('inline-flex items-center', className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={o.value === current}
          onClick={() => select(o.value)}
          className={cx(
            'h-11 min-w-11 rounded-control border-0 bg-transparent px-2 font-ui text-sm cursor-pointer',
            'focus-visible:outline-2 focus-visible:outline-focus focus-visible:-outline-offset-2',
            o.value === current ? 'font-semibold text-ink' : 'text-muted hover:text-ink',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
