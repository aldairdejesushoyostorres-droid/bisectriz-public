// The practice calculator's arithmetic: calcEval's fixed grammar (no eval), with the
// keypad's symbols (÷ × −) and a tidy result.
import { evaluateExpression } from '../utils/calcEval';

/** Number to show: up to 10 significant digits, no float noise ("0.1+0.2" -> 0.3). */
export function formatResult(value) {
  if (!Number.isFinite(value)) return null;
  return String(Number(value.toPrecision(10)));
}

export function evaluateCalculation(expression, isRad, answer) {
  try {
    const value = evaluateExpression(expression.replace(/÷/g, '/').replace(/×/g, '*').replace(/[−–]/g, '-'), isRad, answer);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

export function calculate(expression, isRad) {
  return formatResult(evaluateCalculation(expression, isRad));
}
