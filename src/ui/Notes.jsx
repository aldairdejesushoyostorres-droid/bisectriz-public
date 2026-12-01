import { cx } from './cx';

// Textbook furniture: the graph-paper sheet a problem sits on, margin notes, and big numerals.

// The problem statement on graph paper. `caption` is the italic line above it
// ("Exercise 4, normal level"); `note` adds a superscript that points to a MarginNote.
export function Sheet({ caption, note, children, className, ...rest }) {
  return (
    <div className={cx('cuaderno-grid flex flex-col gap-4 rounded-sheet border border-line px-5 py-6 text-ink sm:px-8 sm:py-7', className)} {...rest}>
      {caption ? (
        <p className="type-caption m-0 text-muted">
          {caption}
          {note ? <sup className="ml-0.5 font-ui text-[11px] text-accent not-italic">{note}</sup> : null}
        </p>
      ) : null}
      <div className="type-statement flex flex-col gap-4">{children}</div>
    </div>
  );
}

// A note in the margin: an italic serif lead ("Skill.", "Note.") and a sentence.
// tone wrong = the note after a mistake, on a soft tint. `mark` is its superscript number.
export function MarginNote({ label, mark, tone, children, className }) {
  return (
    <p className={cx('m-0 font-ui text-sm leading-relaxed', tone === 'wrong' ? 'rounded-control bg-wrong-soft px-4 py-3.5 text-ink' : 'text-muted', className)}>
      {mark ? <sup className="mr-1 text-[11px] text-accent">{mark}</sup> : null}
      <span className="font-serif text-base text-ink italic">{label}</span>{' '}
      {children}
    </p>
  );
}

// A serif numeral with a label under it ("5 days in a row"). tone accent for the actionable one.
export function Stat({ value, label, tone, className }) {
  return (
    <div className={cx('flex flex-col gap-1', className)}>
      <span className={cx('type-numeral', tone === 'accent' ? 'text-accent' : 'text-ink')}>{value}</span>
      <span className="font-ui text-sm text-muted">{label}</span>
    </div>
  );
}

// The session result: a huge correct count over a muted total. `label` reads it whole.
export function Score({ correct, total, label, className }) {
  return (
    <div className="cuaderno-score">
      <p role="img" aria-label={label} className={cx('type-score m-0 text-ink', className)}>
        {correct}<span className="inline-block text-[0.53em] text-muted">/{total}</span>
      </p>
    </div>
  );
}
