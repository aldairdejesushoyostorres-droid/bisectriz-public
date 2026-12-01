// Text alternatives for the SAT figures (PLAN F6-1, WCAG 1.1.1), generated from the
// same specs that draw them (figure-specs.json), so a figure and its description
// never disagree. They say what a sighted student can read off the figure: points on
// a graph, values on a chart, labels on a diagram; never an equation it does not show.
//
//   node scripts/sat-bank/figure-alts.mjs        # writes src/data/sat/figureAlts.js
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..', '..', 'src', 'data', 'sat', 'figureAlts.js');

const NAMES = { 3: 'Triangle', 4: 'Quadrilateral', 5: 'Pentagon', 6: 'Hexagon' };
const NOTE = 'Not drawn to scale.';

// LaTeX labels in plain words: "$58^\circ$" -> "58 degrees", "$x$" -> "x".
export const plain = (s) => String(s ?? '')
  .replace(/\\\$/g, '¤')
  .replace(/\$/g, '')
  .replace(/¤/g, '$')
  .replace(/\^\\circ/g, ' degrees')
  .replace(/\\%/g, '%')
  .replace(/\\/g, '')
  .replace(/\s+/g, ' ')
  .trim();

const round = (n) => Number(n.toFixed(2));
const at = (x, y) => `(${round(x)}, ${round(y)})`;
const compile = (expr) => new Function('x', `return ${expr.replace(/\^/g, '**').replace(/abs/g, 'Math.abs')};`);
const axisLabel = (opts, axis) => plain(String(opts ?? '').match(new RegExp(`${axis}label=\\{([^}]*)\\}`))?.[1] ?? '');

// Points a student can read: whole-number x with a whole y first, then (for curves
// that avoid the grid) rounded values, marked as approximate by the caller.
function readablePoints(fn, from, to, [ymin, ymax], step) {
  const inWindow = (y) => Number.isFinite(y) && y >= ymin && y <= ymax;
  const xs = [];
  for (let x = Math.ceil(from); x <= to; x += 1) xs.push(x);
  const exact = xs.filter((x) => inWindow(fn(x)) && Math.abs(fn(x) - Math.round(fn(x))) < 1e-9);
  if (exact.length >= 2 || (exact.length === 1 && xs.length <= 2)) return { points: thin(exact, 5).map((x) => at(x, fn(x))), near: false };
  const coarse = xs.filter((x) => inWindow(fn(x)) && x % step === 0);
  return { points: thin(coarse.length >= 2 ? coarse : xs.filter((x) => inWindow(fn(x))), 5).map((x) => at(x, fn(x))), near: true };
}

function thin(list, most) {
  if (list.length <= most) return list;
  return Array.from({ length: most }, (_, i) => list[Math.round((i * (list.length - 1)) / (most - 1))]);
}

function graph(s) {
  const axes = [axisLabel(s.opts, 'x'), axisLabel(s.opts, 'y')];
  const named = axes[0] || axes[1] ? `, with ${axes[0] || 'x'} on the horizontal axis and ${axes[1] || 'y'} on the vertical axis` : '';
  const shown = `x from ${s.xr[0]} to ${s.xr[1]}, y from ${s.yr[0]} to ${s.yr[1]}`;
  const parts = (s.lines ?? []).map(([expr, a, b]) => {
    const { points, near } = readablePoints(compile(expr), a, b, s.yr, s.step ?? 1);
    const shape = /[\^/(]|abs/.test(expr.replace(/-?\d*\.?\d*\*?x\/\d+/g, '').replace(/\/\d+/g, '')) ? 'A curve' : 'A line';
    return `${shape} through ${near ? 'approximately ' : ''}${points.join(', ')}.`;
  });
  for (const m of String(s.extra ?? '').matchAll(/\(axis cs:([-\d.]+),([-\d.]+)\)\s*circle\s*\[radius=([\d.]+)\]/g)) {
    parts.push(`A circle centered at (${m[1]}, ${m[2]}) with radius ${m[3]}.`);
  }
  return `Graph in the xy-plane${named}, showing ${shown}. ${parts.join(' ')}`.trim();
}

const pairs = (xs, ys) => xs.map((x, i) => `${x}: ${ys[i]}`).join('; ');
const line = (s) => `Line graph. ${plain(s.xlabel)} on the horizontal axis, ${plain(s.ylabel)} on the vertical axis. Values: ${pairs(s.xs, s.ys)}.`;
const bar = (s) => `Bar graph. ${plain(s.xlabel)} on the horizontal axis, ${plain(s.ylabel)} on the vertical axis. Values: ${pairs(s.cats, s.vals)}.`;
const dot = (s) => `Dot plot${s.title ? ` of ${plain(s.title)}` : ''}, ${plain(s.xlabel)} on the horizontal axis. Number of dots at each value: ${Object.entries(s.counts).map(([k, v]) => `${k}: ${v}`).join('; ')}.`;
const hist = (s) => {
  const width = s.edges[1] - s.edges[0];
  return `Histogram${s.title ? ` of ${plain(s.title)}` : ''}, ${plain(s.xlabel)} on the horizontal axis. Frequencies: ${s.freqs.map((f, i) => `${s.edges[i]} to ${s.edges[i] + width}: ${f}`).join('; ')}.`;
};

function scatter(s) {
  const fit = s.fline ? (() => {
    const f = compile(s.fline[0]);
    return ` A line of best fit runs from ${at(s.fline[1], f(s.fline[1]))} to ${at(s.fline[2], f(s.fline[2]))}.`;
  })() : '';
  const points = s.points.length ? ` Points: ${s.points.map(([x, y]) => at(x, y)).join(', ')}.` : '';
  return `Scatterplot. ${plain(s.xlabel)} on the horizontal axis, ${plain(s.ylabel)} on the vertical axis.${points}${fit}`;
}

function parallel(s) {
  const [a, b, c] = s.names ?? ['', '', ''];
  const angles = (s.labels ?? []).map(([where, , text]) => `${plain(text)} at the ${where === 'top' ? 'first' : 'second'} line`).join(' and ');
  return `Parallel lines ${a} and ${b} crossed by transversal ${c}.${angles ? ` Marked angles: ${angles}.` : ''}${s.note ? ` ${NOTE}` : ''}`;
}

const xangles = (s) => `Two lines crossing at a point. Angles ${plain(s.top)} and ${plain(s.bottom)} are opposite each other, above and below the crossing point.${s.note ? ` ${NOTE}` : ''}`;
const sector = (s) => `Circle with center ${s.O} and points ${s.A} and ${s.B} on it. Central angle ${s.A}${s.O}${s.B} is labeled ${plain(s.angleLabel)} and a radius is labeled ${plain(s.radiusLabel)}.${s.note ? ` ${NOTE}` : ''}`;

function poly(s) {
  const names = Object.keys(s.pts);
  const shown = (s.labels ?? []).length;
  // Without labels on the vertices, their names mean nothing to the reader.
  const sides = (s.sides ?? []).map(([p, q, text]) => (shown ? `side ${p}${q} is ${plain(text)}` : `a side is labeled ${plain(text)}`));
  const angles = (s.angles ?? []).map((a) => plain(Array.isArray(a) ? a.at(-1) : a));
  return [
    `${NAMES[names.length] ?? 'Polygon'}${shown ? ` ${names.join('')}` : ''}.`,
    s.right ? (shown ? `Right angle at ${s.right[0]}.` : 'It has a right angle.') : '',
    sides.length ? `${sides[0][0].toUpperCase()}${sides.join(', ').slice(1)}.` : '',
    angles.length ? `Marked: ${angles.join(', ')}.` : '',
    s.note ? NOTE : '',
  ].filter(Boolean).join(' ');
}

const ORDINAL = ['First', 'Second', 'Third', 'Fourth'];
function row(s) {
  if (s.figs.length === 1) return describe(s.figs[0]);
  const each = s.figs.map((f, i) => `${ORDINAL[i]}: ${describe(f)}`);
  return `${s.figs.length} figures side by side. ${each.join(' ')}`;
}

// Shapes the spec cannot name by itself.
const BY_HAND = {
  'ch20-n02': 'L-shaped figure with all right angles. The bottom side is 8, the right side is 3, the top side is 3 and the left side is 7.',
};

const KINDS = { graph, line, bar, dot, hist, scatter, parallel, xangles, sector, poly, row };

/** The text alternative of one figure spec. */
export function describe(spec) {
  const fn = KINDS[spec.kind];
  if (!fn) throw new Error(`no description for figure kind "${spec.kind}"`);
  return fn(spec).replace(/\s+/g, ' ').trim();
}

export function allAlts() {
  const specs = JSON.parse(readFileSync(join(HERE, 'figure-specs.json'), 'utf8'));
  return Object.fromEntries(Object.entries(specs).map(([id, spec]) => [id, BY_HAND[id] ?? describe(spec)]));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const alts = allAlts();
  const body = Object.entries(alts).map(([id, alt]) => `  ${JSON.stringify(id)}: ${JSON.stringify(alt)},`).join('\n');
  writeFileSync(OUT, `// Generated by scripts/sat-bank/figure-alts.mjs from figure-specs.json. Do not edit.\nexport const FIGURE_ALTS = {\n${body}\n};\n`);
  console.log(`${Object.keys(alts).length} descriptions written.`);
}
