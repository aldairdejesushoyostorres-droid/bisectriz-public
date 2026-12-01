// Safe scientific-expression evaluator for the on-screen calculator.
//
// Replaces the previous `new Function('return ' + str)()` — which executed a
// derived string as JavaScript — with a self-contained tokenizer + recursive
// descent parser for a fixed set of operations, constants and functions.
//
// Grammar (precedence low → high):
//   expr   := term (('+' | '-') term)*
//   term   := unary (('*' | '/' | implicit multiplication) unary)*
//   unary  := ('+' | '-') unary | power
//   power  := postfix ('^' unary)?            // right-associative; 2^-2 allowed
//   postfix:= primary ('!' | '%')?
//   primary:= number | const | ans | '√' primary | '(' expr ')' | func '(' expr (',' expr)? ')'

function trig(fn, quarterTurns, radians) {
  // Evaluate exact quarter turns without the floating-point noise in sin(π).
  if (Number.isSafeInteger(quarterTurns)) {
    const index = ((quarterTurns % 4) + 4) % 4;
    return fn[index];
  }
  return radians();
}

function root(x, degree) {
  if (degree === 0) return NaN;
  if (x < 0 && Number.isInteger(degree) && Math.abs(degree % 2) === 1) return -((-x) ** (1 / degree));
  return x ** (1 / degree);
}

function countSelections(n, k, unordered) {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(k) || k < 0 || k > n) return NaN;
  if (unordered) k = Math.min(k, n - k);
  let value = 1;
  for (let i = 1; i <= k && Number.isFinite(value); i++) {
    value *= unordered ? (n - k + i) / i : n - i + 1;
  }
  return Math.round(value);
}

const FUNCTIONS = new Map(Object.entries({
  log: [1, 2, (x, base = 10) => base > 0 && base !== 1 ? Math.log(x) / Math.log(base) : NaN],
  ln: [1, 1, Math.log],
  exp: [1, 1, Math.exp],
  sqrt: [1, 1, Math.sqrt],
  cbrt: [1, 1, Math.cbrt],
  root: [2, 2, root],
  abs: [1, 1, Math.abs],
  sinh: [1, 1, Math.sinh],
  cosh: [1, 1, Math.cosh],
  tanh: [1, 1, Math.tanh],
  floor: [1, 1, Math.floor],
  ceil: [1, 1, Math.ceil],
  round: [1, 1, Math.round],
  ncr: [2, 2, (n, k) => countSelections(n, k, true)],
  npr: [2, 2, (n, k) => countSelections(n, k, false)],
  mod: [2, 2, (x, y) => ((x % y) + y) % y],
}));
const TRIG_NAMES = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan'];
const isAlpha = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');

export function tokenize(str) {
  const tokens = [];
  const numberPattern = /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/iy;
  let i = 0;
  while (i < str.length) {
    const c = str[i];
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') { i++; continue; }

    numberPattern.lastIndex = i;
    const number = numberPattern.exec(str);
    if (number) {
      tokens.push({ t: 'num', v: Number(number[0]) });
      i = numberPattern.lastIndex;
      if (str[i] === 'E' && !/[eE]/.test(number[0])) throw new Error('Incomplete scientific notation');
      continue;
    }

    if (isAlpha(c)) {
      let name = '';
      while (i < str.length && isAlpha(str[i])) name += str[i++];
      const lower = name.toLowerCase();
      if (lower === 'e') tokens.push({ t: 'const', v: Math.E });
      else if (lower === 'pi') tokens.push({ t: 'const', v: Math.PI });
      else if (lower === 'ans') tokens.push({ t: 'ans', v: lower });
      else if (FUNCTIONS.has(lower) || TRIG_NAMES.includes(lower)) tokens.push({ t: 'func', v: lower });
      else throw new Error('Unknown name: ' + name);
      continue;
    }

    if (c === 'π') { tokens.push({ t: 'const', v: Math.PI }); i++; continue; }
    if ('+-*/^(),!%√'.includes(c)) { tokens.push({ t: 'op', v: c }); i++; continue; }

    throw new Error('Unexpected character: ' + c);
  }
  return tokens;
}

/**
 * Evaluate a calculator expression string to a Number.
 * @param {string} input  e.g. "sin(30)+2^3"
 * @param {boolean} isRad  true → trig in radians, false → degrees
 * @param {number} [answer]  previous result for Ans
 * @throws on any malformed input (caught by the caller and shown as an error)
 */
export function evaluateExpression(input, isRad, answer) {
  if (input.length > 512) throw new Error('Expression too long');
  const tokens = tokenize(input);
  if (tokens.length === 0) throw new Error('Empty expression');

  const toRad = isRad ? 1 : Math.PI / 180; // scale a trig argument
  const toDeg = isRad ? 1 : 180 / Math.PI; // scale an inverse-trig result
  const quarterTurn = isRad ? Math.PI / 2 : 90;
  const trigonometry = new Map([
    ['sin', [1, 1, (x) => trig([0, 1, 0, -1], x / quarterTurn, () => Math.sin(toRad * x))]],
    ['cos', [1, 1, (x) => trig([1, 0, -1, 0], x / quarterTurn, () => Math.cos(toRad * x))]],
    ['tan', [1, 1, (x) => trig([0, NaN, 0, NaN], x / quarterTurn, () => Math.tan(toRad * x))]],
    ['asin', [1, 1, (x) => toDeg * Math.asin(x)]],
    ['acos', [1, 1, (x) => toDeg * Math.acos(x)]],
    ['atan', [1, 1, (x) => toDeg * Math.atan(x)]],
  ]);

  let pos = 0;
  const peek = () => tokens[pos];
  const isOp = (v) => { const tk = peek(); return tk && tk.t === 'op' && tk.v === v; };
  const eat = (v) => { if (!isOp(v)) throw new Error('Expected ' + v); pos++; };

  const startsFactor = () => ['const', 'ans', 'func'].includes(peek()?.t) || isOp('(') || isOp('√');

  function parseExpr() {
    let val = parseTerm();
    while (isOp('+') || isOp('-')) {
      const op = peek().v; pos++;
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }
  function parseTerm() {
    let val = parseUnary();
    while (isOp('*') || isOp('/') || startsFactor()) {
      const op = startsFactor() ? '*' : tokens[pos++].v;
      const rhs = parseUnary();
      val = op === '*' ? val * rhs : val / rhs;
    }
    return val;
  }
  function parseUnary() {
    if (isOp('+') || isOp('-')) {
      const op = peek().v; pos++;
      const val = parseUnary();
      return op === '-' ? -val : val;
    }
    return parsePower();
  }
  function parsePower() {
    let base = parsePrimary();
    if (isOp('!')) {
      pos++;
      base = base <= 170 ? countSelections(base, base, false) : NaN;
    } else if (isOp('%')) {
      pos++;
      base /= 100;
    }
    if (isOp('^')) {
      pos++;
      const exp = parseUnary(); // right-associative, allows a unary exponent
      return Math.pow(base, exp);
    }
    return base;
  }
  function parsePrimary() {
    const tk = peek();
    if (!tk) throw new Error('Unexpected end of expression');
    if (tk.t === 'num' || tk.t === 'const') { pos++; return tk.v; }
    if (tk.t === 'ans') {
      if (!Number.isFinite(answer)) throw new Error('No previous answer');
      pos++;
      return answer;
    }
    if (isOp('√')) { pos++; return Math.sqrt(parsePrimary()); }
    if (isOp('(')) { pos++; const val = parseExpr(); eat(')'); return val; }
    if (tk.t === 'func') {
      pos++;
      eat('(');
      const args = [parseExpr()];
      if (isOp(',')) { pos++; args.push(parseExpr()); }
      eat(')');
      const [min, max, evaluate] = FUNCTIONS.get(tk.v) ?? trigonometry.get(tk.v);
      if (args.length < min || args.length > max) throw new Error('Wrong number of arguments');
      return evaluate(...args);
    }
    throw new Error('Unexpected token: ' + tk.v);
  }

  const result = parseExpr();
  if (pos !== tokens.length) throw new Error('Unexpected trailing input');
  return result;
}
