import { Link } from 'react-router-dom';
import Icon from './Icon';
import { cx, FOCUS } from './cx';

// The ruled bar above every practice screen: back to the index, where you are, the timer, the tools.
// Pass `backTo` (a route) or `onBack`; children are ToolButtons. The timer turns `wrong` when `timerUrgent`.
// `heading` makes the title the page's h1, for screens with no other one (a running session).
export default function SessionBar({ title, subtitle, backTo, onBack, backLabel, timer, timerLabel, timerUrgent = false, heading = false, children, className }) {
  const Title = heading ? 'h1' : 'p';
  const backCls = cx('grid h-11 w-11 place-items-center rounded-control text-ink hover:bg-surface', FOCUS);
  const back = backTo
    ? <Link to={backTo} aria-label={backLabel} className={backCls}><Icon name="back" size={20} /></Link>
    : onBack
      ? <button type="button" onClick={onBack} aria-label={backLabel} className={cx(backCls, 'border-0 bg-transparent cursor-pointer')}><Icon name="back" size={20} /></button>
      : null;
  return (
    <header className={cx('flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper px-4 py-2 font-ui sm:px-16', className)}>
      <div className="flex min-w-0 items-center gap-2">
        {back}
        <div className="min-w-0 leading-tight">
          <Title className="m-0 truncate font-serif text-lg font-normal text-ink">{title}</Title>
          {subtitle ? <p className="m-0 truncate text-sm text-muted">{subtitle}</p> : null}
        </div>
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-1">
        {timer ? (
          <span role="timer" aria-label={timerLabel} className={cx('px-3 text-[22px] font-medium tabular-nums', timerUrgent ? 'text-wrong' : 'text-ink')}>
            {timer}
          </span>
        ) : null}
        {children}
      </div>
    </header>
  );
}
