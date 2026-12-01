import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { splitMathList } from './mathList';

// HTML-escape plain text to prevent XSS when inserted via innerHTML.
// KaTeX's renderToString already produces safe output, so only non-math
// parts need escaping.
const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const PLACEHOLDER = '¤'; // stands for an escaped dollar sign (\$) while splitting
// A formula up to this long never breaks across lines, so "+" or "=" is never left at
// the end of a line; a longer one may (a phone could not hold it).
const NOWRAP_MAX = 40;
// Punctuation that stays on the line of the formula before it ("… of line ℓ?").
const TRAILING = /^[?.,;:!)\]]+/;

// trust:false (KaTeX's default, set explicitly) ensures \href and \html* commands
// cannot inject markup: no XSS via crafted LaTeX.
const render = (latex, displayMode = false) =>
  katex.renderToString(latex, { throwOnError: false, trust: false, displayMode });

// Prose: restore \$ to $, fix a percent written as the LaTeX escape \% (it only means
// "percent" inside math), escape, and set pipe-separated cells apart like a table row.
const prose = (part) =>
  escapeHtml(part.replace(/¤/g, '$').replace(/\\%/g, '%'))
    .replace(/ \| /g, ' <span class="mx-1 text-slate-500">|</span> ')
    .replace(/\\n/g, '<br/>'); // a line break some data writes as the two characters \n

// One inline formula (a long list is split at its commas, so a phone can break it).
// `after` is the punctuation glued to its end.
function inlineMath(latex, after) {
  const items = splitMathList(latex);
  return items.map((item, k) => {
    const tail = k < items.length - 1 ? ', ' : escapeHtml(after);
    const cls = item.length <= NOWRAP_MAX ? 'math-inline' : 'math-inline-long';
    return `<span class="${cls}">${render(item)}${tail}</span>`;
  }).join('');
}

// One line of prose with inline math. A tall \dfrac inside a sentence pushes its lines
// apart, so inline fractions are set at text size, as in a printed book. A formula
// standing alone (an answer choice) gets full-size fractions, easy to read.
function inlineLine(line) {
  const alone = /^\s*\$[^$]+\$\s*$/.test(line);
  let parts = line.split('$');
  // Defensive: an unbalanced $ (e.g. "$x$ | $0 | $1") would leave the tail in math
  // mode and swallow prose; read the whole line as text instead.
  if (parts.length % 2 === 0) parts = [line.replace(/\$/g, '')];
  let html = '';
  for (let i = 0; i < parts.length; i += 1) {
    if (i % 2 === 0) { html += prose(parts[i]); continue; }
    const next = parts[i + 1] ?? '';
    const after = next.match(TRAILING)?.[0] ?? '';
    try {
      const latex = parts[i].replace(/¤/g, '\\$');
      html += inlineMath(alone ? latex.replace(/\\tfrac/g, '\\dfrac') : latex.replace(/\\dfrac/g, '\\frac'), after);
      parts[i + 1] = next.slice(after.length);
    } catch {
      html += escapeHtml(parts[i].replace(/¤/g, '$'));
    }
  }
  return html;
}

// The text as HTML. A formula alone on its own line (a function, an equation, a
// system, a table) is displayed: centered, with a line of space around it. The rest
// reads as prose with inline math. A text of one line is always inline, so an answer
// choice like "$r = \sqrt{V}$" stays in its row.
function toHtml(text) {
  const safeText = String(text || '');
  if (!safeText) return '';
  try {
    const lines = safeText.replace(/\\\$/g, PLACEHOLDER).split('\n');
    const multi = lines.length > 1;
    let html = '';
    let afterProse = false;
    lines.forEach((line, i) => {
      const display = multi ? line.match(/^\s*\$([^$]+)\$\s*$/) : null;
      if (display) {
        // The space around it is a line, except at the top or bottom of the text.
        const edge = [i === 0 && 'math-display-first', i === lines.length - 1 && 'math-display-last'].filter(Boolean).join(' ');
        html += `<span class="math-display ${edge}">${render(display[1].replace(/¤/g, '\\$'), true)}</span>`;
        afterProse = false;
      } else {
        if (afterProse) html += '<br/>';
        html += inlineLine(line);
        afterProse = true;
      }
    });
    return html;
  } catch {
    return escapeHtml(safeText);
  }
}

// KaTeX is bundled with the app (no CDN), so math renders with the first paint: the
// text is there from the start and the page does not jump (CLS).
const MathText = ({ text, className }) => {
  const html = useMemo(() => toHtml(text), [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

export default MathText;
