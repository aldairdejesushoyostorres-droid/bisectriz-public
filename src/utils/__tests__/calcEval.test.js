import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../calcEval';

const evalRad = (s) => evaluateExpression(s, true);
const evalDeg = (s) => evaluateExpression(s, false);

describe('calcEval — arithmetic', () => {
  it('adds, subtracts, multiplies, divides with precedence', () => {
    expect(evalRad('2+3')).toBe(5);
    expect(evalRad('2+3*4')).toBe(14);
    expect(evalRad('(2+3)*4')).toBe(20);
    expect(evalRad('10/4')).toBe(2.5);
    expect(evalRad('7-2-1')).toBe(4);        // left-associative
    expect(evalRad('100/5/2')).toBe(10);      // left-associative
  });

  it('handles decimals and leading-dot numbers', () => {
    expect(evalRad('3.5*2')).toBe(7);
    expect(evalRad('.5+.5')).toBe(1);
  });

  it('handles unary minus/plus', () => {
    expect(evalRad('-5')).toBe(-5);
    expect(evalRad('3*-2')).toBe(-6);
    expect(evalRad('-(2+3)')).toBe(-5);
    expect(evalRad('+7')).toBe(7);
  });
});

describe('calcEval — powers', () => {
  it('exponentiates, right-associative, with unary exponents', () => {
    expect(evalRad('2^3')).toBe(8);
    expect(evalRad('2^10')).toBe(1024);
    expect(evalRad('2^-2')).toBe(0.25);
    expect(evalRad('2^3^2')).toBe(512);       // right-assoc: 2^(3^2)
    expect(evalRad('-2^2')).toBe(-4);          // unary binds looser than ^
    expect(evalRad('3^2')).toBe(9);            // the x² button emits ^2
  });
});

describe('calcEval — constants and roots', () => {
  it('π and e', () => {
    expect(evalRad('π')).toBeCloseTo(Math.PI, 10);
    expect(evalRad('pi')).toBeCloseTo(Math.PI, 10);
    expect(evalRad('e')).toBeCloseTo(Math.E, 10);
  });
  it('square root, including of a sub-expression', () => {
    expect(evalRad('√9')).toBe(3);
    expect(evalRad('√2.25')).toBe(1.5);
    expect(evalRad('2√9+7')).toBe(13);
    expect(evalRad('√(9)')).toBe(3);
    expect(evalRad('√(9+7)')).toBe(4);
    expect(evalRad('√(2+2)')).toBe(2);
    expect(evalRad('sqrt(16)')).toBe(4);
  });
  it('requires balanced groups and parentheses on named functions', () => {
    for (const bad of ['√', '√(9', 'sqrt9', 'sin30', 'sin(30']) {
      expect(() => evalRad(bad)).toThrow();
    }
  });
});

describe('calcEval — logs and exponentials', () => {
  it('ln is natural, log is base-10', () => {
    expect(evalRad('ln(e)')).toBeCloseTo(1, 10);
    expect(evalRad('log(100)')).toBeCloseTo(2, 10);
    expect(evalRad('log(1000)')).toBeCloseTo(3, 10);
  });
  it('e^ and 10^ buttons', () => {
    expect(evalRad('e^(2)')).toBeCloseTo(Math.E * Math.E, 10); // fixes old broken eˣ
    expect(evalRad('10^(3)')).toBe(1000);
  });
});

describe('calcEval — trigonometry (radian vs degree mode)', () => {
  it('radian mode', () => {
    expect(evalRad('sin(0)')).toBeCloseTo(0, 10);
    expect(evalRad('cos(0)')).toBeCloseTo(1, 10);
    expect(evalRad('sin(π/2)')).toBeCloseTo(1, 10);
  });
  it('degree mode scales the argument', () => {
    expect(evalDeg('sin(30)')).toBeCloseTo(0.5, 10);
    expect(evalDeg('cos(60)')).toBeCloseTo(0.5, 10);
    expect(evalDeg('tan(45)')).toBeCloseTo(1, 10);
  });
  it('inverse trig returns degrees in degree mode', () => {
    expect(evalDeg('asin(0.5)')).toBeCloseTo(30, 10);
    expect(evalDeg('acos(0.5)')).toBeCloseTo(60, 10);
    expect(evalDeg('atan(1)')).toBeCloseTo(45, 10);
    expect(evalRad('atan(1)')).toBeCloseTo(Math.PI / 4, 10);
  });
  it('combines functions with arithmetic', () => {
    expect(evalDeg('2*sin(30)+1')).toBeCloseTo(2, 10);
  });
});

describe('calcEval — rejects malformed input (throws, never executes)', () => {
  for (const bad of ['', '2+', '2+*3', '(2+3', '2)3', '2 3', 'abc', '2**3']) {
    it(`throws on ${JSON.stringify(bad)}`, () => {
      expect(() => evalRad(bad)).toThrow();
    });
  }

  // Security: anything resembling code must be rejected, not run.
  for (const attack of [
    'alert(1)',
    'constructor',
    'process.exit(1)',
    'window',
    'this',
    '1;2',
    'globalThis',
    '(()=>1)()',
    'require("fs")',
  ]) {
    it(`refuses to execute ${JSON.stringify(attack)}`, () => {
      expect(() => evalRad(attack)).toThrow();
    });
  }
});

describe('calcEval — scientific keypad', () => {
  it('supports scientific notation, percentages, factorials, and implicit multiplication', () => {
    expect(evalRad('3E-16')).toBe(3e-16);
    expect(evalRad('200*15%')).toBe(30);
    expect(evalRad('2(3+4)+4!')).toBe(38);
    expect(() => evalRad('3E+')).toThrow();
  });

  it('evaluates multi-argument functions and keeps undefined results out of the display', () => {
    expect(evalRad('log(8,2)')).toBe(3);
    expect(evalRad('root(-27,3)')).toBe(-3);
    expect(evalRad('nCr(5,2)+nPr(5,2)')).toBe(30);
    expect(evalDeg('tan(90)')).toBeNaN();
    expect(evalRad('sin(pi)')).toBe(0);
    expect(evalRad('log(1,0)')).toBeNaN();
    expect(() => evalRad('root(8)')).toThrow();
    expect(() => evalRad('sqrt(4,2)')).toThrow();
  });

  it('uses the previous result only when available', () => {
    expect(evaluateExpression('3Ans', false, 1 / 3)).toBe(1);
    expect(() => evalRad('Ans')).toThrow();
  });
});
