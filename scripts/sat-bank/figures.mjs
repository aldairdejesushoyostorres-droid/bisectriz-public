// SVG figures for the SAT bank, drawn from small JSON specs so every figure
// shares one style and can be regenerated after a question changes.
//
// Kinds: graph (function plot on a coordinate grid), scatter, bar, line,
// dot (dot plot), hist, parallel (two parallel lines + transversal),
// poly (polygon with labels / right-angle mark), xangles (two crossing
// lines), sector (circle with a central angle), row (figures side by side).
//
// Each figure sits on its own white card so it reads in light and dark mode.

const C = {
  bg: '#ffffff',
  border: '#e2e8f0',
  grid: '#e5e9f0',
  axis: '#334155',
  ink: '#0f172a',
  text: '#1e293b',
  muted: '#64748b',
  accent: '#005a8d',
  fill: '#cfe3f0',
};
const FONT = "Helvetica, Arial, 'Segoe UI', sans-serif";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const r2 = (n) => Math.round(n * 100) / 100;

/** LaTeX label -> plain Unicode text runs ([text, italic]). */
export function labelRuns(tex) {
  const raw = String(tex).replace(/\\\$/g, '\u0001'); // a literal dollar sign, not math
  const isMath = /\$/.test(raw);
  let s = raw
    .replace(/\$/g, '')
    .replace(/\u0001/g, '$')
    .replace(/\^\\circ|\^\{\\circ\}/g, '°')
    .replace(/\\angle\s*/g, '∠')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√$1')
    .replace(/\\pi/g, 'π')
    .replace(/\\cdot/g, '·')
    .replace(/\\overline\{([^{}]*)\}/g, '$1')
    .replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/\\\$/g, '$')
    .replace(/\\%/g, '%')
    .replace(/\\,/g, ' ')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\{,\}/g, ',')
    .replace(/[{}]/g, '');
  if (/\\[a-zA-Z]/.test(s)) throw new Error(`Unsupported LaTeX in figure label: ${tex}`);
  s = s.replace(/-/g, '−');
  if (!isMath) return [[s, false]];
  // Variables italic, numbers and symbols upright (textbook convention).
  return s.split(/([A-Za-z]+)/).filter(Boolean).map((part) => [part, /^[A-Za-z]+$/.test(part)]);
}

function text(x, y, label, { anchor = 'middle', size = 13, weight = 400, color = C.text, rotate = 0, baseline = 'middle', italicAll = false, halo = false } = {}) {
  const runs = labelRuns(label);
  const spans = runs.map(([t, it]) => `<tspan${it || italicAll ? ' font-style="italic"' : ''}>${esc(t)}</tspan>`).join('');
  const rot = rotate ? ` transform="rotate(${rotate} ${r2(x)} ${r2(y)})"` : '';
  // halo: white outline so a number stays readable where a curve crosses it
  const h = halo ? ` stroke="${C.bg}" stroke-width="3" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${anchor}" dominant-baseline="${baseline}" font-size="${size}" font-weight="${weight}" fill="${color}"${h}${rot}>${spans}</text>`;
}

function frame(w, h, body, note) {
  const H = note ? h + 22 : h;
  const n = note ? `<text x="${w / 2}" y="${h + 8}" text-anchor="middle" font-size="11" font-style="italic" fill="${C.muted}">Note: Figure not drawn to scale.</text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" font-family="${FONT}">`
    + `<rect x="0.5" y="0.5" width="${w - 1}" height="${H - 1}" rx="10" fill="${C.bg}" stroke="${C.border}"/>`
    + body + n + '</svg>';
}

/** pgfplots expression -> JS function of x. */
export function compileExpr(expr) {
  const js = String(expr)
    .replace(/\s+/g, '')
    .replace(/\^/g, '**')
    .replace(/\b(sqrt|abs|exp)\(/g, 'Math.$1(')
    .replace(/\bln\(/g, 'Math.log(');
  if (!/^[0-9x+\-*/().,]*$/.test(js.replace(/Math\.(sqrt|abs|exp|log)/g, ''))) {
    throw new Error(`Unsupported expression: ${expr}`);
  }
  return new Function('x', `return ${js};`);
}

const ticks = (lo, hi, step) => {
  const out = [];
  for (let v = lo; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
};
const fmt = (v, suffix = '') => `${String(v).replace('-', '−')}${suffix}`;

function plotArea(spec, { w, h, left, right, top, bottom }) {
  const [xmin, xmax] = spec.xr;
  const [ymin, ymax] = spec.yr;
  const pw = w - left - right;
  const ph = h - top - bottom;
  const X = (v) => left + ((v - xmin) / (xmax - xmin)) * pw;
  const Y = (v) => top + ((ymax - v) / (ymax - ymin)) * ph;
  return { xmin, xmax, ymin, ymax, pw, ph, X, Y };
}

function curvePath(f, a, b, P, id) {
  const lo = Math.max(a, P.xmin);
  const hi = Math.min(b, P.xmax);
  const n = 600;
  const span = P.ymax - P.ymin;
  let d = '';
  let prev = null;
  for (let i = 0; i <= n; i++) {
    const x = lo + ((hi - lo) * i) / n;
    const y = f(x);
    if (!Number.isFinite(y) || Math.abs(y) > 1e6) { prev = null; continue; }
    const jump = prev !== null && Math.abs(y - prev) > span;
    d += `${prev === null || jump ? 'M' : 'L'}${r2(P.X(x))},${r2(P.Y(y))}`;
    prev = y;
  }
  return `<path d="${d}" fill="none" stroke="${C.accent}" stroke-width="2.4" stroke-linejoin="round" clip-path="url(#${id})"/>`;
}

function circleExtras(extra, P) {
  // \draw ... (axis cs:h,k) circle [radius=r];  \fill (axis cs:h,k) circle (..);
  let out = '';
  for (const m of String(extra || '').matchAll(/\\draw[^;]*\(axis cs:([-\d.]+),([-\d.]+)\)\s*circle\s*\[radius=([\d.]+)\]/g)) {
    const [h, k, r] = m.slice(1).map(Number);
    out += `<ellipse cx="${r2(P.X(h))}" cy="${r2(P.Y(k))}" rx="${r2(P.X(h + r) - P.X(h))}" ry="${r2(P.Y(k) - P.Y(k + r))}" fill="none" stroke="${C.accent}" stroke-width="2.4"/>`;
  }
  for (const m of String(extra || '').matchAll(/\\fill\s*\(axis cs:([-\d.]+),([-\d.]+)\)\s*circle/g)) {
    out += `<circle cx="${r2(P.X(Number(m[1])))}" cy="${r2(P.Y(Number(m[2])))}" r="3" fill="${C.ink}"/>`;
  }
  return out;
}

/** Word axis labels carried over from the book's pgfplots options. */
const axisLabels = (opts = '') => ({
  xlabel: (opts.match(/xlabel=\{([^}]*)\}/) || [])[1] || '',
  ylabel: (opts.match(/ylabel=\{([^}]*)\}/) || [])[1] || '',
});

function graph(spec, id) {
  const mini = !!spec.mini;
  const labels = { ...axisLabels(spec.opts), ...(spec.xlabel ? { xlabel: spec.xlabel } : {}), ...(spec.ylabel ? { ylabel: spec.ylabel } : {}) };
  const quadrant = spec.xr[0] >= 0 && spec.yr[0] >= 0 && (labels.xlabel || labels.ylabel);
  const size = mini ? 190 : 300;
  const m = quadrant ? 16 : 26; // room for axis arrows beyond the grid
  // wide: a graph without a scale (no ticks) may be drawn wider than tall.
  const box = { w: Math.round(size * (spec.wide ?? 1)) + (quadrant ? 40 : 20), h: size + (quadrant ? 30 : 20), left: quadrant ? 62 : m, right: m, top: m, bottom: quadrant ? 50 : m };
  // Same step on both axes = same units: keep grid squares square so circles
  // are round and slopes look true.
  if (!quadrant && (spec.ystep || spec.step) === spec.step) {
    const xs = spec.xr[1] - spec.xr[0];
    const ys = spec.yr[1] - spec.yr[0];
    const unit = (size - 2 * m + 20) / Math.max(xs, ys);
    box.w = xs * unit + 2 * m;
    box.h = ys * unit + 2 * m;
  }
  const P = plotArea(spec, box);
  const xt = spec.noTicks ? [] : ticks(spec.xr[0], spec.xr[1], spec.step);
  const yt = spec.noTicks ? [] : ticks(spec.yr[0], spec.yr[1], spec.ystep || spec.step);
  let g = `<defs><clipPath id="${id}"><rect x="${box.left}" y="${box.top}" width="${P.pw}" height="${P.ph}"/></clipPath></defs>`;
  for (const v of xt) g += `<line x1="${r2(P.X(v))}" y1="${box.top}" x2="${r2(P.X(v))}" y2="${box.top + P.ph}" stroke="${C.grid}"/>`;
  for (const v of yt) g += `<line x1="${box.left}" y1="${r2(P.Y(v))}" x2="${box.left + P.pw}" y2="${r2(P.Y(v))}" stroke="${C.grid}"/>`;

  if (quadrant) {
    // First-quadrant context graph: axes on the left/bottom edges with word labels.
    g += `<line x1="${box.left}" y1="${box.top + P.ph}" x2="${box.left + P.pw}" y2="${box.top + P.ph}" stroke="${C.axis}" stroke-width="1.4"/>`;
    g += `<line x1="${box.left}" y1="${box.top}" x2="${box.left}" y2="${box.top + P.ph}" stroke="${C.axis}" stroke-width="1.4"/>`;
    for (const v of xt) g += text(P.X(v), box.top + P.ph + 12, fmt(v), { size: 11, color: C.muted });
    for (const v of yt) g += text(box.left - 6, P.Y(v), fmt(v), { size: 11, anchor: 'end', color: C.muted });
    if (labels.xlabel) g += text(box.left + P.pw / 2, box.h - 14, labels.xlabel, { size: 12 });
    if (labels.ylabel) g += text(16, box.top + P.ph / 2, labels.ylabel, { size: 12, rotate: -90 });
  } else {
    const ax = Math.min(Math.max(0, P.xmin), P.xmax);
    const ay = Math.min(Math.max(0, P.ymin), P.ymax);
    // Arrowheads only where the plane continues (none pointing back past 0).
    const arrow = (x1, y1, x2, y2, back) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${C.axis}" stroke-width="1.4"${back ? ` marker-start="url(#${id}a)"` : ''} marker-end="url(#${id}a)"/>`;
    g += `<defs><marker id="${id}a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="${C.axis}"/></marker></defs>`;
    g += arrow(P.xmin < 0 ? box.left - 14 : box.left, P.Y(ay), box.left + P.pw + 14, P.Y(ay), P.xmin < 0);
    g += arrow(P.X(ax), P.ymin < 0 ? box.top + P.ph + 14 : box.top + P.ph, P.X(ax), box.top - 14, P.ymin < 0);
    // Mini graphs (answer choices) keep sparser, smaller numbers.
    const size = mini ? 9 : 10.5;
    const xEvery = mini || xt.length > 12 ? 2 : 1;
    const yEvery = mini || yt.length > 12 ? 2 : 1;
    xt.forEach((v, i) => { if (v !== 0 && i % xEvery === 0) g += text(P.X(v), P.Y(ay) + 14, fmt(v), { size, color: C.muted, halo: true }); });
    yt.forEach((v, i) => { if (v !== 0 && i % yEvery === 0) g += text(P.X(ax) - 8, P.Y(v), fmt(v), { size, anchor: 'end', color: C.muted, halo: true }); });
    if (!mini && P.xmin < 0 && P.ymin < 0 && P.xmax > 0 && P.ymax > 0) g += text(P.X(0) - 7, P.Y(0) + 13, 'O', { size: 10.5, anchor: 'end', color: C.muted, italicAll: true, halo: true });
    const xLab = [box.left + P.pw + 16, P.Y(ay) - 13];
    const yLab = [P.X(ax) + 10, box.top - 10];
    // Axis letters meet in the top-right corner when the axes do: move y left.
    const clash = Math.abs(xLab[0] - yLab[0]) < 30 && Math.abs(xLab[1] - yLab[1]) < 22;
    g += text(xLab[0], xLab[1], '$x$', { size: 13, anchor: 'end' });
    g += text(clash ? P.X(ax) - 10 : yLab[0], yLab[1], '$y$', { size: 13, anchor: clash ? 'end' : 'start' });
  }
  for (const [expr, a, b] of spec.lines || []) g += curvePath(compileExpr(expr), a, b, P, id);
  g += circleExtras(spec.extra, P);
  return { w: box.w, h: box.h, body: g };
}

function scatter(spec, id) {
  const mini = !!spec.mini;
  const xt = ticks(spec.xr[0], spec.xr[1], spec.xs);
  const yt = ticks(spec.yr[0], spec.yr[1], spec.ys);
  const big = (v) => fmt(Math.abs(v) >= 1000 ? v.toLocaleString('en-US') : v);
  // Left margin fits the widest y number plus the rotated axis title.
  const yNumW = Math.max(...yt.map((v) => big(v).length)) * 6.5;
  const box = { w: mini ? 200 : 330 + yNumW, h: mini ? 190 : 300, left: mini ? 16 : 44 + yNumW, right: 16, top: 16, bottom: mini ? 16 : 48 };
  const P = plotArea(spec, box);
  let g = `<defs><clipPath id="${id}"><rect x="${box.left}" y="${box.top}" width="${P.pw}" height="${P.ph}"/></clipPath></defs>`;
  for (const v of xt) g += `<line x1="${r2(P.X(v))}" y1="${box.top}" x2="${r2(P.X(v))}" y2="${box.top + P.ph}" stroke="${C.grid}"/>`;
  for (const v of yt) g += `<line x1="${box.left}" y1="${r2(P.Y(v))}" x2="${box.left + P.pw}" y2="${r2(P.Y(v))}" stroke="${C.grid}"/>`;
  g += `<path d="M${box.left},${box.top} V${box.top + P.ph} H${box.left + P.pw}" fill="none" stroke="${C.axis}" stroke-width="1.4"/>`;
  if (!mini) {
    for (const v of xt) g += text(P.X(v), box.top + P.ph + 12, big(v), { size: 10.5, color: C.muted });
    for (const v of yt) g += text(box.left - 6, P.Y(v), big(v), { size: 10.5, anchor: 'end', color: C.muted });
    if (spec.xlabel) g += text(box.left + P.pw / 2, box.h - 13, spec.xlabel, { size: 12 });
    if (spec.ylabel) g += text(15, box.top + P.ph / 2, spec.ylabel, { size: 12, rotate: -90 });
  }
  if (spec.fline) g += curvePath(compileExpr(spec.fline[0]), spec.fline[1], spec.fline[2], P, id);
  for (const [x, y] of spec.points || []) g += `<circle cx="${r2(P.X(x))}" cy="${r2(P.Y(y))}" r="${mini ? 2.6 : 3.4}" fill="${C.ink}"/>`;
  return { w: box.w, h: box.h, body: g };
}

function bar(spec) {
  const n = spec.cats.length;
  const box = { w: Math.max(320, 60 + n * 34), h: 260, left: 58, right: 14, top: 16, bottom: 48 };
  const pw = box.w - box.left - box.right;
  const ph = box.h - box.top - box.bottom;
  const Y = (v) => box.top + ph - (v / spec.ymax) * ph;
  let g = '';
  for (const v of ticks(0, spec.ymax, spec.ystep)) {
    g += `<line x1="${box.left}" y1="${r2(Y(v))}" x2="${box.left + pw}" y2="${r2(Y(v))}" stroke="${C.grid}"/>`;
    g += text(box.left - 6, Y(v), fmt(v), { size: 10.5, anchor: 'end', color: C.muted });
  }
  const slot = pw / n;
  spec.cats.forEach((c, i) => {
    const bw = Math.min(26, slot * 0.6);
    const x = box.left + slot * i + (slot - bw) / 2;
    g += `<rect x="${r2(x)}" y="${r2(Y(spec.vals[i]))}" width="${r2(bw)}" height="${r2(Y(0) - Y(spec.vals[i]))}" fill="${C.fill}" stroke="${C.accent}" stroke-width="1.2"/>`;
    g += text(x + bw / 2, box.top + ph + 12, String(c), { size: 10.5, color: C.muted });
  });
  g += `<path d="M${box.left},${box.top} V${box.top + ph} H${box.left + pw}" fill="none" stroke="${C.axis}" stroke-width="1.4"/>`;
  if (spec.xlabel) g += text(box.left + pw / 2, box.h - 13, spec.xlabel, { size: 12 });
  if (spec.ylabel) g += text(15, box.top + ph / 2, spec.ylabel, { size: 12, rotate: -90 });
  return { w: box.w, h: box.h, body: g };
}

function line(spec) {
  const n = spec.xs.length;
  const box = { w: Math.max(340, 70 + n * 30), h: 270, left: 62, right: 18, top: 16, bottom: 58 };
  const pw = box.w - box.left - box.right;
  const ph = box.h - box.top - box.bottom;
  const X = (i) => box.left + (pw * (i + 0.5)) / n;
  const Y = (v) => box.top + ((spec.ymax - v) / (spec.ymax - spec.ymin)) * ph;
  const suffix = spec.yfmt === '\\%' ? '%' : '';
  let g = '';
  for (const v of ticks(spec.ymin, spec.ymax, spec.ystep)) {
    g += `<line x1="${box.left}" y1="${r2(Y(v))}" x2="${box.left + pw}" y2="${r2(Y(v))}" stroke="${C.grid}"/>`;
    g += text(box.left - 6, Y(v), fmt(v, suffix), { size: 10.5, anchor: 'end', color: C.muted });
  }
  spec.xs.forEach((x, i) => {
    g += `<line x1="${r2(X(i))}" y1="${box.top}" x2="${r2(X(i))}" y2="${box.top + ph}" stroke="${C.grid}"/>`;
    g += text(X(i), box.top + ph + 16, String(x), { size: 10.5, color: C.muted, rotate: -40, anchor: 'end' });
  });
  g += `<path d="M${box.left},${box.top} V${box.top + ph} H${box.left + pw}" fill="none" stroke="${C.axis}" stroke-width="1.4"/>`;
  g += `<polyline points="${spec.ys.map((v, i) => `${r2(X(i))},${r2(Y(v))}`).join(' ')}" fill="none" stroke="${C.accent}" stroke-width="2.2"/>`;
  spec.ys.forEach((v, i) => { g += `<circle cx="${r2(X(i))}" cy="${r2(Y(v))}" r="3.4" fill="${C.accent}"/>`; });
  if (spec.xlabel) g += text(box.left + pw / 2, box.h - 10, spec.xlabel, { size: 12 });
  if (spec.ylabel) g += text(15, box.top + ph / 2, spec.ylabel, { size: 12, rotate: -90 });
  return { w: box.w, h: box.h, body: g };
}

function dot(spec) {
  const vals = ticks(spec.lo, spec.hi, 1);
  const maxC = Math.max(...Object.values(spec.counts));
  const step = 34;
  const r = 6.5;
  const w = 60 + vals.length * step;
  const top = spec.title ? 34 : 14;
  const baseY = top + maxC * (2 * r + 3) + 10;
  const h = baseY + 50;
  const X = (v) => 30 + (v - spec.lo + 0.5) * step;
  let g = '';
  if (spec.title) g += text(w / 2, 18, spec.title, { size: 13, weight: 700 });
  g += `<line x1="${X(spec.lo) - step / 2}" y1="${baseY}" x2="${X(spec.hi) + step / 2}" y2="${baseY}" stroke="${C.axis}" stroke-width="1.4"/>`;
  for (const v of vals) {
    g += `<line x1="${X(v)}" y1="${baseY - 5}" x2="${X(v)}" y2="${baseY + 5}" stroke="${C.axis}" stroke-width="1.2"/>`;
    g += text(X(v), baseY + 17, String(v), { size: 11, color: C.muted });
    for (let k = 0; k < (spec.counts[String(v)] || 0); k++) g += `<circle cx="${X(v)}" cy="${r2(baseY - 10 - r - k * (2 * r + 3))}" r="${r}" fill="${C.accent}"/>`;
  }
  g += text(w / 2, h - 12, spec.xlabel || 'Value', { size: 12 });
  return { w, h, body: g };
}

function hist(spec) {
  const wbin = spec.edges[1] - spec.edges[0];
  const edges = [...spec.edges, spec.edges[spec.edges.length - 1] + wbin];
  const box = { w: 300, h: 250, left: 56, right: 16, top: spec.title ? 36 : 16, bottom: 48 };
  const pw = box.w - box.left - box.right;
  const ph = box.h - box.top - box.bottom;
  const X = (v) => box.left + ((v - edges[0]) / (edges[edges.length - 1] - edges[0])) * pw;
  const Y = (v) => box.top + ph - (v / spec.ymax) * ph;
  let g = '';
  if (spec.title) g += text(box.w / 2, 18, spec.title, { size: 13, weight: 700 });
  for (const v of ticks(0, spec.ymax, spec.ystep)) {
    g += `<line x1="${box.left}" y1="${r2(Y(v))}" x2="${box.left + pw}" y2="${r2(Y(v))}" stroke="${C.grid}"/>`;
    g += text(box.left - 6, Y(v), fmt(v), { size: 10.5, anchor: 'end', color: C.muted });
  }
  spec.freqs.forEach((f, i) => {
    g += `<rect x="${r2(X(edges[i]))}" y="${r2(Y(f))}" width="${r2(X(edges[i + 1]) - X(edges[i]))}" height="${r2(Y(0) - Y(f))}" fill="${C.fill}" stroke="${C.accent}" stroke-width="1.2"/>`;
  });
  for (const e of edges) g += text(X(e), box.top + ph + 12, String(e), { size: 10.5, color: C.muted });
  g += `<path d="M${box.left},${box.top} V${box.top + ph} H${box.left + pw}" fill="none" stroke="${C.axis}" stroke-width="1.4"/>`;
  g += text(box.left + pw / 2, box.h - 12, spec.xlabel || '', { size: 12 });
  g += text(15, box.top + ph / 2, 'Frequency', { size: 12, rotate: -90 });
  return { w: box.w, h: box.h, body: g };
}

// Geometry figures use "TikZ units" from the book (1 unit ~ 1 cm) scaled up.
const U = 52;

function parallel(spec) {
  const th = (spec.theta * Math.PI) / 180;
  const gap = 1.7;
  const L = 4.2;
  const dx = gap / Math.tan(th);
  const minX = Math.min(-L / 2, dx - L / 2, -0.9 * Math.cos(th)) - 0.4;
  const maxX = Math.max(L / 2 + dx, dx + 0.9 * Math.cos(th)) + 0.9;
  const minY = -0.9 * Math.abs(Math.sin(th)) - 0.4;
  const maxY = gap + 0.9 * Math.abs(Math.sin(th)) + 0.6;
  const w = (maxX - minX) * U;
  const h = (maxY - minY) * U;
  const X = (x) => (x - minX) * U;
  const Y = (y) => (maxY - y) * U;
  const id = `p${Math.round(spec.theta)}`;
  let g = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="context-stroke"/></marker></defs>`;
  const seg = (x1, y1, x2, y2, color) => `<line x1="${r2(X(x1))}" y1="${r2(Y(y1))}" x2="${r2(X(x2))}" y2="${r2(Y(y2))}" stroke="${color}" stroke-width="2" marker-start="url(#${id})" marker-end="url(#${id})"/>`;
  g += seg(-L / 2, 0, L / 2 + dx, 0, C.ink) + text(X(L / 2 + dx) + 12, Y(0), `$${spec.names[1]}$`, { size: 14 });
  g += seg(-L / 2, gap, L / 2 + dx, gap, C.ink) + text(X(L / 2 + dx) + 12, Y(gap), `$${spec.names[0]}$`, { size: 14 });
  const ext = 0.9;
  const ex = ext * Math.cos(th);
  const ey = ext * Math.sin(th);
  g += seg(-ex, -ey, dx + ex, gap + ey, C.accent) + text(X(dx + ex) + 10, Y(gap + ey) - 8, `$${spec.names[2]}$`, { size: 14 });
  const dirs = { ur: spec.theta / 2, ul: (180 + spec.theta) / 2, ll: 180 + spec.theta / 2, lr: (540 + spec.theta) / 2 };
  const P = { bot: [0, 0], top: [dx, gap] };
  for (const [which, q, t] of spec.labels) {
    const a = (dirs[q] * Math.PI) / 180;
    // Narrow angles push their label farther out so it clears both lines.
    const half = ((q === 'ur' || q === 'll' ? spec.theta : 180 - spec.theta) / 2) * (Math.PI / 180);
    const rr = Math.max(String(t).length < 14 ? 0.62 : 0.8, 0.3 / Math.sin(half));
    g += text(X(P[which][0] + rr * Math.cos(a)), Y(P[which][1] + rr * Math.sin(a)), t, { size: 13 });
  }
  return { w: Math.round(w), h: Math.round(h), body: g, note: spec.note };
}

const ANCHOR = {
  below: [0, -1], above: [0, 1], left: [-1, 0], right: [1, 0],
  'below left': [-0.75, -0.75], 'below right': [0.75, -0.75], 'above left': [-0.75, 0.75], 'above right': [0.75, 0.75],
};

function poly(spec) {
  const names = Object.keys(spec.pts);
  const pts = Object.values(spec.pts);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 0.75;
  const minX = Math.min(...xs) - pad;
  const maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad;
  const maxY = Math.max(...ys) + pad;
  const S = U * 1.15;
  const X = (x) => (x - minX) * S;
  const Y = (y) => (maxY - y) * S;
  let g = `<polygon points="${pts.map(([x, y]) => `${r2(X(x))},${r2(Y(y))}`).join(' ')}" fill="none" stroke="${C.accent}" stroke-width="2.2" stroke-linejoin="round"/>`;
  if (spec.right) {
    const [v, a, b] = spec.right.map((n) => spec.pts[n]);
    const u = (P, Q) => { const d = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [((Q[0] - P[0]) / d) * 0.25, ((Q[1] - P[1]) / d) * 0.25]; };
    const ua = u(v, a);
    const ub = u(v, b);
    g += `<polyline points="${r2(X(v[0] + ua[0]))},${r2(Y(v[1] + ua[1]))} ${r2(X(v[0] + ua[0] + ub[0]))},${r2(Y(v[1] + ua[1] + ub[1]))} ${r2(X(v[0] + ub[0]))},${r2(Y(v[1] + ub[1]))}" fill="none" stroke="${C.ink}" stroke-width="1.3"/>`;
  }
  const off = 15;
  for (const [n, anc] of spec.labels) {
    const [ax, ay] = ANCHOR[anc] || [0, 0];
    g += text(X(spec.pts[n][0]) + ax * off, Y(spec.pts[n][1]) - ay * off, `$${n}$`, { size: 14 });
  }
  for (const [p, q, t, anc] of spec.sides) {
    const [ax, ay] = ANCHOR[anc] || [0, 0];
    const mx = (spec.pts[p][0] + spec.pts[q][0]) / 2;
    const my = (spec.pts[p][1] + spec.pts[q][1]) / 2;
    g += text(X(mx) + ax * off, Y(my) - ay * off, t, { size: 13 });
  }
  if (spec.extra) throw new Error('poly: raw TikZ extras must be converted by hand');
  void names;
  return { w: Math.round((maxX - minX) * S), h: Math.round((maxY - minY) * S), body: g, note: spec.note };
}

function xangles(spec) {
  // Two lines crossing at the center; labels inside the top/bottom angles.
  const w = 260;
  const h = 150;
  const cx = w / 2;
  const cy = h / 2;
  const id = 'xa';
  let g = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="${C.accent}"/></marker></defs>`;
  const dx = 100;
  const dy = 45;
  g += `<line x1="${cx - dx}" y1="${cy + dy}" x2="${cx + dx}" y2="${cy - dy}" stroke="${C.accent}" stroke-width="2" marker-start="url(#${id})" marker-end="url(#${id})"/>`;
  g += `<line x1="${cx - dx}" y1="${cy - dy}" x2="${cx + dx}" y2="${cy + dy}" stroke="${C.accent}" stroke-width="2" marker-start="url(#${id})" marker-end="url(#${id})"/>`;
  g += text(cx, cy - 22, spec.top, { size: 14 }) + text(cx, cy + 23, spec.bottom, { size: 14 });
  return { w, h, body: g, note: spec.note };
}

function sector(spec) {
  // Circle centered O with radius OB along +x and OA at `angle` degrees.
  const R = 78;
  const w = 250;
  const h = 220;
  const cx = w / 2;
  const cy = h / 2 + 6;
  const a = (spec.angle * Math.PI) / 180;
  const Ax = cx + R * Math.cos(a);
  const Ay = cy - R * Math.sin(a);
  let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.accent}" stroke-width="2.2"/>`;
  g += `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${C.ink}" stroke-width="1.8"/>`;
  g += `<line x1="${cx}" y1="${cy}" x2="${r2(Ax)}" y2="${r2(Ay)}" stroke="${C.ink}" stroke-width="1.8"/>`;
  g += `<circle cx="${cx}" cy="${cy}" r="3" fill="${C.ink}"/>`;
  const ar = 22;
  g += `<path d="M${cx + ar},${cy} A${ar},${ar} 0 0 0 ${r2(cx + ar * Math.cos(a))},${r2(cy - ar * Math.sin(a))}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;
  g += text(cx + 38 * Math.cos(a / 2), cy - 38 * Math.sin(a / 2), spec.angleLabel, { size: 12 });
  g += text(cx + R / 2, cy + 13, spec.radiusLabel, { size: 12 });
  g += text(cx + R + 12, cy, `$${spec.B}$`, { size: 14 });
  g += text(Ax + 9, Ay - 9, `$${spec.A}$`, { size: 14 });
  g += text(cx - 10, cy + 12, `$${spec.O}$`, { size: 14 });
  return { w, h, body: g, note: spec.note };
}

const RENDER = { graph, scatter, bar, line, dot, hist, parallel, poly, xangles, sector };

function part(spec, id) {
  const fn = RENDER[spec.kind];
  if (!fn) throw new Error(`Unknown figure kind: ${spec.kind}`);
  return fn(spec, id);
}

/** Render a figure spec (or a `row` of specs) to a complete SVG string. */
export function renderFigure(spec, id = 'f') {
  if (spec.kind !== 'row') {
    const p = part(spec, id);
    return frame(p.w, p.h, p.body, p.note);
  }
  const parts = spec.figs.map((s, i) => part(s, `${id}${i}`));
  const gap = 24;
  const w = parts.reduce((t, p) => t + p.w, 0) + gap * (parts.length - 1);
  const h = Math.max(...parts.map((p) => p.h));
  let x = 0;
  const body = parts.map((p) => {
    const out = `<g transform="translate(${x} ${(h - p.h) / 2})">${p.body}</g>`;
    x += p.w + gap;
    return out;
  }).join('');
  return frame(w, h, body, spec.note || parts.some((p) => p.note));
}
