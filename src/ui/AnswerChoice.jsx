import { useT } from '../i18n';
import { useAnswerGroup } from './answerGroupContext';
import { cx, FOCUS_WITHIN } from './cx';

// One multiple-choice answer, set like a textbook: an italic serif letter "(b)", the content
// (usually MathText) and, once checked, a tag. state: idle | selected | correct | incorrect | dimmed.
// Ruled rows in a `list` group; boxed in a `row` group. Use inside an AnswerGroup.
const RULED = {
  idle: 'border-b border-line cursor-pointer hover:bg-surface',
  selected: 'rounded-control bg-accent-soft cursor-pointer',
};
const BOXED = {
  idle: 'rounded-control border border-control bg-surface cursor-pointer hover:border-ink',
  selected: 'rounded-control border-[1.5px] border-accent bg-accent-soft cursor-pointer',
};
const CHECKED = {
  correct: 'border-b-2 border-correct',
  incorrect: 'border-b-2 border-wrong',
  dimmed: 'border-b border-line text-muted',
};
const LETTER = { selected: 'text-accent font-semibold', correct: 'text-correct font-semibold', incorrect: 'text-wrong font-semibold' };
const TAG = { correct: 'text-correct', incorrect: 'text-wrong' };

export default function AnswerChoice({ letter, state = 'idle', tag, onSelect, children, className }) {
  const t = useT();
  const { name, locked, layout } = useAnswerGroup();
  const boxed = layout === 'row' || layout === 'grid';
  const tagText = tag !== undefined ? tag : state === 'correct' ? t('practice.tagCorrect') : state === 'incorrect' ? t('practice.tagYourAnswer') : '';
  const cls = cx(
    'flex min-h-13 w-full gap-3.5 py-3 text-left font-serif text-xl leading-snug text-ink transition-colors duration-150',
    boxed && !CHECKED[state] ? 'items-center justify-center px-4' : 'items-baseline px-3',
    CHECKED[state] ?? (boxed ? BOXED : RULED)[state] ?? (boxed ? BOXED : RULED).idle,
    className,
  );
  const body = (
    <>
      <span aria-hidden="true" className={cx('flex-none text-[17px] italic', LETTER[state] ?? 'text-muted')}>({letter})</span>
      <span className="sr-only">{letter}. </span>
      <span className={cx('min-w-0', !boxed && 'flex-1', state === 'incorrect' && 'line-through decoration-wrong [&_*]:line-through [&_*]:decoration-wrong')}>{children}</span>
      {tagText ? <span className={cx('ml-auto self-center font-ui text-sm font-semibold leading-none', TAG[state])}>{tagText}</span> : null}
    </>
  );

  if (locked) return <div role="listitem" className={cls}>{body}</div>;
  return (
    <label className={cx(cls, FOCUS_WITHIN)}>
      <input
        type="radio"
        className="sr-only"
        name={name}
        value={letter}
        checked={state === 'selected'}
        onChange={() => onSelect?.(letter)}
      />
      {body}
    </label>
  );
}
