import { forwardRef } from 'react';
import MathText from '../components/MathText';
import { useT } from '../i18n';
import { Sheet } from '../ui';
import { cx } from '../ui/cx';

// The statement of one exercise on graph paper, with its figure. The statement is
// focusable (`ref`), so a new exercise can start there for keyboard and screen-reader
// users; its id (`statement-<question id>`) labels the answers.
const Statement = forwardRef(function Statement({ question, caption, note, label, number }, ref) {
  const t = useT();
  return (
    <Sheet caption={caption} note={note} lang={question.lang}>
      <div
        ref={ref}
        id={`statement-${question.id}`}
        tabIndex={-1}
        role="group"
        aria-label={label}
        className={cx('rounded-control outline-none', question.kids && 'type-statement-kids')}
      >
        <MathText text={question.statement} className="block overflow-x-auto whitespace-normal" />
      </div>
      {question.figure ? (
        <figure className="m-0 self-center">
          <img
            src={question.figure.src}
            alt={question.figure.alt ?? t('practice.figureAlt', { n: number })}
            loading="lazy"
            className="cuaderno-figure block h-auto max-h-80 max-w-full"
          />
        </figure>
      ) : null}
    </Sheet>
  );
});

export default Statement;
