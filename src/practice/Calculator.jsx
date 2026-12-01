import { useEffect, useRef, useState } from 'react';
import { useT } from '../i18n';
import { Icon } from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { evaluateCalculation, formatResult } from './calculate';

// The practice calculator: a quiet floating sheet (bottom of the screen on phones,
// bottom right on a computer) that never covers the answer controls for long and
// never blocks the page. Type an expression or use the keys; Enter computes.
// Evaluation goes through calcEval's fixed grammar (no eval).
const KEYS = [
  ['(', ')', '√', '^'],
  ['7', '8', '9', '÷'],
  ['4', '5', '6', '×'],
  ['1', '2', '3', '−'],
  ['0', '.', 'π', '+'],
];
const INSERT = { '÷': '/', '×': '*', '−': '-' };
const SCIENTIFIC_KEYS = [
  ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['ln', 'ln('], ['log', 'log('],
  ['sin⁻¹', 'asin('], ['cos⁻¹', 'acos('], ['tan⁻¹', 'atan('], ['eˣ', 'exp('], ['10ˣ', '10^('],
  ['sinh', 'sinh('], ['cosh', 'cosh('], ['tanh', 'tanh('], ['x²', '^2'], ['x⁻¹', '^(-1)'],
  ['∛', 'cbrt('], ['root', 'root('], ['abs', 'abs('], ['x!', '!'], ['%', '%'],
  ['nCr', 'nCr('], ['nPr', 'nPr('], ['mod', 'mod('], ['e', 'e'], ['EE', 'E'],
  ['floor', 'floor('], ['ceil', 'ceil('], ['round', 'round('], ['Ans', 'Ans'], [',', ','],
];

const KEY = 'h-11 rounded-control font-serif text-lg cursor-pointer transition-colors duration-150';
const keyCls = cx(KEY, 'border border-line bg-paper text-ink hover:bg-surface', FOCUS);
const equalsCls = cx(KEY, 'col-span-2 border-0 bg-ink font-ui text-base font-semibold text-paper hover:bg-ink/90', FOCUS);

export default function Calculator({ onClose }) {
  const t = useT();
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [answer, setAnswer] = useState(null);
  const [isRad, setIsRad] = useState(false);
  const [scientific, setScientific] = useState(false);
  const input = useRef(null);

  useEffect(() => {
    if (window.matchMedia?.('(pointer: fine)').matches) input.current?.focus();
  }, []);

  const compute = () => {
    if (!expression.trim()) return;
    const value = evaluateCalculation(expression, isRad, answer);
    setResult(formatResult(value) ?? t('calculator.error'));
    if (value !== null) setAnswer(value);
  };
  const press = (value) => {
    setExpression((e) => (e + value).slice(0, 512));
    setResult('');
  };

  return (
    <div
      role="dialog"
      aria-labelledby="calculator-title"
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      className="fixed inset-x-0 bottom-0 z-20 flex max-h-[calc(100dvh-1rem)] flex-col gap-2 rounded-t-sheet border border-line bg-paper p-4 font-ui shadow-lift sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96 sm:max-h-[calc(100dvh-3rem)] sm:rounded-sheet"
    >
      <div className="flex items-center justify-between">
        <h2 id="calculator-title" className="m-0 font-serif text-lg font-normal text-ink">{t('practice.calculator')}</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => { setIsRad((r) => !r); setResult(''); }}
            aria-label={t('calculator.angle', { unit: isRad ? t('calculator.radians') : t('calculator.degrees') })}
            className={cx('h-11 rounded-control border-0 bg-transparent px-3 text-sm text-muted cursor-pointer hover:bg-surface', FOCUS)}
          >
            {isRad ? 'rad' : 'deg'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className={cx('grid h-11 w-11 place-items-center rounded-control border-0 bg-transparent text-ink cursor-pointer hover:bg-surface', FOCUS)}
          >
            <Icon name="cross" size={20} />
          </button>
        </div>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); compute(); }}
        className="flex flex-col gap-1 border-b border-ink pb-2"
      >
        <label htmlFor="calculator-input" className="sr-only">{t('calculator.expression')}</label>
        <input
          ref={input}
          id="calculator-input"
          value={expression}
          onChange={(e) => { setExpression(e.target.value); setResult(''); }}
          maxLength={512}
          autoComplete="off"
          spellCheck={false}
          className={cx('w-full rounded-control border-0 bg-transparent px-1 py-1 font-serif text-xl text-ink tabular-nums', FOCUS)}
        />
        <output htmlFor="calculator-input" aria-live="polite" className="min-h-8 px-1 text-right font-serif text-2xl text-ink tabular-nums">
          {result ? `= ${result}` : ''}
        </output>
      </form>

      <div className="min-h-0 overflow-y-auto p-1">
        <button
          type="button"
          aria-expanded={scientific}
          aria-controls="calculator-scientific"
          onClick={() => setScientific((shown) => !shown)}
          className={cx('mb-2 h-11 rounded-control border border-line px-3 text-sm text-ink cursor-pointer hover:bg-surface', FOCUS)}
        >
          {t(scientific ? 'calculator.basic' : 'calculator.scientific')}
        </button>
        <div id="calculator-scientific" hidden={!scientific}>
          <div className="grid grid-cols-5 gap-1.5">
            {SCIENTIFIC_KEYS.map(([label, value]) => (
              <button key={label} type="button" onClick={() => press(value)} className={cx(keyCls, 'text-base')}>
                {label}
              </button>
            ))}
          </div>
          <p className="my-2 text-xs text-muted">{t('calculator.scientificHelp')}</p>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {KEYS.flat().map((key) => (
            <button key={key} type="button" onClick={() => press(INSERT[key] ?? key)} className={keyCls}>{key}</button>
          ))}
          <button type="button" onClick={() => { setExpression(''); setResult(''); }} className={cx(keyCls, 'font-ui text-sm')}>
            {t('calculator.clear')}
          </button>
          <button type="button" onClick={() => { setExpression((e) => e.slice(0, -1)); setResult(''); }} aria-label={t('calculator.delete')} className={cx(keyCls, 'font-ui text-sm')}>
            ⌫
          </button>
          <button type="button" onClick={compute} className={equalsCls}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}
