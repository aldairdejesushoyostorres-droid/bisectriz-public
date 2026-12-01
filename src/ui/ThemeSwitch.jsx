import { useTheme } from '../app/theme';
import { useLanguage } from '../i18n';
import ToolButton from './ToolButton';

// Light / dark, next to the language switch on every screen. One quiet icon button
// that cycles automatic → light → dark; the icon shows the current setting and the
// accessible name says what the next press does.
const ORDER = ['system', 'light', 'dark'];

export default function ThemeSwitch({ className }) {
  const { preference, setPreference } = useTheme();
  const { t } = useLanguage();
  const next = ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length];
  return (
    <ToolButton
      icon={preference}
      iconOnly
      label={t('theme.change', { current: t(`theme.${preference}`), next: t(`theme.${next}`) })}
      onClick={() => setPreference(next)}
      className={className}
    />
  );
}
