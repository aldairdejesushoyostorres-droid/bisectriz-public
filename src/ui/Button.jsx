import { Link } from 'react-router-dom';
import { cx, FOCUS } from './cx';

// One primary (accent) button per screen: the next step. Labels are short verbs.
// secondary = ink outline (Next exercise), quiet = hairline (Calculator, Back to index),
// ink = filled ink (exam navigation), link = accent text.
const BASE = 'inline-flex items-center justify-center gap-2 whitespace-nowrap font-ui cursor-pointer transition-colors duration-150 ease-cuaderno disabled:cursor-not-allowed disabled:opacity-45';
const SIZES = {
  md: 'h-11 px-5 text-[15px] rounded-button',
  lg: 'h-13 px-7 text-base rounded-button',
};
const VARIANTS = {
  primary: 'border-0 bg-accent font-semibold text-on-accent hover:bg-accent/90',
  secondary: 'border border-ink bg-transparent font-semibold text-ink hover:bg-surface',
  quiet: 'border border-control bg-transparent font-medium text-ink hover:bg-surface',
  ink: 'border-0 bg-ink font-semibold text-paper hover:bg-ink/90',
  link: 'border-0 bg-transparent font-semibold text-accent px-1! underline underline-offset-4 hover:decoration-2',
};

export default function Button({ variant = 'primary', size = 'md', to, href, className, children, type = 'button', ...rest }) {
  const cls = cx(BASE, SIZES[size] ?? SIZES.md, VARIANTS[variant] ?? VARIANTS.primary, FOCUS, className);
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button type={type} className={cls} {...rest}>{children}</button>;
}
