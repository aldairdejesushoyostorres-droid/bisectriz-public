import { useT } from '../i18n';
import { useAnswerGroup } from './answerGroupContext';
import { cx, FOCUS_WITHIN } from './cx';

// Five-across tiles for short answers (Olimpiada A–E): "(D) 10" in serif. size lg for primaria.
// Use inside <AnswerGroup layout="tiles">. When `value` is markup (MathText), pass its words as `label`.
const TILE = {
  idle: 'border border-control bg-surface cursor-pointer hover:border-ink',
  selected: 'border-[1.5px] border-accent bg-accent-soft cursor-pointer',
  correct: 'border-2 border-correct bg-correct-soft',
  incorrect: 'border-2 border-wrong bg-wrong-soft',
  dimmed: 'border border-line bg-transparent text-muted',
};
const LETTER = { selected: 'text-accent font-semibold', correct: 'text-correct font-semibold', incorrect: 'text-wrong font-semibold' };

export default function AnswerTile({ letter, value, label, state = 'idle', size = 'md', onSelect, className }) {
  const t = useT();
  const { name, locked } = useAnswerGroup();
  const lg = size === 'lg';
  const words = label ?? value;
  const cls = cx(
    // Letter over value on phones (five tiles in 390px), side by side from sm.
    'flex min-w-0 flex-col items-center justify-center gap-1 px-1.5 font-serif text-ink transition-colors duration-150 sm:flex-row sm:items-center sm:gap-2',
    lg ? 'min-h-17 rounded-button pt-5 pb-4' : 'min-h-15 rounded-control pt-4 pb-3',
    TILE[state] ?? TILE.idle,
    className,
  );
  const body = (
    <>
      <span className={cx('italic', LETTER[state] ?? 'text-muted')}>({letter})</span>
      <span className={cx('leading-none tabular-nums', lg ? 'text-2xl' : 'text-[21px]')}>{value}</span>
    </>
  );

  if (locked) {
    const suffix = state === 'correct' ? `, ${t('practice.tagCorrect')}` : state === 'incorrect' ? `, ${t('practice.tagYourAnswer')}` : '';
    return (
      <div role="listitem" className={cls}>
        <span className="sr-only">{`${letter}, ${words}${suffix}`}</span>
        <span aria-hidden="true" className="contents">{body}</span>
      </div>
    );
  }
  return (
    <label className={cx(cls, FOCUS_WITHIN)}>
      <input
        type="radio"
        className="sr-only"
        name={name}
        value={letter}
        aria-label={`${letter}, ${words}`}
        checked={state === 'selected'}
        onChange={() => onSelect?.(letter)}
      />
      <span aria-hidden="true" className="contents">{body}</span>
    </label>
  );
}
