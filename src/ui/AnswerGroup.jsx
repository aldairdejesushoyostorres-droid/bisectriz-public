import { GroupContext } from './answerGroupContext';
import { cx } from './cx';

// Wraps AnswerChoices or AnswerTiles. While answering it is a radio group of native
// radio inputs sharing `name` (arrow keys move between them for free); once the answer
// is checked (`locked`) it becomes a plain list, so nothing pretends to be selectable.
// Label it with the question: `labelledBy` (id of the question text) or `label`.
// layout: list = ruled rows (phones, long answers) · row = boxed, four across from sm
// (short SAT answers on a computer) · grid = boxed, two across (SAT answers a little
// longer) · tiles = five across (Olimpiada A–E).
const LAYOUTS = {
  list: 'flex flex-col',
  row: 'flex flex-col gap-3 sm:grid sm:grid-cols-4',
  grid: 'flex flex-col gap-3 sm:grid sm:grid-cols-2',
  tiles: 'grid grid-cols-5 gap-2 sm:gap-2.5',
};

export default function AnswerGroup({ name, locked = false, labelledBy, label, layout = 'list', className, children }) {
  return (
    <GroupContext.Provider value={{ name, locked, layout }}>
      <div
        role={locked ? 'list' : 'radiogroup'}
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : label}
        className={cx(LAYOUTS[layout] ?? LAYOUTS.list, className)}
      >
        {children}
      </div>
    </GroupContext.Provider>
  );
}
