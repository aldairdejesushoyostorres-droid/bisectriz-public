import { cx } from './cx';

import { BRAND_NAME } from '../brand/name';

export { BRAND_NAME };

// The mark: an angle with its bisector (ink rays, accent bisector, a small arc at the vertex).
// Same drawing as design/logo/mark.svg.
export function LogoMark({ size = 28, title, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      strokeLinecap="round"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      className={className}
    >
      <path d="M5 26H28M5 26L16.5 6.1" stroke="currentColor" strokeWidth="2" />
      <path d="M5 26L26.2 13.8" className="stroke-accent" strokeWidth="2" />
      <path d="M14 26A9 9 0 0 0 9.5 18.2" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

// Mark + wordmark (Newsreader italic 500), for the top of every page. The wordmark is live
// text so it stays sharp and follows BRAND_NAME; it is also the accessible name.
export default function Logo({ size = 'md', mark = true, className }) {
  const lg = size === 'lg';
  return (
    <span className={cx('inline-flex items-center gap-2 text-ink', className)}>
      {mark ? <LogoMark size={lg ? 34 : 26} /> : null}
      <span className={cx('font-serif font-medium italic leading-none', lg ? 'text-[32px]' : 'text-[24px]')}>{BRAND_NAME}</span>
    </span>
  );
}
