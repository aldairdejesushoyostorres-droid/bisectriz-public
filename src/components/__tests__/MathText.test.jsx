import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render } from '@testing-library/react';
import katex from 'katex';
import MathText from '../MathText.jsx';
import { splitMathList } from '../mathList.js';

// KaTeX is bundled (no CDN), so these tests run against the real library and
// spy on renderToString to assert what MathText hands it.
describe('MathText', () => {
  let renderSpy;

  beforeEach(() => {
    renderSpy = vi.spyOn(katex, 'renderToString');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders without crashing', () => {
    const { container } = render(<MathText text="hello" />);
    expect(container.firstChild).not.toBeNull();
  });

  it('renders a <span> as the root element', () => {
    const { container } = render(<MathText text="hello" />);
    expect(container.firstChild.tagName).toBe('SPAN');
  });

  it('renders plain text content', () => {
    const { container } = render(<MathText text="plain text" />);
    // After the effect runs the span should contain the escaped text
    expect(container.firstChild.innerHTML).toContain('plain text');
  });

  it('applies the className prop to the root span', () => {
    const { container } = render(<MathText text="hello" className="math-display" />);
    expect(container.firstChild).toHaveClass('math-display');
  });

  it('handles null text gracefully without throwing', () => {
    expect(() => render(<MathText text={null} />)).not.toThrow();
  });

  it('handles undefined text gracefully without throwing', () => {
    expect(() => render(<MathText text={undefined} />)).not.toThrow();
  });

  it('handles empty string without throwing', () => {
    expect(() => render(<MathText text="" />)).not.toThrow();
  });

  it('calls katex.renderToString for inline math delimited by $', () => {
    render(<MathText text="Solve $x^2 = 4$" />);
    expect(renderSpy).toHaveBeenCalledWith('x^2 = 4', expect.any(Object));
  });

  it('escapes HTML special characters in plain-text segments', () => {
    const { container } = render(<MathText text="<b>bold</b> & 'quotes'" />);
    // The raw HTML tags must NOT appear as real elements — they must be escaped
    expect(container.firstChild.innerHTML).toContain('&lt;b&gt;');
    expect(container.firstChild.innerHTML).toContain('&amp;');
  });

  it('does not create live elements from an injection attempt in text', () => {
    const { container } = render(
      <MathText text={'<img src=x onerror=alert(1)> <script>alert(2)</script>'} />
    );
    // No real <img> or <script> nodes may be produced from untrusted text.
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('script')).toBeNull();
    expect(container.firstChild.innerHTML).toContain('&lt;img');
    expect(container.firstChild.innerHTML).toContain('&lt;script&gt;');
  });

  it('escapes injection attempts even inside a mixed text/math string', () => {
    const { container } = render(<MathText text={'<img src=x> $x^2$ <b>y</b>'} />);
    expect(container.querySelector('img')).toBeNull();
    expect(container.firstChild.innerHTML).toContain('&lt;img');
  });

  it('renders a percent written as \\% in prose as a plain % (no literal backslash)', () => {
    const { container } = render(<MathText text={'Patricia spent 15\\% of what Flora spent'} />);
    expect(container.firstChild.innerHTML).toContain('15% of');
    expect(container.firstChild.innerHTML).not.toContain('15\\%');
  });

  it('keeps \\% inside math mode so KaTeX renders the percent', () => {
    render(<MathText text={'A ratio of $15\\%$ here'} />);
    // The math segment must still carry \% (KaTeX turns it into %); prose stays clean.
    expect(renderSpy).toHaveBeenCalledWith('15\\%', expect.any(Object));
  });

  it('renders math with trust disabled (no \\href/\\html injection)', () => {
    render(<MathText text="Solve $x^2 = 4$" />);
    expect(renderSpy).toHaveBeenCalledWith(
      'x^2 = 4',
      expect.objectContaining({ trust: false })
    );
  });

  it('renders real KaTeX markup for math segments', () => {
    const { container } = render(<MathText text="Solve $x^2 = 4$" />);
    expect(container.querySelector('.katex')).not.toBeNull();
  });

  it('does not turn \\href in LaTeX into a live link (trust disabled)', () => {
    const { container } = render(<MathText text={'$\\href{https://evil.example}{click}$'} />);
    expect(container.querySelector('a')).toBeNull();
  });

  it('displays a formula on its own line, centered and set apart from the prose', () => {
    const { container } = render(<MathText text={'$g(m) = -0.04m + 15.6$\nThe given function $g$ models fuel.'} />);
    const display = container.querySelector('.math-display');
    expect(display).not.toBeNull();
    expect(display.classList).toContain('math-display-first');
    expect(display.querySelector('.katex-display')).not.toBeNull();
    expect(container.querySelectorAll('.math-inline')).toHaveLength(1);
    expect(container.querySelector('br')).toBeNull();
  });

  it('keeps a one-line formula inline (an answer choice is never displayed)', () => {
    const { container } = render(<MathText text={'$r = \\sqrt{\\dfrac{V}{\\pi h}}$'} />);
    expect(container.querySelector('.math-display')).toBeNull();
    expect(renderSpy).toHaveBeenCalledWith('r = \\sqrt{\\dfrac{V}{\\pi h}}', expect.any(Object));
  });

  it('sets fractions inside a sentence at text size', () => {
    render(<MathText text={'A slope of $\\dfrac{1}{6}$ here'} />);
    expect(renderSpy).toHaveBeenCalledWith('\\frac{1}{6}', expect.any(Object));
  });

  it('glues the punctuation after a formula to it, so a "?" never starts a line', () => {
    const { container } = render(<MathText text={'What is the $y$-intercept of line $\\ell$?'} />);
    const last = [...container.querySelectorAll('.math-inline')].pop();
    expect(last.textContent.endsWith('?')).toBe(true);
  });

  it('does not read \\neq as a line break', () => {
    render(<MathText text={'For $x \\neq 1$, which?\nNext'} />);
    expect(renderSpy).toHaveBeenCalledWith('x \\neq 1', expect.any(Object));
  });
});

describe('splitMathList', () => {
  it('splits a long list at its top-level commas only', () => {
    expect(splitMathList('1, 2, 3, 4, 3, 2, 1, \\dots')).toEqual(['1', '2', '3', '4', '3', '2', '1', '\\dots']);
    expect(splitMathList('f(1, 2) + g(3, 4) + h(5, 6)')).toEqual(['f(1, 2) + g(3, 4) + h(5, 6)']);
    expect(splitMathList('1, 2')).toEqual(['1, 2']);
  });
});
