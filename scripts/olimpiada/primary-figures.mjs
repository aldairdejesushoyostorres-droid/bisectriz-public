// Figures for the primary Olimpiada problems (owner decision 8, 2026-11-08).
// Each figure helps a 5th or 6th grader picture the problem and never shows the
// answer. They carry no words, only numbers, units, "?" and names, so one SVG
// serves both languages; the alt text is bilingual.
//
//   node scripts/olimpiada/primary-figures.mjs          writes every figure
//   node scripts/olimpiada/primary-figures.mjs --alts   prints the alt texts (JSON)
//
// Output: public/question-images/olimpiada/<id>.svg (the path schema.js requires).
import fs from 'fs';
import path from 'path';

const OUT = 'public/question-images/olimpiada';
// Same palette as the SAT figures (scripts/sat-bank/figures.mjs), larger type for children.
const C = {
  bg: '#ffffff', border: '#e2e8f0', ink: '#1e293b', muted: '#64748b',
  accent: '#005a8d', fill: '#cfe3f0', soft: '#eef4f8',
  red: '#c8424f', blue: '#2f6fb3', green: '#3a8a5c', wood: '#c9a36b',
};
const FONT = "Helvetica, Arial, 'Segoe UI', sans-serif";
const r2 = (n) => Math.round(n * 100) / 100;
const pts = (list) => list.map(([x, y]) => `${r2(x)},${r2(y)}`).join(' ');

const line = (x1, y1, x2, y2, { stroke = C.ink, width = 2, dash } = {}) =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const poly = (list, { fill = 'none', stroke = C.ink, width = 2.2, dash } = {}) =>
  `<polygon points="${pts(list)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const circle = (cx, cy, r, { fill = 'none', stroke = C.ink, width = 2 } = {}) =>
  `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const text = (x, y, s, { size = 20, anchor = 'middle', fill = C.ink, weight = 400, italic = false } = {}) =>
  `<text x="${r2(x)}" y="${r2(y)}" font-size="${size}" text-anchor="${anchor}" dominant-baseline="middle" fill="${fill}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''}>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
const frame = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}">`
  + `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="10" fill="${C.bg}" stroke="${C.border}"/>${body}</svg>\n`;

// Label beside a segment, pushed `off` px along its normal (away from `toward` side).
function sideLabel([x1, y1], [x2, y2], s, off = 18, size = 20) {
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
  return text(mx + (dy / len) * off, my - (dx / len) * off, s, { size });
}
// Isometric projection: x to the right-down, y to the left-down, z up.
const iso = (ox, oy, s) => ([x, y, z]) => [ox + (x - y) * s * Math.cos(Math.PI / 6), oy + (x + y) * s * Math.sin(Math.PI / 6) - z * s];
// Angle arc at vertex v between rays to a and b, with a label.
function angleMark(v, a, b, label, r = 30, labelR = 52) {
  const a1 = Math.atan2(a[1] - v[1], a[0] - v[0]); let a2 = Math.atan2(b[1] - v[1], b[0] - v[0]);
  let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
  a2 = a1 + d;
  const p1 = [v[0] + r * Math.cos(a1), v[1] + r * Math.sin(a1)]; const p2 = [v[0] + r * Math.cos(a2), v[1] + r * Math.sin(a2)];
  const mid = a1 + d / 2;
  return `<path d="M${r2(p1[0])},${r2(p1[1])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${r2(p2[0])},${r2(p2[1])}" fill="none" stroke="${C.accent}" stroke-width="2"/>`
    + text(v[0] + labelR * Math.cos(mid), v[1] + labelR * Math.sin(mid), label, { size: 18, fill: C.accent });
}
function rightMark(v, a, b, s = 14) {
  const u = (p) => { const dx = p[0] - v[0]; const dy = p[1] - v[1]; const l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  const [ux, uy] = u(a); const [wx, wy] = u(b);
  return `<polyline points="${pts([[v[0] + ux * s, v[1] + uy * s], [v[0] + (ux + wx) * s, v[1] + (uy + wy) * s], [v[0] + wx * s, v[1] + wy * s]])}" fill="none" stroke="${C.accent}" stroke-width="1.8"/>`;
}
function grid(x0, y0, cols, rows, cell, { stroke = C.ink } = {}) {
  let g = '';
  for (let i = 0; i <= cols; i += 1) g += line(x0 + i * cell, y0, x0 + i * cell, y0 + rows * cell, { stroke, width: i === 0 || i === cols ? 2.4 : 1.4 });
  for (let j = 0; j <= rows; j += 1) g += line(x0, y0 + j * cell, x0 + cols * cell, y0 + j * cell, { stroke, width: j === 0 || j === rows ? 2.4 : 1.4 });
  return g;
}
function clock(cx, cy, R, h, m) {
  let g = circle(cx, cy, R, { fill: C.bg, stroke: C.ink, width: 3 });
  for (let i = 0; i < 60; i += 1) {
    const a = (i * 6 - 90) * Math.PI / 180; const big = i % 5 === 0;
    g += line(cx + (R - (big ? 12 : 6)) * Math.cos(a), cy + (R - (big ? 12 : 6)) * Math.sin(a), cx + (R - 2) * Math.cos(a), cy + (R - 2) * Math.sin(a), { width: big ? 2.4 : 1, stroke: big ? C.ink : C.muted });
  }
  for (let n = 1; n <= 12; n += 1) {
    const a = (n * 30 - 90) * Math.PI / 180;
    g += text(cx + (R - 30) * Math.cos(a), cy + (R - 30) * Math.sin(a) + 1, n, { size: 19 });
  }
  const ha = ((h % 12) * 30 + m / 2 - 90) * Math.PI / 180; const ma = (m * 6 - 90) * Math.PI / 180;
  g += line(cx, cy, cx + R * 0.4 * Math.cos(ha), cy + R * 0.4 * Math.sin(ha), { width: 6 });
  g += line(cx, cy, cx + R * 0.6 * Math.cos(ma), cy + R * 0.6 * Math.sin(ma), { width: 3.5, stroke: C.accent });
  return g + circle(cx, cy, 5, { fill: C.ink, stroke: C.ink });
}
function cubeFaces(P, [x0, y0, z0], [a, b, c], { top = C.soft, left = C.fill, right = '#dbe8f1', width = 2.2 } = {}) {
  const v = (x, y, z) => P([x0 + x, y0 + y, z0 + z]);
  return poly([v(0, 0, c), v(a, 0, c), v(a, b, c), v(0, b, c)], { fill: top, width })
    + poly([v(0, b, 0), v(a, b, 0), v(a, b, c), v(0, b, c)], { fill: left, width })
    + poly([v(a, 0, 0), v(a, b, 0), v(a, b, c), v(a, 0, c)], { fill: right, width });
}

const FIG = {};
const alt = {};

// ---------- 5.º grado ----------
FIG['ol-p5-015'] = () => {
  const s = 160; const x = 70; const y = 30;
  return frame(300, 240, poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: C.soft }) + text(x + s / 2, y + s + 24, '?', { size: 24 }));
};
alt['ol-p5-015'] = { es: 'Un cuadrado con uno de sus lados marcado con un signo de interrogación.', en: 'A square with one of its sides marked with a question mark.' };

FIG['ol-p5-016'] = () => {
  const tri = [[30, 150], [130, 150], [80, 63]];
  const sq = [[170, 150], [260, 150], [260, 60], [170, 60]];
  const pent = Array.from({ length: 5 }, (_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [355 + 52 * Math.cos(a), 110 + 52 * Math.sin(a)]; });
  return frame(440, 190, poly(tri, { fill: C.soft }) + poly(sq, { fill: C.soft }) + poly(pent, { fill: C.soft }));
};
alt['ol-p5-016'] = { es: 'Un triángulo, un cuadrado y un pentágono, uno al lado del otro.', en: 'A triangle, a square and a pentagon, side by side.' };

FIG['ol-p5-017'] = () => {
  const cell = 28; const x = 50; const y = 24;
  return frame(436, 222, grid(x, y, 12, 5, cell) + text(x + 6 * cell, y + 5 * cell + 26, '12') + text(x - 22, y + 2.5 * cell, '5'));
};
alt['ol-p5-017'] = { es: 'Un rectángulo de 12 por 5 dividido en cuadraditos.', en: 'A 12 by 5 rectangle divided into small squares.' };

FIG['ol-p5-018'] = () => {
  const P = iso(170, 128, 34);
  let g = cubeFaces(P, [0, 0, 0], [3, 3, 3]);
  for (let i = 1; i < 3; i += 1) {
    g += line(...P([i, 0, 3]), ...P([i, 3, 3]), { width: 1.4 }) + line(...P([0, i, 3]), ...P([3, i, 3]), { width: 1.4 });
    g += line(...P([i, 3, 0]), ...P([i, 3, 3]), { width: 1.4 }) + line(...P([0, 3, i]), ...P([3, 3, i]), { width: 1.4 });
    g += line(...P([3, i, 0]), ...P([3, i, 3]), { width: 1.4 }) + line(...P([3, 0, i]), ...P([3, 3, i]), { width: 1.4 });
  }
  const [ax, ay] = P([0, 3, 0]); const [bx, by] = P([3, 3, 0]);
  g += text((ax + bx) / 2 - 14, (ay + by) / 2 + 22, '3 cm');
  return frame(340, 330, g);
};
alt['ol-p5-018'] = { es: 'Un cubo de 3 cm de arista, cortado en 27 cubitos iguales.', en: 'A cube with 3 cm edges, cut into 27 equal small cubes.' };

FIG['ol-p5-019'] = () => {
  const s = 200; const x = 60; const y = 24;
  const A = [x, y]; const B = [x + s, y]; const Cc = [x + s, y + s]; const D = [x, y + s];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const M = [mid(A, B), mid(B, Cc), mid(Cc, D), mid(D, A)];
  let g = poly([A, B, Cc, D]) + poly(M, { fill: C.fill, stroke: C.accent });
  for (const m of M) g += circle(m[0], m[1], 4, { fill: C.ink, stroke: C.ink });
  return frame(320, 278, g + text(x + s / 2, y + s + 26, '10 cm'));
};
alt['ol-p5-019'] = { es: 'Un cuadrado de 10 cm de lado; los puntos medios de sus lados, unidos en orden, forman otro cuadrado inclinado adentro.', en: 'A square with 10 cm sides; the midpoints of its sides, joined in order, form a tilted square inside.' };

FIG['ol-p5-022'] = () => {
  const s = 64; const H = s * Math.sin(Math.PI / 3);
  const strip = (x0, y0, n) => {
    const b = (i) => [x0 + i * s, y0 + H]; const t = (i) => [x0 + s / 2 + i * s, y0];
    const edges = new Map();
    const add = (p, q) => { const k = [p, q].map((v) => v.map(r2).join(':')).sort().join('|'); edges.set(k, [p, q]); };
    for (let k = 0; k < n; k += 1) {
      const tri = k % 2 === 0 ? [b(k / 2), b(k / 2 + 1), t(k / 2)] : [t((k - 1) / 2), t((k + 1) / 2), b((k + 1) / 2)];
      add(tri[0], tri[1]); add(tri[1], tri[2]); add(tri[2], tri[0]);
    }
    let g = '';
    for (const [p, q] of edges.values()) {
      const sh = 6 / s; const p2 = [p[0] + (q[0] - p[0]) * sh, p[1] + (q[1] - p[1]) * sh]; const q2 = [q[0] - (q[0] - p[0]) * sh, q[1] - (q[1] - p[1]) * sh];
      g += line(p2[0], p2[1], q2[0], q2[1], { stroke: C.wood, width: 6 }) + circle(q2[0], q2[1], 5, { fill: C.red, stroke: C.red, width: 1 });
    }
    return g;
  };
  // The three steps stacked, so the figure stays large on a phone.
  return frame(300, 290, strip(40, 22, 1) + strip(40, 112, 2) + strip(40, 202, 3)
    + text(250, 22 + H / 2, '3', { size: 20, fill: C.muted }) + text(250, 112 + H / 2, '5', { size: 20, fill: C.muted }) + text(250, 202 + H / 2, '7', { size: 20, fill: C.muted }));
};
alt['ol-p5-022'] = { es: 'Triángulos hechos con palillos: 1 triángulo con 3 palillos, 2 triángulos con 5 y 3 triángulos con 7.', en: 'Triangles made of sticks: 1 triangle with 3 sticks, 2 triangles with 5 and 3 triangles with 7.' };

FIG['ol-p5-029'] = () => frame(260, 260, clock(130, 130, 108, 9, 40));
alt['ol-p5-029'] = { es: 'Un reloj de agujas que marca las 9:40.', en: 'An analog clock showing 9:40.' };

FIG['ol-p5-034'] = () => {
  const bag = '<path d="M95,70 C60,110 52,200 80,236 C110,262 230,262 260,236 C288,200 280,110 245,70 Z" fill="#f6efe2" stroke="#8a6d3b" stroke-width="3"/>'
    + '<path d="M95,70 C130,58 210,58 245,70" fill="none" stroke="#8a6d3b" stroke-width="3"/>'
    + '<path d="M150,62 C160,40 180,40 190,62" fill="none" stroke="#8a6d3b" stroke-width="3"/>';
  const balls = [[120, 140, C.red], [170, 125, C.red], [220, 145, C.red], [140, 190, C.red], [195, 200, C.red], [100, 200, C.blue], [240, 195, C.blue], [170, 165, C.blue]];
  return frame(340, 280, bag + balls.map(([x, y, c]) => circle(x, y, 19, { fill: c, stroke: '#ffffff', width: 2 })).join(''));
};
alt['ol-p5-034'] = { es: 'Una bolsa con 5 pelotas rojas y 3 azules.', en: 'A bag with 5 red balls and 3 blue ones.' };

FIG['ol-p5-039'] = () => {
  const k = 34; const o = [50, 200];
  const P = ([x, y]) => [o[0] + x * k, o[1] - y * k];
  const A = P([0, 0]); const B = P([8, 0]); const Cc = P([2.5, Math.sqrt(25 - 6.25)]);
  return frame(380, 250, poly([A, B, Cc], { fill: C.soft }) + sideLabel(A, B, '8 cm', -22) + sideLabel(A, Cc, '5 cm', 30) + sideLabel(Cc, B, '7 cm', 30));
};
alt['ol-p5-039'] = { es: 'Un triángulo con lados de 5 cm, 7 cm y 8 cm.', en: 'A triangle with sides of 5 cm, 7 cm and 8 cm.' };

FIG['ol-p5-041'] = () => {
  const k = 30; const x = 60; const y = 30;
  const P = ([a, b]) => [x + a * k, y + b * k];
  const shape = [[0, 0], [6, 0], [6, 2], [8, 2], [8, 6], [0, 6]].map(P);
  let g = poly([P([6, 0]), P([8, 0]), P([8, 2]), P([6, 2])], { stroke: C.muted, width: 1.6, dash: '6 5' });
  g += poly(shape, { fill: C.soft });
  g += text(x + 4 * k, y + 6 * k + 24, '8 cm') + text(x - 34, y + 3 * k, '6 cm') + text(x + 7 * k, y + 2 * k - 16, '2 cm', { size: 18 }) + text(x + 6 * k - 32, y + k, '2 cm', { size: 18 });
  return frame(360, 260, g);
};
alt['ol-p5-041'] = { es: 'Un rectángulo de 8 cm por 6 cm al que le falta un cuadrado de 2 cm en una esquina.', en: 'An 8 cm by 6 cm rectangle with a 2 cm square cut from one corner.' };

FIG['ol-p5-042'] = () => frame(260, 240, grid(50, 30, 3, 3, 60));
alt['ol-p5-042'] = { es: 'Una cuadrícula de 3 por 3.', en: 'A 3 by 3 grid.' };

FIG['ol-p5-043'] = () => {
  const s = 180; const x = 60; const y = 30;
  let g = poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: C.soft });
  g += line(x + s / 2, y - 8, x + s / 2, y + s + 8, { stroke: C.accent, width: 2.2, dash: '8 6' });
  g += `<path d="M${x + s * 0.8},${y + s * 0.42} C${x + s * 0.72},${y + s * 0.2} ${x + s * 0.32},${y + s * 0.2} ${x + s * 0.24},${y + s * 0.4}" fill="none" stroke="${C.accent}" stroke-width="2.2" marker-end="url(#fold)"/>`;
  const defs = `<defs><marker id="fold" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${C.accent}"/></marker></defs>`;
  return frame(300, 240, defs + g);
};
alt['ol-p5-043'] = { es: 'Una hoja cuadrada con una línea punteada en el medio y una flecha que muestra cómo se dobla por la mitad.', en: 'A square sheet with a dashed line through the middle and an arrow showing how it folds in half.' };

FIG['ol-p5-047'] = () => {
  const rows = [['1'], ['2', '3'], ['4', '5', '6'], ['7', '8', '9', '10'], ['…']];
  let g = '';
  rows.forEach((r, i) => r.forEach((n, j) => {
    const x = 170 + (j - (r.length - 1) / 2) * 56; const yy = 34 + i * 46;
    g += n === '…' ? text(170, yy, '⋮', { size: 26, fill: C.muted }) : circle(x, yy, 19, { fill: C.soft, stroke: C.accent, width: 1.8 }) + text(x, yy + 1, n, { size: 18 });
  }));
  return frame(340, 254, g);
};
alt['ol-p5-047'] = { es: 'Números en filas que crecen: 1; 2 y 3; 4, 5 y 6; 7, 8, 9 y 10; y así sigue.', en: 'Numbers in growing rows: 1; 2 and 3; 4, 5 and 6; 7, 8, 9 and 10; and so on.' };

// ---------- 6.º grado ----------
FIG['ol-p6-011'] = () => {
  const P = iso(170, 160, 62);
  let g = cubeFaces(P, [0, 0, 0], [1, 1, 1], { top: '#f8fafc', left: '#e8eef3', right: '#f1f5f8' });
  g += cubeFaces(P, [0, 0, 1], [1, 1, 1], { top: '#ffffff', left: '#e8eef3', right: '#f1f5f8' });
  const dot = (u, v) => { const [x, y] = P([u, v, 2]); return `<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="7" ry="4.2" fill="${C.ink}"/>`; };
  g += dot(0.27, 0.27) + dot(0.73, 0.27) + dot(0.27, 0.73) + dot(0.73, 0.73);
  const [, by] = P([1, 1, 0]);
  g += line(40, by + 6, 300, by + 6, { stroke: C.muted, width: 3 });
  return frame(340, 260, g);
};
alt['ol-p6-011'] = { es: 'Dos dados apilados sobre una mesa; la cara de arriba muestra 4 puntos.', en: 'Two dice stacked on a table; the top face shows 4 dots.' };

FIG['ol-p6-012'] = () => frame(260, 260, clock(130, 130, 108, 8, 0));
alt['ol-p6-012'] = { es: 'Un reloj de agujas que marca las 8:00.', en: 'An analog clock showing 8:00.' };

FIG['ol-p6-013'] = () => {
  const x = 120; const y = 90; const s = 120;
  let g = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6" fill="#f6efe2" stroke="#8a6d3b" stroke-width="3"/>`;
  const seat = (cx, cy, label, known) => circle(cx, cy, 24, { fill: known ? C.fill : C.bg, stroke: known ? C.accent : C.muted, width: 2 }) + text(cx, cy + 1, label, { size: known ? 17 : 20, fill: known ? C.ink : C.muted });
  g += seat(x + s / 2, y + s + 42, 'Ana', true) + seat(x + s / 2, y - 42, 'Bea', true) + seat(x - 42, y + s / 2, '?') + seat(x + s + 42, y + s / 2, '?');
  return frame(360, 300, g);
};
alt['ol-p6-013'] = { es: 'Una mesa cuadrada vista desde arriba, con Ana en un lado y Bea en el lado de enfrente; los otros dos lugares tienen un signo de interrogación.', en: 'A square table seen from above, with Ana on one side and Bea on the opposite side; the other two seats have a question mark.' };

FIG['ol-p6-015'] = () => {
  const k = 26; const o = [50, 200];
  const P = ([x, y]) => [o[0] + x * k, o[1] - y * k];
  const A = P([0, 0]); const B = P([10, 0]); const Cc = P([3, 6]); const F = P([3, 0]);
  let g = poly([A, B, Cc], { fill: C.soft });
  g += line(Cc[0], Cc[1], F[0], F[1], { stroke: C.accent, width: 2, dash: '7 5' }) + rightMark(F, B, Cc);
  return frame(370, 250, g + text((A[0] + B[0]) / 2, A[1] + 24, '10 cm') + text(F[0] + 36, (Cc[1] + F[1]) / 2 + 10, '6 cm', { fill: C.accent }));
};
alt['ol-p6-015'] = { es: 'Un triángulo con una base de 10 cm y una altura de 6 cm, dibujada punteada.', en: 'A triangle with a 10 cm base and a 6 cm height, drawn as a dashed line.' };

FIG['ol-p6-016'] = () => {
  const A = [50, 200]; const B = [310, 200];
  const tA = Math.tan(50 * Math.PI / 180); const tB = Math.tan(60 * Math.PI / 180);
  const xC = (tB * (B[0] - A[0])) / (tA + tB); const Cc = [A[0] + xC, A[1] - xC * tA];
  return frame(360, 240, poly([A, B, Cc], { fill: C.soft }) + angleMark(A, B, Cc, '50°') + angleMark(B, A, Cc, '60°') + angleMark(Cc, A, B, '?', 26, 46));
};
alt['ol-p6-016'] = { es: 'Un triángulo con dos ángulos marcados, de 50° y 60°; el tercero tiene un signo de interrogación.', en: 'A triangle with two angles marked, 50° and 60°; the third has a question mark.' };

FIG['ol-p6-017'] = () => {
  const k = 22; const y = 30;
  let g = poly([[40, y], [40 + 6 * k, y], [40 + 6 * k, y + 6 * k], [40, y + 6 * k]], { fill: C.soft });
  g += text(40 + 3 * k, y + 6 * k + 24, '6 cm');
  const x2 = 230;
  g += poly([[x2, y], [x2 + 9 * k, y], [x2 + 9 * k, y + 4 * k], [x2, y + 4 * k]], { fill: C.fill, stroke: C.accent });
  g += text(x2 + 4.5 * k, y + 4 * k + 24, '?') + text(x2 + 9 * k + 34, y + 2 * k, '4 cm');
  return frame(520, 220, g);
};
alt['ol-p6-017'] = { es: 'Un cuadrado de 6 cm de lado y un rectángulo de 4 cm de ancho cuyo largo tiene un signo de interrogación.', en: 'A square with 6 cm sides and a rectangle 4 cm wide whose length has a question mark.' };

FIG['ol-p6-018'] = () => {
  const cx = 140; const cy = 130; const R = 100;
  let g = circle(cx, cy, R, { fill: C.soft, stroke: C.ink, width: 3 }) + circle(cx, cy, 5, { fill: C.ink, stroke: C.ink });
  g += line(cx, cy, cx + R, cy, { stroke: C.accent, width: 2.4 }) + text(cx + R / 2, cy - 16, '5 cm', { fill: C.accent });
  return frame(280, 260, g);
};
alt['ol-p6-018'] = { es: 'Una rueda con su radio de 5 cm marcado.', en: 'A wheel with its 5 cm radius marked.' };

FIG['ol-p6-019'] = () => {
  const P = iso(170, 150, 30);
  const a = 5; const b = 4; const c = 3;
  const v = (x, y, z) => P([x, y, z]);
  let g = poly([v(0, 0, 0), v(a, 0, 0), v(a, 0, c), v(0, 0, c)], { fill: '#e8eef3', width: 1.6 })
    + poly([v(0, 0, 0), v(0, b, 0), v(0, b, c), v(0, 0, c)], { fill: '#eef3f7', width: 1.6 })
    + poly([v(0, 0, 0), v(a, 0, 0), v(a, b, 0), v(0, b, 0)], { fill: '#f6f9fb', width: 1.6 });
  g += poly([v(0, b, 0), v(a, b, 0), v(a, b, c), v(0, b, c)], { fill: C.fill });
  g += poly([v(a, 0, 0), v(a, b, 0), v(a, b, c), v(a, 0, c)], { fill: '#dbe8f1' });
  const [p1x, p1y] = v(0, b, 0); const [p2x, p2y] = v(a, b, 0); const [p3x, p3y] = v(a, 0, 0);
  g += text((p1x + p2x) / 2 - 12, (p1y + p2y) / 2 + 22, '5 cm') + text((p2x + p3x) / 2 + 28, (p2y + p3y) / 2 + 18, '4 cm');
  const [h1x, h1y] = v(0, b, 0); const [, h2y] = v(0, b, c);
  g += text(h1x - 34, (h1y + h2y) / 2, '3 cm');
  return frame(360, 330, g);
};
alt['ol-p6-019'] = { es: 'Una caja abierta, sin tapa, de 5 cm de largo, 4 cm de ancho y 3 cm de alto.', en: 'An open box with no lid, 5 cm long, 4 cm wide and 3 cm high.' };

FIG['ol-p6-022'] = () => {
  const s = 54; const person = (x, y) => circle(x, y, 11, { fill: C.blue, stroke: '#ffffff', width: 1.5 });
  const row = (x0, y0, n) => {
    let g = '';
    for (let i = 0; i < n; i += 1) g += `<rect x="${x0 + i * s}" y="${y0}" width="${s}" height="${s}" fill="#f6efe2" stroke="#8a6d3b" stroke-width="2.4"/>`;
    for (let i = 0; i < n; i += 1) g += person(x0 + i * s + s / 2, y0 - 20) + person(x0 + i * s + s / 2, y0 + s + 20);
    return g + person(x0 - 20, y0 + s / 2) + person(x0 + n * s + 20, y0 + s / 2);
  };
  return frame(640, 160, row(44, 52, 1) + row(184, 52, 2) + row(378, 52, 3));
};
alt['ol-p6-022'] = { es: 'Mesas cuadradas en fila con personas alrededor: 1 mesa con 4 personas, 2 mesas con 6 y 3 mesas con 8.', en: 'Square tables in a row with people around them: 1 table with 4 people, 2 tables with 6 and 3 tables with 8.' };

FIG['ol-p6-025'] = () => {
  const cell = 70; const x = 70; const y = 60;
  let g = '';
  for (let i = 0; i <= 3; i += 1) g += line(x + i * cell, y, x + i * cell, y + 2 * cell, { stroke: '#94a3b8', width: 6 });
  for (let j = 0; j <= 2; j += 1) g += line(x, y + j * cell, x + 3 * cell, y + j * cell, { stroke: '#94a3b8', width: 6 });
  const hx = x; const hy = y + 2 * cell;
  g += `<rect x="${hx - 20}" y="${hy - 22}" width="40" height="26" fill="#f4d58d" stroke="${C.ink}" stroke-width="2"/>` + poly([[hx - 26, hy - 22], [hx + 26, hy - 22], [hx, hy - 44]], { fill: C.red, stroke: C.ink, width: 2 });
  const sx = x + 3 * cell; const sy = y;
  g += `<rect x="${sx - 20}" y="${sy - 24}" width="40" height="26" fill="#f4d58d" stroke="${C.ink}" stroke-width="2"/>`
    + poly([[sx - 24, sy - 24], [sx + 24, sy - 24], [sx, sy - 40]], { fill: C.accent, stroke: C.ink, width: 2 })
    + line(sx, sy - 40, sx, sy - 54, { width: 2 }) + poly([[sx, sy - 54], [sx + 12, sy - 50], [sx, sy - 46]], { fill: C.red, stroke: C.red, width: 1 });
  g += line(380, 120, 380, 70, { width: 2.4 }) + poly([[372, 76], [388, 76], [380, 62]], { fill: C.ink, stroke: C.ink, width: 1 }) + text(380, 136, 'N', { size: 18, weight: 700 });
  return frame(420, 240, g);
};
alt['ol-p6-025'] = { es: 'Calles en cuadrícula: la casa está en la esquina de abajo a la izquierda y la escuela, 3 cuadras al este y 2 al norte. Una flecha señala el norte.', en: 'Streets in a grid: home is at the bottom-left corner and the school is 3 blocks east and 2 north. An arrow points north.' };

FIG['ol-p6-039'] = () => {
  const A = [50, 150]; const D = [190, 150]; const B = [50 + 140 * Math.cos(Math.PI * 2 / 9), 150 - 140 * Math.sin(Math.PI * 2 / 9)]; const Cc = [B[0] + 140, B[1]];
  return frame(360, 200, poly([A, B, Cc, D], { fill: C.soft }) + text((A[0] + D[0]) / 2, A[1] + 24, '7 cm'));
};
alt['ol-p6-039'] = { es: 'Un rombo con uno de sus lados marcado: 7 cm.', en: 'A rhombus with one of its sides marked: 7 cm.' };

FIG['ol-p6-040'] = () => {
  const P = iso(150, 130, 56);
  const g = cubeFaces(P, [0, 0, 0], [2, 2, 2]);
  const [ax, ay] = P([0, 2, 0]); const [bx, by] = P([2, 2, 0]);
  return frame(300, 300, g + text((ax + bx) / 2 - 12, (ay + by) / 2 + 24, '3 cm'));
};
alt['ol-p6-040'] = { es: 'Un cubo con una de sus aristas marcada: 3 cm.', en: 'A cube with one of its edges marked: 3 cm.' };

FIG['ol-p6-041'] = () => {
  // Angles: A = 90°, B = 100°, C = 80°, D = ? (drawn with true shape).
  const k = 34; const o = [50, 220];
  const P = ([x, y]) => [o[0] + x * k, o[1] - y * k];
  const c80 = Math.cos(80 * Math.PI / 180); const s80 = Math.sin(80 * Math.PI / 180);
  const A = P([0, 0]); const B = P([7, 0]); const Cc = P([7 + 5 * c80, 5 * s80]); const D = P([0, 5 * s80]);
  return frame(360, 270, poly([A, B, Cc, D], { fill: C.soft }) + rightMark(A, B, D) + angleMark(B, A, Cc, '100°', 28, 54) + angleMark(Cc, B, D, '80°', 28, 50) + angleMark(D, Cc, A, '?', 26, 44));
};
alt['ol-p6-041'] = { es: 'Un cuadrilátero con tres ángulos marcados, de 90°, 100° y 80°; el cuarto tiene un signo de interrogación.', en: 'A quadrilateral with three angles marked, 90°, 100° and 80°; the fourth has a question mark.' };

FIG['ol-p6-042'] = () => {
  const u = 40; const x = 60; const y = 70;
  let g = `<rect x="20" y="20" width="300" height="150" rx="8" fill="#eef6ef" stroke="#b7d3bd" stroke-width="2"/>`;
  g += line(x, y + 20, x + 3.5 * u * 0.94, y + 20 - 3.5 * u * 0.34, { stroke: C.accent, width: 2.4, dash: '7 6' });
  g += circle(x, y + 20, 8, { fill: C.red, stroke: '#ffffff', width: 2 }) + circle(x + 3.5 * u * 0.94, y + 20 - 3.5 * u * 0.34, 8, { fill: C.red, stroke: '#ffffff', width: 2 });
  g += text(x + 1.75 * u * 0.94, y + 20 - 1.75 * u * 0.34 - 18, '?', { fill: C.accent });
  const sx = 200; const sy = 145;
  g += line(sx, sy, sx + u, sy, { width: 3 }) + line(sx, sy - 6, sx, sy + 6, { width: 2 }) + line(sx + u, sy - 6, sx + u, sy + 6, { width: 2 });
  g += text(sx + u + 42, sy, '5 km', { size: 17 });
  return frame(340, 190, g);
};
alt['ol-p6-042'] = { es: 'Un mapa con dos pueblos unidos por una línea punteada con un signo de interrogación, y una escala en la que 1 cm equivale a 5 km.', en: 'A map with two towns joined by a dashed line with a question mark, and a scale where 1 cm stands for 5 km.' };

FIG['ol-p6-043'] = () => {
  const s = 110; const x = 50; const y = 40;
  return frame(340, 200, poly([[x, y], [x + 2 * s, y], [x + 2 * s, y + s], [x, y + s]], { fill: C.soft }) + line(x + s, y, x + s, y + s, { stroke: C.accent, width: 2.2, dash: '8 6' }));
};
alt['ol-p6-043'] = { es: 'Un rectángulo partido por una línea punteada en dos cuadrados iguales.', en: 'A rectangle split by a dashed line into two equal squares.' };

FIG['ol-p6-046'] = () => {
  const order = [C.red, C.blue, C.blue, C.green];
  let g = `<path d="M30,60 Q260,130 490,60" fill="none" stroke="${C.muted}" stroke-width="2"/>`;
  for (let i = 0; i < 12; i += 1) {
    const t = (i + 0.5) / 13.2; const xx = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 260 + t * t * 490; const yy = (1 - t) * (1 - t) * 60 + 2 * (1 - t) * t * 130 + t * t * 60;
    g += circle(xx, yy, 14, { fill: order[i % 4], stroke: '#ffffff', width: 2 });
  }
  return frame(520, 140, g + text(478, 74, '…', { size: 26, fill: C.muted }));
};
alt['ol-p6-046'] = { es: 'Un collar de cuentas en el orden rojo, azul, azul, verde, que se repite.', en: 'A necklace of beads in the order red, blue, blue, green, repeating.' };

FIG['ol-p6-049'] = () => {
  const x = 80; const y = 40; const w = 200; const h = 132;
  let g = line(x, y - 14, x, y + h + 70, { stroke: '#8a6d3b', width: 6 });
  for (let i = 0; i < 3; i += 1) g += `<rect x="${x}" y="${y + i * h / 3}" width="${w}" height="${h / 3}" fill="#ffffff" stroke="${C.ink}" stroke-width="2.2"/>`;
  return frame(320, 260, g);
};
alt['ol-p6-049'] = { es: 'Una bandera con tres franjas horizontales en blanco, para colorear.', en: 'A flag with three blank horizontal stripes, to be colored.' };

export const ALTS = alt;
export const IDS = Object.keys(FIG);

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
if (isMain) {
  if (process.argv.includes('--alts')) {
    console.log(JSON.stringify(alt, null, 2));
  } else {
    fs.mkdirSync(OUT, { recursive: true });
    for (const id of IDS) fs.writeFileSync(path.join(OUT, `${id}.svg`), FIG[id]());
    console.log(`Wrote ${IDS.length} figures to ${OUT}`);
  }
}
