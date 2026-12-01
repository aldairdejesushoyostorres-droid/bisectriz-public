import { useT } from '../i18n';
import Button from './Button';
import Icon from './Icon';
import { cx } from './cx';

// After checking: one line, colour plus icon plus words. "Correct." / "Not this one. The answer is C."
export function Verdict({ tone = 'correct', children, className }) {
  return (
    <p role="status" className={cx('m-0 flex items-center gap-2 font-ui text-[17px] leading-snug font-semibold', tone === 'correct' ? 'text-correct' : 'text-wrong', className)}>
      <Icon name={tone === 'correct' ? 'check' : 'cross'} size={20} strokeWidth={2} />
      {children}
    </p>
  );
}

// The worked solution, set in serif like a textbook: a heading, then numbered steps or prose.
// Children usually MathText; `others` explains the wrong options.
export function Explanation({ title, children, others, othersTitle, className }) {
  const t = useT();
  return (
    <section aria-label={title} className={cx('flex max-w-[56ch] flex-col gap-3 font-serif text-ink', className)}>
      <h2 className="type-heading m-0">{title}</h2>
      <div className="type-statement">{children}</div>
      {others ? (
        <>
          <h3 className="type-caption m-0 mt-2 text-muted">{othersTitle ?? t('practice.whyOthers')}</h3>
          <div className="type-statement">{others}</div>
        </>
      ) : null}
    </section>
  );
}

// Only on request: a margin note, one or two sentences towards the first step.
export function Hint({ title, children, onHide, hideLabel, className }) {
  const t = useT();
  const heading = title ?? t('practice.hint');
  return (
    <aside aria-label={heading} className={cx('font-ui text-sm leading-relaxed text-muted', className)}>
      <p className="m-0">
        <span className="font-serif text-base text-ink italic">{heading}.</span>{' '}
        {children}
      </p>
      {onHide ? (
        <Button variant="link" onClick={onHide} className="mt-1 px-0! text-sm!">{hideLabel ?? t('practice.hideHint')}</Button>
      ) : null}
    </aside>
  );
}

// Empty states (info) and failures (error). Say what happened and what happens next; one action at most.
export function Notice({ tone = 'info', title, children, action, className }) {
  const error = tone === 'error';
  return (
    <div
      role={error ? 'status' : undefined}
      className={cx('flex flex-col gap-1.5 border-t py-4 font-ui text-ink', error ? 'border-wrong' : 'border-ink', className)}
    >
      <p className="m-0 flex items-center gap-2 font-serif text-xl">
        {error ? <span className="text-wrong"><Icon name="offline" /></span> : null}
        {title}
      </p>
      <div className="text-[15px] leading-relaxed text-muted">{children}</div>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
