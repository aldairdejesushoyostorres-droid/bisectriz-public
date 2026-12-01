import { Link } from 'react-router-dom';
import { cx, FOCUS } from './cx';

// One entry of the table of contents: a serif title, a dotted leader, and the "page"
// on the right (a count, a score, or an italic accent word like "new"), with an optional
// description under it. A link when given `to` (inside the app) or `href` (another site,
// in a new tab); a plain row otherwise (results by skill).
const PAGE_TONE = { accent: 'text-accent italic', wrong: 'text-wrong' };

export default function IndexRow({ title, page, pageTone, description, to, href, size = 'lg', className }) {
  const lg = size === 'lg';
  const content = (
    <>
      <span className="flex items-baseline gap-2.5">
        <span className={lg ? 'type-entry' : 'font-serif text-xl sm:text-2xl'}>{title}</span>
        {page == null ? null : (
          <>
            <span aria-hidden="true" className="cuaderno-leader" />
            <span className={cx('whitespace-nowrap font-serif tabular-nums text-lg sm:text-2xl', PAGE_TONE[pageTone] ?? (lg ? 'text-muted' : 'text-ink'))}>
              {page}
            </span>
          </>
        )}
      </span>
      {description ? <span className="font-ui text-sm text-muted">{description}</span> : null}
    </>
  );
  const cls = cx('flex flex-col gap-1 py-3 text-ink no-underline sm:py-4', className);
  const link = cx(cls, 'rounded-control hover:text-accent', FOCUS);
  if (to) return <Link to={to} className={link}>{content}</Link>;
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{content}</a>;
  return <div className={cls}>{content}</div>;
}
