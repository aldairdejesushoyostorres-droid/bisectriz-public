import Icon from './Icon';
import { cx, FOCUS } from './cx';

// Quiet tools in the session bar (Hint, Calculator, Mark for review).
// iconOnly on phones: the label becomes the accessible name. `pressed` for toggles.
export default function ToolButton({ icon, label, iconOnly = false, pressed, className, ...rest }) {
  return (
    <button
      type="button"
      aria-label={iconOnly ? label : undefined}
      aria-pressed={pressed === undefined ? undefined : pressed}
      className={cx(
        'inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-control border-0 font-ui text-[15px] cursor-pointer transition-colors duration-150',
        iconOnly ? 'w-11 px-0' : 'px-3',
        pressed ? 'bg-accent-soft text-accent font-semibold' : 'bg-transparent text-ink hover:bg-surface',
        FOCUS,
        className,
      )}
      {...rest}
    >
      <Icon name={icon} size={iconOnly ? 20 : 18} />
      {iconOnly ? null : label}
    </button>
  );
}
