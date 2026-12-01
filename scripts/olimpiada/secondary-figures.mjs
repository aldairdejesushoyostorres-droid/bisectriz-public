// Figures for 45 secondary Olimpiada problems (owner's review, 2026-11-13). Each helps
// to picture the problem and never shows the answer (the unknown is a "?"). No words,
// only letters, numbers, units and names, so one SVG serves both languages; the alt
// text is bilingual.
//
//   node scripts/olimpiada/secondary-figures.mjs      writes every figure
//
// Output: public/question-images/olimpiada/<id>.svg (the path schema.js requires).
import fs from 'fs';
import path from 'path';

const OUT = 'public/question-images/olimpiada';
const C = {
  bg: '#ffffff', border: '#e2e8f0', ink: '#1e293b', muted: '#64748b', grid: '#e5e9f0',
  accent: '#005a8d', fill: '#cfe3f0', soft: '#eef4f8', green: '#3a8a5c', greenSoft: '#dcefe3', red: '#c8424f', wood: '#c9a36b',
};
const FONT = "Helvetica, Arial, 'Segoe UI', sans-serif";
const r2 = (n) => Math.round(n * 100) / 100;
const pts = (l) => l.map(([x, y]) => `${r2(x)},${r2(y)}`).join(' ');
const line = (x1, y1, x2, y2, { stroke = C.ink, width = 2, dash } = {}) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const seg = (a, b, o) => line(a[0], a[1], b[0], b[1], o);
const poly = (l, { fill = 'none', stroke = C.ink, width = 2.2, dash } = {}) => `<polygon points="${pts(l)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const circle = (cx, cy, r, { fill = 'none', stroke = C.ink, width = 2 } = {}) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const dot = (p, c = C.ink, r = 4) => circle(p[0], p[1], r, { fill: c, stroke: c, width: 1 });
const text = (x, y, s, { size = 18, anchor = 'middle', fill = C.ink, italic = false, weight = 400 } = {}) => `<text x="${r2(x)}" y="${r2(y)}" font-size="${size}" text-anchor="${anchor}" dominant-baseline="middle" fill="${fill}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''}>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
const v = (s, p, dx = 0, dy = 0, o = {}) => text(p[0] + dx, p[1] + dy, s, { italic: true, ...o });
const frame = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}"><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="10" fill="${C.bg}" stroke="${C.border}"/>${body}</svg>\n`;
function side(a, b, s, off = 18, o = {}) {
  const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2; const dx = b[0] - a[0]; const dy = b[1] - a[1]; const l = Math.hypot(dx, dy);
  return text(mx + (dy / l) * off, my - (dx / l) * off, s, o);
}
function angle(v0, a, b, label, { r = 26, lr = 46, stroke = C.accent, size = 16 } = {}) {
  const a1 = Math.atan2(a[1] - v0[1], a[0] - v0[0]); let d = Math.atan2(b[1] - v0[1], b[0] - v0[0]) - a1;
  while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
  const p1 = [v0[0] + r * Math.cos(a1), v0[1] + r * Math.sin(a1)]; const p2 = [v0[0] + r * Math.cos(a1 + d), v0[1] + r * Math.sin(a1 + d)];
  const mid = a1 + d / 2;
  return `<path d="M${r2(p1[0])},${r2(p1[1])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${r2(p2[0])},${r2(p2[1])}" fill="none" stroke="${stroke}" stroke-width="2"/>`
    + (label ? text(v0[0] + lr * Math.cos(mid), v0[1] + lr * Math.sin(mid), label, { size, fill: stroke }) : '');
}
function right(v0, a, b, s = 13) {
  const u = (p) => { const dx = p[0] - v0[0]; const dy = p[1] - v0[1]; const l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  const [ux, uy] = u(a); const [wx, wy] = u(b);
  return `<polyline points="${pts([[v0[0] + ux * s, v0[1] + uy * s], [v0[0] + (ux + wx) * s, v0[1] + (uy + wy) * s], [v0[0] + wx * s, v0[1] + wy * s]])}" fill="none" stroke="${C.accent}" stroke-width="1.8"/>`;
}
function tick(a, b, n = 1) { // equal-length marks on segment ab
  const mx = (a[0] + b[0]) / 2; const my = (a[1] + b[1]) / 2; const dx = b[0] - a[0]; const dy = b[1] - a[1]; const l = Math.hypot(dx, dy);
  const ux = dx / l; const uy = dy / l; let g = '';
  for (let i = 0; i < n; i += 1) { const o = (i - (n - 1) / 2) * 6; const cx = mx + ux * o; const cy = my + uy * o; g += line(cx - uy * 7, cy + ux * 7, cx + uy * 7, cy - ux * 7, { stroke: C.accent, width: 2 }); }
  return g;
}
const iso = (ox, oy, s) => ([x, y, z]) => [ox + (x - y) * s * Math.cos(Math.PI / 6), oy + (x + y) * s * Math.sin(Math.PI / 6) - z * s];
function box(P, a, b, c, fills = [C.soft, C.fill, '#dbe8f1']) {
  const p = (x, y, z) => P([x, y, z]);
  return poly([p(0, 0, c), p(a, 0, c), p(a, b, c), p(0, b, c)], { fill: fills[0] }) + poly([p(0, b, 0), p(a, b, 0), p(a, b, c), p(0, b, c)], { fill: fills[1] }) + poly([p(a, 0, 0), p(a, b, 0), p(a, b, c), p(a, 0, c)], { fill: fills[2] });
}
function cylinder(cx, top, rx, ry, h, fill = C.soft) {
  const bot = top + h;
  return `<path d="M${cx - rx},${top} L${cx - rx},${bot} A${rx} ${ry} 0 0 0 ${cx + rx},${bot} L${cx + rx},${top}" fill="${fill}" stroke="${C.ink}" stroke-width="2.2"/>`
    + `<path d="M${cx - rx},${bot} A${rx} ${ry} 0 0 1 ${cx + rx},${bot}" fill="none" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="6 5"/>`
    + `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${C.fill}" stroke="${C.ink}" stroke-width="2.2"/>`;
}
// Triangle from side lengths: A at origin, B on the x axis (y up), scaled into a box.
function triFromSides(c, b, a) { // AB = c, AC = b, BC = a
  const x = (b * b + c * c - a * a) / (2 * c); const y = Math.sqrt(Math.max(0, b * b - x * x));
  return [[0, 0], [c, 0], [x, y]];
}
function place(tri, w, h, pad = 40) {
  const xs = tri.map((p) => p[0]); const ys = tri.map((p) => p[1]);
  const minx = Math.min(...xs); const maxx = Math.max(...xs); const miny = Math.min(...ys); const maxy = Math.max(...ys);
  const k = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * k) / 2; const oy = (h - (maxy - miny) * k) / 2;
  return tri.map(([x, y]) => [ox + (x - minx) * k, h - oy - (y - miny) * k]);
}
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function clock(cx, cy, R, h, m) {
  let g = circle(cx, cy, R, { fill: C.bg, width: 3 });
  for (let i = 0; i < 60; i += 1) { const a = (i * 6 - 90) * Math.PI / 180; const big = i % 5 === 0; g += line(cx + (R - (big ? 12 : 6)) * Math.cos(a), cy + (R - (big ? 12 : 6)) * Math.sin(a), cx + (R - 2) * Math.cos(a), cy + (R - 2) * Math.sin(a), { width: big ? 2.4 : 1, stroke: big ? C.ink : C.muted }); }
  for (let n = 1; n <= 12; n += 1) { const a = (n * 30 - 90) * Math.PI / 180; g += text(cx + (R - 28) * Math.cos(a), cy + (R - 28) * Math.sin(a) + 1, n, { size: 17 }); }
  const ha = ((h % 12) * 30 + m / 2 - 90) * Math.PI / 180; const ma = (m * 6 - 90) * Math.PI / 180;
  return g + line(cx, cy, cx + R * 0.4 * Math.cos(ha), cy + R * 0.4 * Math.sin(ha), { width: 6 }) + line(cx, cy, cx + R * 0.6 * Math.cos(ma), cy + R * 0.6 * Math.sin(ma), { width: 3.5, stroke: C.accent }) + dot([cx, cy], C.ink, 5);
}
function grid(x0, y0, cols, rows, cell, stroke = C.ink) {
  let g = '';
  for (let i = 0; i <= cols; i += 1) g += line(x0 + i * cell, y0, x0 + i * cell, y0 + rows * cell, { stroke, width: 1.6 });
  for (let j = 0; j <= rows; j += 1) g += line(x0, y0 + j * cell, x0 + cols * cell, y0 + j * cell, { stroke, width: 1.6 });
  return g;
}
const flag = (p) => line(p[0], p[1], p[0], p[1] - 22, { width: 2 }) + poly([[p[0], p[1] - 22], [p[0] + 14, p[1] - 17], [p[0], p[1] - 12]], { fill: C.red, stroke: C.red, width: 1 });

const F = {};
const A = {};
const def = (id, es, en, fn) => { F[id] = fn; A[id] = { es, en }; };

// ---------- 1.º año ----------
def('ol-s1-014', 'Un rectángulo con un lado de 6 cm; el otro lado tiene un signo de interrogación.', 'A rectangle with one side of 6 cm; the other side has a question mark.', () => {
  const r = [[50, 40], [290, 40], [290, 136], [50, 136]];
  return frame(340, 190, poly(r, { fill: C.soft }) + text(170, 160, '?') + text(318, 88, '6 cm', { size: 16 }));
});
def('ol-s1-015', 'Un triángulo con sus ángulos marcados 2x, 3x y 4x.', 'A triangle with its angles marked 2x, 3x and 4x.', () => {
  const deg = Math.PI / 180; const ac = Math.sin(60 * deg) / Math.sin(80 * deg);
  const P = place([[0, 0], [1, 0], [ac * Math.cos(40 * deg), ac * Math.sin(40 * deg)]], 380, 230);
  return frame(380, 230, poly(P, { fill: C.soft }) + angle(P[0], P[1], P[2], '2x') + angle(P[1], P[2], P[0], '3x') + angle(P[2], P[0], P[1], '4x', { r: 22, lr: 42 }));
});
def('ol-s1-016', 'Un cuadrado de 10 cm de lado cortado en 4 rectángulos iguales por líneas punteadas paralelas.', 'A 10 cm square cut into 4 equal rectangles by parallel dashed lines.', () => {
  const s = 180; const x = 70; const y = 30; let g = poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: C.soft });
  for (let i = 1; i < 4; i += 1) g += line(x + (s / 4) * i, y, x + (s / 4) * i, y + s, { stroke: C.accent, dash: '7 6' });
  return frame(320, 250, g + text(x + s / 2, y + s + 22, '10 cm'));
});
def('ol-s1-033', 'Un rectángulo de 10 cm por 6 cm y, al lado, un cuadrado con el mismo perímetro, de lado desconocido.', 'A 10 cm by 6 cm rectangle and, beside it, a square with the same perimeter and an unknown side.', () => {
  const k = 15; let g = poly([[40, 40], [40 + 10 * k, 40], [40 + 10 * k, 40 + 6 * k], [40, 40 + 6 * k]], { fill: C.soft });
  g += text(40 + 5 * k, 40 + 6 * k + 20, '10 cm', { size: 16 }) + text(40 + 10 * k + 30, 40 + 3 * k, '6 cm', { size: 16 });
  g += poly([[300, 32], [300 + 8 * k, 32], [300 + 8 * k, 32 + 8 * k], [300, 32 + 8 * k]], { fill: C.fill, stroke: C.accent }) + text(300 + 4 * k, 32 + 8 * k + 20, '?');
  return frame(460, 200, g);
});
def('ol-s1-034', 'Un reloj de agujas que marca las 3:30.', 'An analog clock showing 3:30.', () => frame(250, 250, clock(125, 125, 105, 3, 30)));
def('ol-s1-035', 'Un triángulo ABC con el ángulo A de 50°; las bisectrices de B y de C se cortan en I, y el ángulo BIC tiene un signo de interrogación.', 'A triangle ABC with angle A of 50°; the bisectors from B and C meet at I, and angle BIC has a question mark.', () => {
  const Pa = [190, 40]; const Pb = [50, 220]; const Pc = [340, 220];
  const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); const a = len(Pb, Pc); const b = len(Pa, Pc); const c = len(Pa, Pb);
  const I = [(a * Pa[0] + b * Pb[0] + c * Pc[0]) / (a + b + c), (a * Pa[1] + b * Pb[1] + c * Pc[1]) / (a + b + c)];
  let g = poly([Pa, Pb, Pc], { fill: C.soft }) + seg(Pb, I, { stroke: C.accent, dash: '6 5' }) + seg(Pc, I, { stroke: C.accent, dash: '6 5' });
  g += angle(Pa, Pb, Pc, '50°', { r: 24, lr: 44 }) + angle(I, Pb, Pc, '?', { r: 20, lr: 34, stroke: C.red }) + dot(I);
  return frame(390, 260, g + v('A', Pa, 0, -16) + v('B', Pb, -14, 8) + v('C', Pc, 14, 8) + v('I', I, 0, -16));
});

// 1.º año, part 2 (problems 41–60): the figure is the data.
def('ol-s1-041', 'Una cuadrícula de 5 por 5 con una escalera sombreada: la primera columna tiene 1 casilla sombreada abajo, la segunda 2, la tercera 3, la cuarta 4 y la quinta 5.', 'A 5 by 5 grid with a shaded staircase: the first column has 1 shaded square at the bottom, the second 2, the third 3, the fourth 4 and the fifth 5.', () => {
  const k = 36; const x0 = 70; const y0 = 22; let g = '';
  for (let c = 0; c < 5; c += 1) for (let r = 0; r <= c; r += 1) g += `<rect x="${x0 + c * k}" y="${y0 + (4 - r) * k}" width="${k}" height="${k}" fill="${C.fill}"/>`;
  return frame(320, 226, g + grid(x0, y0, 5, 5, k));
});
def('ol-s1-042', 'Una escalera hecha de 10 cuadrados iguales de 2 cm de lado: filas de 4, 3, 2 y 1 cuadrados de abajo hacia arriba, alineadas a la izquierda.', 'A staircase made of 10 equal squares with 2 cm sides: rows of 4, 3, 2 and 1 squares from bottom to top, lined up on the left.', () => {
  const k = 42; const x0 = 70; const yb = 214; let g = '';
  [4, 3, 2, 1].forEach((len, row) => { for (let c = 0; c < len; c += 1) g += `<rect x="${x0 + c * k}" y="${yb - (row + 1) * k}" width="${k}" height="${k}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2"/>`; });
  return frame(320, 250, g + text(x0 + k / 2, yb + 20, '2 cm', { size: 15 }));
});
def('ol-s1-043', 'Una cuadrícula de 3 cuadritos de ancho y 2 de alto.', 'A grid 3 squares wide and 2 squares high.', () => frame(280, 170, `<rect x="50" y="25" width="180" height="120" fill="${C.soft}"/>` + grid(50, 25, 3, 2, 60)));
def('ol-s1-044', 'Un triángulo con 3 segmentos que salen del vértice de arriba hasta la base y la dividen en 4 partes.', 'A triangle with 3 segments from the top vertex down to the base, splitting it into 4 parts.', () => {
  const T = [200, 30]; const xs = [40, 115, 190, 285, 360]; let g = poly([T, [40, 210], [360, 210]], { fill: C.soft });
  for (const x of xs.slice(1, 4)) g += seg(T, [x, 210], { width: 2 });
  return frame(400, 240, g);
});
def('ol-s1-045', 'Dos balanzas en equilibrio. En la primera, 2 círculos pesan lo mismo que 3 cuadrados. En la segunda, 1 cuadrado pesa lo mismo que 2 triángulos.', 'Two balanced scales. On the first, 2 circles weigh the same as 3 squares. On the second, 1 square weighs the same as 2 triangles.', () => {
  const ball = (x, y) => circle(x, y - 14, 14, { fill: C.fill, stroke: C.accent, width: 2.2 });
  const sq = (x, y) => `<rect x="${x - 13}" y="${y - 26}" width="26" height="26" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="2.2"/>`;
  const tri = (x, y) => poly([[x - 14, y], [x + 14, y], [x, y - 25]], { fill: '#f6dcdf', stroke: C.red, width: 2.2 });
  const scale = (cx, left, right) => {
    const y = 110; let g = poly([[cx, y + 2], [cx - 18, y + 46], [cx + 18, y + 46]], { fill: '#d6dbe1', stroke: C.ink, width: 2 }) + line(cx - 105, y, cx + 105, y, { width: 4 });
    left.forEach((f, i) => { g += f(cx - 60 + (i - (left.length - 1) / 2) * 32, y - 2); });
    right.forEach((f, i) => { g += f(cx + 60 + (i - (right.length - 1) / 2) * 32, y - 2); });
    return g;
  };
  return frame(520, 190, scale(135, [ball, ball], [sq, sq, sq]) + scale(385, [sq], [tri, tri]));
});
def('ol-s1-046', 'Un triángulo con 6 círculos vacíos: uno en cada vértice y uno en el medio de cada lado.', 'A triangle with 6 empty circles: one at each vertex and one in the middle of each side.', () => {
  const V = [[150, 40], [40, 225], [260, 225]]; let g = poly(V, { stroke: C.muted, width: 2 });
  const spots = [...V, lerp(V[0], V[1], 0.5), lerp(V[1], V[2], 0.5), lerp(V[2], V[0], 0.5)];
  for (const p of spots) g += circle(p[0], p[1], 22, { fill: C.bg, stroke: C.accent, width: 2.4 });
  return frame(300, 262, g);
});
def('ol-s1-047', 'Una recta numérica con marcas a la misma distancia. Debajo de una marca dice 2 y, cinco marcas más a la derecha, dice 3. Una flecha señala la tercera marca a la derecha del 3.', 'A number line with equally spaced marks. Under one mark it says 2 and, five marks further right, it says 3. An arrow points at the third mark to the right of the 3.', () => {
  const x = (i) => 60 + 40 * i; let g = line(36, 80, 484, 80, { width: 2.4 }) + poly([[492, 80], [480, 74], [480, 86]], { fill: C.ink, width: 1 });
  for (let i = 0; i <= 10; i += 1) g += line(x(i), 70, x(i), 90, { width: i % 5 === 0 ? 2.6 : 1.8 });
  g += text(x(0), 108, '2', { size: 20 }) + text(x(5), 108, '3', { size: 20 });
  g += line(x(8), 22, x(8), 60, { stroke: C.red, width: 3 }) + poly([[x(8), 68], [x(8) - 8, 54], [x(8) + 8, 54]], { fill: C.red, stroke: C.red, width: 1 });
  return frame(520, 130, g);
});
def('ol-s1-048', 'Tres figuras hechas de cuadrados en forma de cruz: la figura 1 es un solo cuadrado; la figura 2 tiene 5 cuadrados (uno en el centro y uno en cada brazo); la figura 3 tiene 9 (brazos de 2 cuadrados).', 'Three cross-shaped figures made of squares: figure 1 is a single square; figure 2 has 5 squares (one in the center and one on each arm); figure 3 has 9 (arms of 2 squares).', () => {
  const k = 20; let g = '';
  const cross = (cx, cy, n) => { const cells = [[0, 0]]; for (let a = 1; a < n; a += 1) cells.push([a, 0], [-a, 0], [0, a], [0, -a]); return cells.map(([i, j]) => `<rect x="${cx + i * k - k / 2}" y="${cy + j * k - k / 2}" width="${k}" height="${k}" fill="${C.fill}" stroke="${C.ink}" stroke-width="1.8"/>`).join(''); };
  [[70, 1], [195, 2], [340, 3]].forEach(([cx, n]) => { g += cross(cx, 82, n) + text(cx, 160, n, { size: 17, fill: C.muted }); });
  return frame(430, 185, g);
});
def('ol-s1-049', 'Un rectángulo dividido por una línea horizontal y una vertical en 4 rectángulos. Sus áreas son 12 arriba a la izquierda, 18 arriba a la derecha, 24 abajo a la izquierda, y la de abajo a la derecha tiene un signo de interrogación.', 'A rectangle split by one horizontal and one vertical line into 4 rectangles. Their areas are 12 top left, 18 top right, 24 bottom left, and the bottom right one has a question mark.', () => {
  const x0 = 50; const y0 = 26; const w1 = 116; const w2 = 174; const h1 = 70; const h2 = 116;
  let g = poly([[x0, y0], [x0 + w1 + w2, y0], [x0 + w1 + w2, y0 + h1 + h2], [x0, y0 + h1 + h2]], { fill: C.soft });
  g += line(x0 + w1, y0, x0 + w1, y0 + h1 + h2) + line(x0, y0 + h1, x0 + w1 + w2, y0 + h1);
  g += text(x0 + w1 / 2, y0 + h1 / 2, '12', { size: 22 }) + text(x0 + w1 + w2 / 2, y0 + h1 / 2, '18', { size: 22 }) + text(x0 + w1 / 2, y0 + h1 + h2 / 2, '24', { size: 22 }) + text(x0 + w1 + w2 / 2, y0 + h1 + h2 / 2, '?', { size: 24, fill: C.red });
  return frame(390, 240, g);
});
def('ol-s1-050', 'Tres dibujos unidos por flechas: una hoja cuadrada con una línea punteada vertical en el medio; la hoja doblada por esa línea, ahora un rectángulo, con una línea punteada horizontal en el medio; y la hoja doblada otra vez, ahora un cuadrado pequeño, con un agujero.', 'Three drawings joined by arrows: a square sheet with a dashed vertical line through the middle; the sheet folded along that line, now a rectangle, with a dashed horizontal line through the middle; and the sheet folded again, now a small square, with a hole in it.', () => {
  const s = 110; const y = 30; let g = '';
  g += `<rect x="30" y="${y}" width="${s}" height="${s}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.2"/>` + line(30 + s / 2, y, 30 + s / 2, y + s, { stroke: C.accent, dash: '7 6' });
  g += text(170, y + s / 2, '→', { size: 28, fill: C.muted });
  g += `<rect x="200" y="${y}" width="${s / 2}" height="${s}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.2"/>` + line(200, y + s / 2, 200 + s / 2, y + s / 2, { stroke: C.accent, dash: '7 6' });
  g += text(290, y + s / 2, '→', { size: 28, fill: C.muted });
  g += `<rect x="322" y="${y + s / 2}" width="${s / 2}" height="${s / 2}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.2"/>` + circle(322 + 20, y + s / 2 + 20, 7, { fill: C.ink, stroke: C.ink, width: 1 });
  return frame(410, 170, g);
});
def('ol-s1-051', 'El desarrollo plano de un cubo: una fila de cuatro cuadrados con los números 1, 2, 3 y 4, de izquierda a derecha; encima del 2 hay un cuadrado con el 5 y debajo del 2, uno con el 6.', 'The flat net of a cube: a row of four squares numbered 1, 2, 3 and 4 from left to right; above the 2 there is a square with 5 and below the 2, one with 6.', () => {
  const k = 56; const x0 = 38; const y0 = 20; let g = '';
  const cell = (c, r, n) => `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.2"/>` + text(x0 + c * k + k / 2, y0 + r * k + k / 2 + 1, n, { size: 24, weight: 700 });
  return frame(300, 210, cell(0, 1, 1) + cell(1, 1, 2) + cell(2, 1, 3) + cell(3, 1, 4) + cell(1, 0, 5) + cell(1, 2, 6));
});
def('ol-s1-052', 'Dos rectas paralelas horizontales y una línea quebrada entre ellas. Arriba, la línea forma un ángulo de 40° con la recta superior; abajo, un ángulo de 65° con la recta inferior; el ángulo del quiebre, que apunta hacia la derecha, es x.', 'Two horizontal parallel lines and a bent line between them. At the top, the bent line makes a 40° angle with the upper line; at the bottom, a 65° angle with the lower line; the angle at the bend, which points to the right, is x.', () => {
  const d = Math.PI / 180; const yt = 50; const yb = 210; const P = [100, yt];
  const Q = [P[0] + ((yb - yt) / 2 / Math.sin(40 * d)) * Math.cos(40 * d), (yt + yb) / 2];
  const R = [Q[0] - ((yb - yt) / 2 / Math.sin(65 * d)) * Math.cos(65 * d), yb];
  const arrow = (x, y) => `<polyline points="${pts([[x - 6, y - 6], [x + 2, y], [x - 6, y + 6]])}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  let g = line(30, yt, 410, yt, { width: 2.4 }) + line(30, yb, 410, yb, { width: 2.4 }) + arrow(370, yt) + arrow(370, yb);
  g += seg(P, Q, { stroke: C.accent, width: 2.6 }) + seg(Q, R, { stroke: C.accent, width: 2.6 }) + dot(P) + dot(Q) + dot(R);
  g += angle(P, [P[0] + 60, yt], Q, '40°', { r: 30, lr: 54, size: 15 }) + angle(R, [R[0] + 60, yb], Q, '65°', { r: 26, lr: 50, size: 15 }) + angle(Q, P, R, 'x', { r: 24, lr: 42, size: 18, stroke: C.red });
  return frame(440, 250, g);
});
def('ol-s1-053', 'Una cuadrícula de 4 cuadritos de ancho y 2 de alto.', 'A grid 4 squares wide and 2 squares high.', () => frame(310, 170, `<rect x="43" y="29" width="224" height="112" fill="${C.soft}"/>` + grid(43, 29, 4, 2, 56)));
def('ol-s1-054', 'Una cuadrícula de 3 por 3 con tres casillas llenas: un 1 en la esquina de arriba a la izquierda, un 3 justo debajo de ese 1, y un 1 en la esquina de abajo a la derecha.', 'A 3 by 3 grid with three squares filled in: a 1 in the top-left corner, a 3 right below that 1, and a 1 in the bottom-right corner.', () => {
  const k = 62; const x0 = 27; const y0 = 22; const at = (c, r, n) => text(x0 + c * k + k / 2, y0 + r * k + k / 2 + 1, n, { size: 26, weight: 700 });
  return frame(240, 230, grid(x0, y0, 3, 3, k) + at(0, 0, 1) + at(0, 1, 3) + at(2, 2, 1));
});
def('ol-s1-055', 'Dos ruedas dentadas engranadas: la grande tiene 18 dientes y la pequeña tiene 12.', 'Two meshing gears: the large one has 18 teeth and the small one has 12.', () => {
  const gear = (cx, cy, R, n, rot, fill) => {
    const P = [];
    for (let i = 0; i < n; i += 1) {
      const a = rot + (i * 2 * Math.PI) / n; const w = Math.PI / n;
      for (const [da, rr] of [[-w * 0.5, R - 7], [-w * 0.3, R + 8], [w * 0.3, R + 8], [w * 0.5, R - 7]]) P.push([cx + rr * Math.cos(a + da), cy + rr * Math.sin(a + da)]);
    }
    return poly(P, { fill, width: 2 }) + circle(cx, cy, 10, { fill: C.bg, width: 2 });
  };
  const R1 = 78; const R2 = 52; const c1 = [140, 120]; const c2 = [140 + R1 + R2 + 9, 120];
  return frame(400, 240, gear(c1[0], c1[1], R1, 18, 0, C.soft) + gear(c2[0], c2[1], R2, 12, Math.PI + Math.PI / 12, C.fill) + text(c1[0], c1[1] + 34, '18', { size: 20, weight: 700 }) + text(c2[0], c2[1] + 28, '12', { size: 18, weight: 700 }));
});
def('ol-s1-056', 'Una pirámide de ladrillos con 4 filas. La fila de abajo tiene 2, x, 3 y 1; las dos filas del medio están vacías; el ladrillo de arriba tiene 39.', 'A brick pyramid with 4 rows. The bottom row has 2, x, 3 and 1; the two middle rows are empty; the top brick has 39.', () => {
  const w = 76; const h = 40; const cx = 210; const yb = 190; let g = '';
  const rows = [['2', 'x', '3', '1'], ['', '', ''], ['', ''], ['39']];
  rows.forEach((row, r) => row.forEach((s, i) => {
    const x = cx - (row.length * w) / 2 + i * w; const y = yb - (r + 1) * h;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${s ? C.soft : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + (s ? text(x + w / 2, y + h / 2 + 1, s, { size: 20, italic: s === 'x', fill: s === 'x' ? C.red : C.ink }) : '');
  }));
  return frame(420, 215, g);
});
def('ol-s1-057', 'Las 4 primeras filas de una figura en escalera: la fila 1 tiene 1 casilla, la fila 2 tiene 2, la fila 3 tiene 3 y la fila 4 tiene 4. En cada fila las casillas se alternan negra, blanca, negra… empezando por la izquierda.', 'The first 4 rows of a staircase figure: row 1 has 1 square, row 2 has 2, row 3 has 3 and row 4 has 4. In each row the squares alternate black, white, black… starting from the left.', () => {
  const k = 36; const x0 = 52; const y0 = 20; let g = '';
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c <= r; c += 1) g += `<rect x="${x0 + c * k}" y="${y0 + r * k}" width="${k}" height="${k}" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + (c % 2 === 0 ? `<rect x="${x0 + c * k + 4}" y="${y0 + r * k + 4}" width="${k - 8}" height="${k - 8}" fill="${C.ink}"/>` : '');
    g += text(x0 - 22, y0 + r * k + k / 2 + 1, r + 1, { size: 15, fill: C.muted });
  }
  return frame(230, 185, g);
});
def('ol-s1-058', 'Un gráfico de barras de los goles en 5 partidos: 3 en el partido 1, 5 en el 2, 2 en el 3, 6 en el 4 y 4 en el 5.', 'A bar chart of the goals in 5 matches: 3 in match 1, 5 in match 2, 2 in match 3, 6 in match 4 and 4 in match 5.', () => {
  const u = 28; const ox = 60; const oy = 210; let g = '';
  for (let n = 0; n <= 6; n += 1) g += line(ox, oy - n * u, ox + 290, oy - n * u, { stroke: n ? C.grid : C.ink, width: n ? 1.4 : 2.2 }) + text(ox - 16, oy - n * u + 1, n, { size: 14, fill: C.muted });
  [3, 5, 2, 6, 4].forEach((v0, i) => { const x = ox + 22 + i * 54; g += `<rect x="${x}" y="${oy - v0 * u}" width="34" height="${v0 * u}" fill="${C.fill}" stroke="${C.accent}" stroke-width="2"/>` + text(x + 17, oy + 18, i + 1, { size: 15 }); });
  return frame(380, 245, g + line(ox, oy, ox, oy - 6.4 * u, { width: 2.2 }));
});
def('ol-s1-059', 'Un mapa con cuatro pueblos A, B, C y D unidos por caminos: A–B mide 4 km, A–C 3 km, B–C 2 km, B–D 6 km y C–D 8 km.', 'A map with four towns A, B, C and D joined by roads: A–B is 4 km, A–C 3 km, B–C 2 km, B–D 6 km and C–D 8 km.', () => {
  const N = { A: [56, 130], B: [205, 42], C: [205, 218], D: [354, 130] };
  let g = '';
  for (const [a, b, km, dx, dy] of [['A', 'B', 4, -16, -10], ['A', 'C', 3, -16, 10], ['B', 'C', 2, 16, 0], ['B', 'D', 6, 16, -10], ['C', 'D', 8, 16, 10]]) {
    g += seg(N[a], N[b], { width: 2.4, stroke: C.muted });
    const m = lerp(N[a], N[b], 0.5); g += text(m[0] + dx, m[1] + dy, km, { size: 17, weight: 700, fill: C.accent });
  }
  for (const [k, p] of Object.entries(N)) g += circle(p[0], p[1], 18, { fill: C.soft, width: 2.2 }) + text(p[0], p[1] + 1, k, { size: 17, weight: 700 });
  return frame(410, 260, g);
});
def('ol-s1-060', 'Una cuadrícula de 4 por 4 cuadritos con un triángulo cuyos vértices están en puntos de la cuadrícula: uno en la esquina de abajo a la izquierda, otro 4 cuadritos a la derecha y 1 hacia arriba, y otro 1 a la derecha y 4 hacia arriba.', 'A 4 by 4 grid of small squares with a triangle whose vertices are on grid points: one at the bottom-left corner, another 4 squares right and 1 up, and another 1 right and 4 up.', () => {
  const k = 50; const ox = 60; const oy = 230; const P = (x, y) => [ox + x * k, oy - y * k];
  return frame(320, 260, grid(ox, oy - 4 * k, 4, 4, k, C.grid) + poly([P(0, 0), P(4, 1), P(1, 4)], { fill: 'rgba(0,90,141,0.18)', stroke: C.accent, width: 2.6 }) + dot(P(0, 0), C.accent, 5) + dot(P(4, 1), C.accent, 5) + dot(P(1, 4), C.accent, 5));
});

// ---------- 2.º año ----------
def('ol-s2-015', 'Un triángulo rectángulo con catetos de 6 cm y 8 cm.', 'A right triangle with legs of 6 cm and 8 cm.', () => {
  const k = 26; const Pa = [60, 200]; const Pb = [60 + 8 * k, 200]; const Pc = [60, 200 - 6 * k];
  return frame(340, 240, poly([Pa, Pb, Pc], { fill: C.soft }) + right(Pa, Pb, Pc) + text((Pa[0] + Pb[0]) / 2, 222, '8 cm', { size: 16 }) + text(30, 200 - 3 * k, '6 cm', { size: 16 }));
});
def('ol-s2-018', 'Un rombo con sus diagonales de 10 cm y 24 cm, que se cortan en ángulo recto.', 'A rhombus with diagonals of 10 cm and 24 cm, crossing at a right angle.', () => {
  const cx = 200; const cy = 120; const hx = 156; const hy = 65; const Q = [[cx - hx, cy], [cx, cy - hy], [cx + hx, cy], [cx, cy + hy]];
  let g = poly(Q, { fill: C.soft }) + line(cx - hx, cy, cx + hx, cy, { stroke: C.accent, dash: '7 6' }) + line(cx, cy - hy, cx, cy + hy, { stroke: C.accent, dash: '7 6' }) + right([cx, cy], [cx + 30, cy], [cx, cy - 30], 11);
  return frame(400, 240, g + text(cx + 78, cy + 16, '24', { size: 16, fill: C.accent }) + text(cx - 18, cy - 34, '10', { size: 16, fill: C.accent }));
});
def('ol-s2-020', 'Una circunferencia con 6 puntos marcados.', 'A circle with 6 points marked on it.', () => {
  let g = circle(140, 125, 95, { width: 2.2 });
  for (let i = 0; i < 6; i += 1) { const a = (i * 60 + 15) * Math.PI / 180; g += dot([140 + 95 * Math.cos(a), 125 + 95 * Math.sin(a)], C.accent, 6); }
  return frame(280, 250, g);
});
def('ol-s2-021', 'Una cuadrícula de 4 cuadritos de ancho y 2 de alto; la hormiga sale de la esquina de abajo a la izquierda y llega a la de arriba a la derecha.', 'A grid 4 squares wide and 2 high; the ant starts at the bottom-left corner and ends at the top-right one.', () => {
  const x = 50; const y = 50; const c = 60;
  return frame(360, 200, grid(x, y, 4, 2, c) + dot([x, y + 2 * c], C.red, 7) + flag([x + 4 * c, y]) + dot([x + 4 * c, y], C.ink, 5));
});
def('ol-s2-025', 'Los números impares en filas que crecen: 1; 3 y 5; 7, 9 y 11; 13, 15, 17 y 19; y así sigue.', 'The odd numbers in growing rows: 1; 3 and 5; 7, 9 and 11; 13, 15, 17 and 19; and so on.', () => {
  const rows = [['1'], ['3', '5'], ['7', '9', '11'], ['13', '15', '17', '19']]; let g = '';
  rows.forEach((r, i) => r.forEach((n, j) => { const x = 180 + (j - (r.length - 1) / 2) * 56; const y = 34 + i * 46; g += circle(x, y, 20, { fill: C.soft, stroke: C.accent, width: 1.8 }) + text(x, y + 1, n, { size: 16 }); }));
  return frame(360, 250, g + text(180, 222, '⋮', { size: 24, fill: C.muted }));
});
def('ol-s2-032', 'Un triángulo isósceles con los dos lados iguales marcados y un ángulo de 40° entre ellos; los otros dos ángulos tienen un signo de interrogación.', 'An isosceles triangle with the two equal sides marked and a 40° angle between them; the other two angles have a question mark.', () => {
  const Pa = [190, 30]; const h = 190; const half = h * Math.tan(20 * Math.PI / 180); const Pb = [190 - half, 30 + h]; const Pc = [190 + half, 30 + h];
  return frame(380, 250, poly([Pa, Pb, Pc], { fill: C.soft }) + tick(Pa, Pb) + tick(Pa, Pc) + angle(Pa, Pb, Pc, '40°', { r: 34, lr: 54 }) + angle(Pb, Pc, Pa, '?', { r: 22, lr: 40 }) + angle(Pc, Pa, Pb, '?', { r: 22, lr: 40 }));
});
def('ol-s2-033', 'Un cuadrado de 50 cm² de área con su diagonal punteada, marcada con un signo de interrogación.', 'A square with an area of 50 cm² and its dashed diagonal, marked with a question mark.', () => {
  const s = 170; const x = 80; const y = 30;
  return frame(330, 240, poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: C.soft }) + line(x, y + s, x + s, y, { stroke: C.accent, dash: '7 6' }) + text(x + s * 0.68, y + s * 0.62, '?', { fill: C.accent }) + text(x + s * 0.3, y + s * 0.3, '50 cm²', { size: 16, fill: C.muted }));
});
def('ol-s2-034', 'Un triángulo ABC con D sobre el lado BC; BD, AD y AC están marcados como iguales, el ángulo DAC mide 20° y el ángulo ABC tiene un signo de interrogación.', 'A triangle ABC with D on side BC; BD, AD and AC are marked as equal, angle DAC is 20° and angle ABC has a question mark.', () => {
  const deg = Math.PI / 180; const D0 = [1, 0]; const A0 = [1 + Math.cos(80 * deg), Math.sin(80 * deg)]; const C0 = [1 + 2 * Math.cos(80 * deg), 0];
  const [Pb, Pd, Pa, Pc] = place([[0, 0], D0, A0, C0], 420, 250, 44);
  let g = poly([Pa, Pb, Pc], { fill: C.soft }) + seg(Pa, Pd) + tick(Pb, Pd) + tick(Pa, Pd) + tick(Pa, Pc);
  g += angle(Pb, Pc, Pa, '?', { r: 34, lr: 54, stroke: C.red }) + angle(Pa, Pd, Pc, '', { r: 40 }) + text(Pa[0] + 34, Pa[1] + 52, '20°', { size: 16, fill: C.accent }) + dot(Pd);
  return frame(420, 250, g + v('A', Pa, 0, -16) + v('B', Pb, -14, 8) + v('C', Pc, 14, 8) + v('D', Pd, 0, 20));
});

// ---------- 3.er año ----------
def('ol-s3-011', 'Un poste de 6 m con una sombra de 4 m y, al lado, un árbol con una sombra de 10 m; la altura del árbol tiene un signo de interrogación.', 'A 6 m pole with a 4 m shadow and, beside it, a tree with a 10 m shadow; the tree\'s height has a question mark.', () => {
  const k = 12; const gy = 250; let g = line(20, gy, 460, gy, { stroke: C.muted, width: 2 });
  const px = 60; g += line(px, gy, px, gy - 6 * k, { width: 5 }) + poly([[px, gy - 6 * k], [px, gy], [px + 4 * k, gy]], { fill: 'rgba(100,116,139,0.15)', stroke: C.muted, width: 1.4, dash: '5 4' });
  g += text(px - 22, gy - 3 * k, '6 m', { size: 15 }) + text(px + 2 * k, gy + 18, '4 m', { size: 15 });
  const tx = 240; g += line(tx, gy, tx, gy - 15 * k, { width: 6, stroke: '#8a6d3b' }) + circle(tx, gy - 15 * k - 10, 30, { fill: C.greenSoft, stroke: C.green }) + poly([[tx, gy - 15 * k], [tx, gy], [tx + 10 * k, gy]], { fill: 'rgba(100,116,139,0.15)', stroke: C.muted, width: 1.4, dash: '5 4' });
  return frame(480, 280, g + text(tx - 20, gy - 7 * k, '?') + text(tx + 5 * k, gy + 18, '10 m', { size: 15 }));
});
def('ol-s3-012', 'Un cubo.', 'A cube.', () => frame(280, 270, box(iso(140, 120, 56), 2, 2, 2)));
def('ol-s3-013', 'Un círculo de radio 13 con una cuerda de 24; la distancia del centro a la cuerda está punteada y tiene un signo de interrogación.', 'A circle of radius 13 with a chord of 24; the distance from the center to the chord is dashed and has a question mark.', () => {
  const cx = 160; const cy = 140; const R = 110; const d = R * 5 / 13; const half = R * 12 / 13;
  const P = [cx - half, cy + d]; const Q = [cx + half, cy + d]; const M = [cx, cy + d];
  let g = circle(cx, cy, R, { width: 2.2 }) + seg(P, Q, { width: 2.4 }) + seg([cx, cy], Q, { stroke: C.accent }) + seg([cx, cy], M, { stroke: C.red, dash: '6 5' }) + right(M, Q, [cx, cy], 11) + dot([cx, cy]);
  return frame(320, 280, g + side([cx, cy], Q, '13', 16, { fill: C.accent, size: 16 }) + text(cx, cy + d + 22, '24', { size: 16 }) + text(cx - 14, cy + d / 2, '?', { fill: C.red }));
});
def('ol-s3-014', 'Un cuadrado ABCD de 12 cm de lado; M es el punto medio de BC, N el de CD, y el triángulo AMN está sombreado.', 'A square ABCD with 12 cm sides; M is the midpoint of BC, N that of CD, and triangle AMN is shaded.', () => {
  const s = 190; const x = 70; const y = 30; const Pa = [x, y + s]; const Pb = [x + s, y + s]; const Pc = [x + s, y]; const Pd = [x, y];
  const M = lerp(Pb, Pc, 0.5); const N = lerp(Pc, Pd, 0.5);
  let g = poly([Pa, Pb, Pc, Pd], {}) + poly([Pa, M, N], { fill: C.fill, stroke: C.accent }) + dot(M) + dot(N);
  return frame(340, 260, g + v('A', Pa, -14, 10) + v('B', Pb, 14, 10) + v('C', Pc, 14, -8) + v('D', Pd, -14, -8) + v('M', M, 16, 0) + v('N', N, 0, -16) + text(x + s / 2, y + s + 22, '12 cm', { size: 16 }));
});
def('ol-s3-015', 'Un trapecio isósceles con bases de 10 cm y 22 cm y lados no paralelos de 10 cm.', 'An isosceles trapezoid with bases of 10 cm and 22 cm and non-parallel sides of 10 cm.', () => {
  const k = 13; const y1 = 200; const y0 = 200 - 8 * k; const x = 50;
  const Q = [[x, y1], [x + 22 * k, y1], [x + 16 * k, y0], [x + 6 * k, y0]];
  return frame(390, 240, poly(Q, { fill: C.soft }) + tick(Q[0], Q[3]) + tick(Q[1], Q[2]) + text(x + 11 * k, y1 + 20, '22 cm', { size: 16 }) + text(x + 11 * k, y0 - 16, '10 cm', { size: 16 }) + side(Q[0], Q[3], '10 cm', 24, { size: 15 }));
});
def('ol-s3-024', 'Los primeros números triangulares hechos con puntos: 1, 3, 6 y 10 puntos.', 'The first triangular numbers made of dots: 1, 3, 6 and 10 dots.', () => {
  let g = ''; const base = 190; let x0 = 40;
  [1, 2, 3, 4].forEach((n) => { for (let r = 0; r < n; r += 1) for (let c = 0; c <= r; c += 1) g += dot([x0 + (n - 1) * 13 + (c - r / 2) * 26, base - (n - 1 - r) * 24 - 10], C.accent, 6); g += text(x0 + (n - 1) * 13, base + 22, n * (n + 1) / 2, { size: 16, fill: C.muted }); x0 += n * 26 + 40; });
  return frame(420, 240, g);
});
def('ol-s3-031', 'Un triángulo con lados de 7 cm, 24 cm y 25 cm.', 'A triangle with sides of 7 cm, 24 cm and 25 cm.', () => {
  const P = place(triFromSides(24, 7, 25), 400, 230, 44);
  return frame(400, 230, poly(P, { fill: C.soft }) + side(P[0], P[1], '24 cm', -20, { size: 15 }) + side(P[0], P[2], '7 cm', 22, { size: 15 }) + side(P[2], P[1], '25 cm', 20, { size: 15 }));
});
def('ol-s3-032', 'Un vaso cilíndrico de radio 3 con agua hasta 10, y otro cilindro de radio 6 donde se vierte el agua; la nueva altura tiene un signo de interrogación.', 'A cylindrical glass of radius 3 with water up to 10, and another cylinder of radius 6 where the water is poured; the new height has a question mark.', () => {
  let g = cylinder(100, 50, 36, 10, 160) + `<rect x="64" y="${50 + 40}" width="72" height="120" fill="rgba(47,111,179,0.25)"/>` + text(100, 30, '3', { size: 15, fill: C.accent }) + line(150, 90, 150, 210, { stroke: C.muted }) + text(166, 150, '10', { size: 15 });
  g += cylinder(300, 90, 72, 18, 120) + `<rect x="228" y="180" width="144" height="30" fill="rgba(47,111,179,0.25)"/>` + text(300, 64, '6', { size: 15, fill: C.accent }) + line(386, 180, 386, 210, { stroke: C.muted }) + text(400, 195, '?', { size: 16 });
  return frame(430, 240, g + text(205, 120, '→', { size: 26, fill: C.muted }));
});
def('ol-s3-034', 'Un rectángulo ABCD con un punto P dentro: PA = 3, PB = 4, PC = 5, y PD tiene un signo de interrogación.', 'A rectangle ABCD with a point P inside: PA = 3, PB = 4, PC = 5, and PD has a question mark.', () => {
  const Pa = [50, 210]; const Pb = [330, 210]; const Pc = [330, 40]; const Pd = [50, 40]; const P = [160, 130];
  let g = poly([Pa, Pb, Pc, Pd], { fill: C.soft });
  for (const [Q, s, c] of [[Pa, '3', C.accent], [Pb, '4', C.accent], [Pc, '5', C.accent], [Pd, '?', C.red]]) g += seg(P, Q, { stroke: c, dash: '6 5' }) + text((P[0] + Q[0]) / 2 + 8, (P[1] + Q[1]) / 2 - 8, s, { size: 16, fill: c });
  return frame(380, 250, g + dot(P) + v('P', P, -2, 18) + v('A', Pa, -14, 10) + v('B', Pb, 14, 10) + v('C', Pc, 14, -8) + v('D', Pd, -14, -8));
});
def('ol-s3-036', 'Una fila de 7 sillas vacías.', 'A row of 7 empty chairs.', () => {
  let g = '';
  for (let i = 0; i < 7; i += 1) { const x = 40 + i * 62; g += `<rect x="${x}" y="70" width="44" height="40" rx="6" fill="${C.soft}" stroke="${C.ink}" stroke-width="2"/>` + line(x + 6, 110, x + 6, 140, { width: 2.4 }) + line(x + 38, 110, x + 38, 140, { width: 2.4 }) + `<rect x="${x}" y="40" width="44" height="12" rx="4" fill="${C.fill}" stroke="${C.ink}" stroke-width="2"/>` + line(x + 4, 52, x + 4, 70, { width: 2 }) + line(x + 40, 52, x + 40, 70, { width: 2 }); }
  return frame(480, 170, g);
});
def('ol-s3-039', 'Cuadrados hechos con palillos: 1 cuadrado con 4 palillos, 2 con 7 y 3 con 10.', 'Squares made of sticks: 1 square with 4 sticks, 2 with 7 and 3 with 10.', () => {
  const s = 50; let g = '';
  const stick = (a, b) => { const sh = 6 / s; const p = lerp(a, b, sh); const q = lerp(a, b, 1 - sh); return line(p[0], p[1], q[0], q[1], { stroke: C.wood, width: 6 }) + circle(q[0], q[1], 5, { fill: C.red, stroke: C.red, width: 1 }); };
  const row = (x0, y0, n) => { let h = ''; for (let i = 0; i <= n; i += 1) h += stick([x0 + i * s, y0 + s], [x0 + i * s, y0]); for (let i = 0; i < n; i += 1) h += stick([x0 + i * s, y0], [x0 + (i + 1) * s, y0]) + stick([x0 + i * s, y0 + s], [x0 + (i + 1) * s, y0 + s]); return h; };
  g += row(40, 40, 1) + row(150, 40, 2) + row(310, 40, 3);
  return frame(500, 140, g + text(65, 116, '4', { size: 16, fill: C.muted }) + text(200, 116, '7', { size: 16, fill: C.muted }) + text(385, 116, '10', { size: 16, fill: C.muted }));
});

// ---------- 4.º año ----------
def('ol-s4-011', 'Un triángulo rectángulo con hipotenusa de 10 cm y un ángulo de 30°; el cateto opuesto a ese ángulo tiene un signo de interrogación.', 'A right triangle with a 10 cm hypotenuse and a 30° angle; the leg opposite that angle has a question mark.', () => {
  const Pa = [50, 200]; const Pb = [50 + 260, 200]; const Pc = [310, 200 - 260 * Math.tan(Math.PI / 6)];
  return frame(370, 240, poly([Pa, Pb, Pc], { fill: C.soft }) + right(Pb, Pa, Pc) + angle(Pa, Pb, Pc, '30°', { r: 44, lr: 66 }) + text((Pa[0] + Pc[0]) / 2 - 12, (Pa[1] + Pc[1]) / 2 - 16, '10 cm', { size: 16, fill: C.accent }) + text(Pb[0] + 18, (Pb[1] + Pc[1]) / 2, '?', { fill: C.red }));
});
def('ol-s4-014', 'Un sector circular de radio 12 cm y ángulo de 120° que se enrolla para formar un cono; la altura del cono tiene un signo de interrogación.', 'A circular sector with radius 12 cm and angle 120° that is rolled into a cone; the cone\'s height has a question mark.', () => {
  const cx = 110; const cy = 150; const R = 100; const a1 = -150 * Math.PI / 180; const a2 = -30 * Math.PI / 180;
  const p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)]; const p2 = [cx + R * Math.cos(a2), cy + R * Math.sin(a2)];
  let g = `<path d="M${cx},${cy} L${r2(p1[0])},${r2(p1[1])} A${R} ${R} 0 0 1 ${r2(p2[0])},${r2(p2[1])} Z" fill="${C.fill}" stroke="${C.accent}" stroke-width="2"/>`;
  g += angle([cx, cy], p1, p2, '120°', { r: 22, lr: 40 }) + side([cx, cy], p2, '12', -14, { size: 15 });
  g += text(250, 120, '→', { size: 26, fill: C.muted });
  const qx = 360; const base = 200; const apex = 70; const rx = 40;
  g += `<path d="M${qx - rx},${base} L${qx},${apex} L${qx + rx},${base} A${rx} 11 0 0 1 ${qx - rx},${base}" fill="${C.fill}" stroke="${C.ink}" stroke-width="2.2"/><path d="M${qx - rx},${base} A${rx} 11 0 0 1 ${qx + rx},${base}" fill="none" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="6 5"/>`;
  g += line(qx, apex, qx, base, { stroke: C.red, dash: '6 5' }) + text(qx + 14, (apex + base) / 2 + 10, '?', { fill: C.red });
  return frame(440, 240, g);
});
def('ol-s4-015', 'Un triángulo con lados de 13, 14 y 15 cm y la altura sobre el lado de 14 punteada, con un signo de interrogación.', 'A triangle with sides of 13, 14 and 15 cm and the height to the 14 cm side dashed, with a question mark.', () => {
  const P = place(triFromSides(14, 13, 15), 380, 240, 44); const F0 = [P[2][0], P[0][1]];
  return frame(380, 240, poly(P, { fill: C.soft }) + seg(P[2], F0, { stroke: C.red, dash: '6 5' }) + right(F0, P[1], P[2], 11) + side(P[0], P[1], '14', -20, { size: 15 }) + side(P[0], P[2], '13', 20, { size: 15 }) + side(P[2], P[1], '15', 20, { size: 15 }) + text(F0[0] + 12, (P[2][1] + F0[1]) / 2, '?', { fill: C.red }));
});
def('ol-s4-016', 'Un triángulo ABC con AB = 6, AC = 9 y BC = 10; la bisectriz del ángulo A llega a D sobre BC, y BD tiene un signo de interrogación.', 'A triangle ABC with AB = 6, AC = 9 and BC = 10; the bisector of angle A meets BC at D, and BD has a question mark.', () => {
  const P = place(triFromSides(10, 6, 9).map(([x, y]) => [x, y]), 400, 250, 44); // B=(0,0), C=(10,0), A
  const [Pb, Pc, Pa] = P; const D = lerp(Pb, Pc, 0.4);
  let g = poly([Pa, Pb, Pc], { fill: C.soft }) + seg(Pa, D, { stroke: C.accent, dash: '6 5' }) + angle(Pa, Pb, D, '', { r: 26 }) + angle(Pa, D, Pc, '', { r: 32 }) + dot(D);
  return frame(400, 250, g + v('A', Pa, 0, -16) + v('B', Pb, -14, 8) + v('C', Pc, 14, 8) + v('D', D, 0, 20) + side(Pa, Pb, '6', 16, { size: 15 }) + side(Pa, Pc, '9', -16, { size: 15 }) + text((Pb[0] + D[0]) / 2, Pb[1] + 20, '?', { fill: C.red }));
});
def('ol-s4-017', 'Dos circunferencias de radios 1 y 4, tangentes entre sí y a una recta; en el hueco entre ellas y la recta hay una circunferencia más pequeña, tangente a las tres, con un signo de interrogación.', 'Two circles with radii 1 and 4, tangent to each other and to a line; in the gap between them and the line there is a smaller circle, tangent to all three, with a question mark.', () => {
  const k = 24; const gy = 225; const r1 = 1 * k; const r2v = 4 * k; const x1 = 120; const x2 = x1 + 2 * Math.sqrt(1 * 4) * k; const r3 = (4 / 9) * k; const x3 = x1 + 2 * Math.sqrt(1 * 4 / 9) * k;
  let g = line(20, gy, 420, gy, { width: 2.4 }) + circle(x1, gy - r1, r1, { width: 2.2 }) + circle(x2, gy - r2v, r2v, { width: 2.2 }) + circle(x3, gy - r3, r3, { width: 2, stroke: C.red });
  g += seg([x1, gy - r1], [x1, gy], { stroke: C.accent }) + text(x1 - 12, gy - r1 / 2, '1', { size: 15, fill: C.accent }) + seg([x2, gy - r2v], [x2, gy], { stroke: C.accent }) + text(x2 + 12, gy - r2v / 2, '4', { size: 15, fill: C.accent }) + text(x3, gy - 2 * r3 - 12, '?', { fill: C.red, size: 16 });
  return frame(440, 240, g);
});
def('ol-s4-018', 'Un trapecio isósceles con bases de 6 cm y 10 cm y sus diagonales perpendiculares.', 'An isosceles trapezoid with bases of 6 cm and 10 cm and perpendicular diagonals.', () => {
  const k = 22; const cx = 190; const yb = 210; const h = 8 * k; const Q = [[cx - 5 * k, yb], [cx + 5 * k, yb], [cx + 3 * k, yb - h], [cx - 3 * k, yb - h]];
  const X = [cx, yb - 5 * k];
  return frame(380, 250, poly(Q, { fill: C.soft }) + seg(Q[0], Q[2], { stroke: C.accent, dash: '6 5' }) + seg(Q[1], Q[3], { stroke: C.accent, dash: '6 5' }) + right(X, Q[2], Q[3], 11) + text(cx, yb + 20, '10 cm', { size: 15 }) + text(cx, yb - h - 16, '6 cm', { size: 15 }));
});
def('ol-s4-020', 'Dos dados comunes.', 'Two standard dice.', () => {
  const die = (x, y, n) => { const s = 90; const pos = { 1: [[0.5, 0.5]], 2: [[0.25, 0.25], [0.75, 0.75]], 3: [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]], 4: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]], 5: [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]], 6: [[0.25, 0.25], [0.75, 0.25], [0.25, 0.5], [0.75, 0.5], [0.25, 0.75], [0.75, 0.75]] }[n];
    return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="14" fill="#ffffff" stroke="${C.ink}" stroke-width="2.4"/>` + pos.map(([a, b]) => circle(x + a * s, y + b * s, 8, { fill: C.ink, stroke: C.ink, width: 1 })).join(''); };
  return frame(300, 160, die(40, 35, 3) + die(170, 35, 5));
});
def('ol-s4-021', 'Una cuadrícula de 4 por 4 desde (0, 0) hasta (4, 4); el punto (2, 2) está tachado.', 'A 4 by 4 grid from (0, 0) to (4, 4); the point (2, 2) is crossed out.', () => {
  const x = 60; const y = 30; const c = 48; const X = [x + 2 * c, y + 2 * c];
  return frame(320, 280, grid(x, y, 4, 4, c) + dot([x, y + 4 * c], C.red, 7) + flag([x + 4 * c, y]) + dot([x + 4 * c, y], C.ink, 5) + line(X[0] - 9, X[1] - 9, X[0] + 9, X[1] + 9, { stroke: C.red, width: 3.4 }) + line(X[0] - 9, X[1] + 9, X[0] + 9, X[1] - 9, { stroke: C.red, width: 3.4 }) + text(x - 6, y + 4 * c + 24, '(0, 0)', { size: 14 }) + text(x + 4 * c + 32, y + 14, '(4, 4)', { size: 14 }));
});
def('ol-s4-032', 'Un cubo con la diagonal de una de sus caras marcada: 6√2 cm.', 'A cube with the diagonal of one face marked: 6√2 cm.', () => {
  const P = iso(140, 130, 56);
  return frame(300, 290, box(P, 2, 2, 2) + seg(P([0, 2, 0]), P([2, 2, 2]), { stroke: C.accent, width: 2.4 }) + text(...((a, b) => [(a[0] + b[0]) / 2 - 30, (a[1] + b[1]) / 2 + 4])(P([0, 2, 0]), P([2, 2, 2])), '6√2', { size: 16, fill: C.accent }));
});
def('ol-s4-033', 'Un triángulo con dos lados de 8 cm y 15 cm y un ángulo de 60° entre ellos; el tercer lado tiene un signo de interrogación.', 'A triangle with two sides of 8 cm and 15 cm and a 60° angle between them; the third side has a question mark.', () => {
  const P = place([[0, 0], [15, 0], [4, 8 * Math.sin(Math.PI / 3)]], 400, 230, 40);
  return frame(400, 230, poly(P, { fill: C.soft }) + angle(P[0], P[1], P[2], '60°', { r: 30, lr: 52 }) + side(P[0], P[1], '15 cm', -20, { size: 15 }) + side(P[0], P[2], '8 cm', 20, { size: 15 }) + side(P[2], P[1], '?', 18, { fill: C.red }));
});
def('ol-s4-034', 'Un cuadrado de lado 4 y una circunferencia que pasa por dos vértices consecutivos y toca el lado opuesto; su radio tiene un signo de interrogación.', 'A square with side 4 and a circle through two consecutive vertices that touches the opposite side; its radius has a question mark.', () => {
  const k = 45; const x = 80; const y = 50; const s = 4 * k; const R = 2.5 * k; const cx = x + s / 2; const cy = y + s - R;
  let g = poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: C.soft }) + circle(cx, cy, R, { stroke: C.accent, width: 2.2 }) + dot([cx, cy]) + seg([cx, cy], [x + s, y], { stroke: C.red, dash: '6 5' });
  return frame(340, 280, g + text(cx + 36, cy - 4, '?', { fill: C.red }) + text(cx, y + s + 20, '4', { size: 16 }));
});
def('ol-s4-035', 'Un triángulo ABC con BC = 6 y AC = 8; las medianas que salen de A y de B se cortan en ángulo recto, y AB tiene un signo de interrogación.', 'A triangle ABC with BC = 6 and AC = 8; the medians from A and B meet at a right angle, and AB has a question mark.', () => {
  const ab = 2 * Math.sqrt(5); const P = place(triFromSides(ab, 8, 6), 400, 260, 40); // A, B, C
  const [Pa, Pb, Pc] = P; const Ma = lerp(Pb, Pc, 0.5); const Mb = lerp(Pa, Pc, 0.5); const G = [(Pa[0] + Pb[0] + Pc[0]) / 3, (Pa[1] + Pb[1] + Pc[1]) / 3];
  let g = poly(P, { fill: C.soft }) + seg(Pa, Ma, { stroke: C.accent, dash: '6 5' }) + seg(Pb, Mb, { stroke: C.accent, dash: '6 5' }) + right(G, Ma, Mb, 10) + dot(Ma) + dot(Mb);
  return frame(400, 260, g + v('A', Pa, -14, 8) + v('B', Pb, 14, 8) + v('C', Pc, 0, -16) + side(Pb, Pc, '6', -16, { size: 15 }) + side(Pa, Pc, '8', 16, { size: 15 }) + side(Pa, Pb, '?', -18, { fill: C.red }));
});

// ---------- 5.º año ----------
def('ol-s5-014', 'Un triángulo ABC con el ángulo A de 30°, el ángulo B de 45° y BC = 6; AC tiene un signo de interrogación.', 'A triangle ABC with angle A of 30°, angle B of 45° and BC = 6; AC has a question mark.', () => {
  const deg = Math.PI / 180; const Pa0 = [0, 0]; const c = Math.sin(105 * deg) / Math.sin(30 * deg) * 6; const b = Math.sin(45 * deg) / Math.sin(30 * deg) * 6;
  const P = place([Pa0, [c, 0], [b * Math.cos(30 * deg), b * Math.sin(30 * deg)]], 420, 230, 40);
  return frame(420, 230, poly(P, { fill: C.soft }) + angle(P[0], P[1], P[2], '30°', { r: 40, lr: 62 }) + angle(P[1], P[2], P[0], '45°', { r: 30, lr: 52 }) + side(P[2], P[1], '6', 16, { size: 15 }) + side(P[0], P[2], '?', 18, { fill: C.red }) + v('A', P[0], -14, 8) + v('B', P[1], 14, 8) + v('C', P[2], 0, -16));
});
def('ol-s5-016', 'Un triángulo rectángulo de lados 5, 12 y 13 con su circunferencia inscrita y su circunferencia circunscrita, y los dos centros marcados.', 'A right triangle with sides 5, 12 and 13 with its inscribed circle and its circumscribed circle, and both centers marked.', () => {
  const k = 15; const ox = 95; const oy = 180; const Pa = [ox, oy]; const Pb = [ox + 12 * k, oy]; const Pc = [ox, oy - 5 * k];
  const O = lerp(Pb, Pc, 0.5); const I = [ox + 2 * k, oy - 2 * k];
  let g = circle(O[0], O[1], 6.5 * k, { stroke: C.accent, width: 1.8 }) + poly([Pa, Pb, Pc], { fill: 'rgba(238,244,248,0.85)' }) + right(Pa, Pb, Pc) + circle(I[0], I[1], 2 * k, { stroke: C.green, width: 1.8 }) + dot(O, C.accent) + dot(I, C.green) + seg(I, O, { stroke: C.red, dash: '6 5' });
  return frame(400, 260, g + text((Pa[0] + Pb[0]) / 2, oy + 18, '12', { size: 15 }) + text(ox - 14, oy - 2.5 * k, '5', { size: 15 }) + side(Pc, Pb, '13', -16, { size: 15 }) + text((I[0] + O[0]) / 2 + 4, (I[1] + O[1]) / 2 - 12, '?', { fill: C.red, size: 16 }));
});
def('ol-s5-018', 'El corte de un cono de radio 5 y altura 12 con una esfera dentro, tangente a la base y a los lados; su radio tiene un signo de interrogación.', 'A cross-section of a cone with radius 5 and height 12 with a sphere inside, tangent to the base and the sides; its radius has a question mark.', () => {
  const k = 16; const cx = 190; const base = 230; const apex = base - 12 * k; const r = (10 / 3) * k;
  let g = poly([[cx - 5 * k, base], [cx + 5 * k, base], [cx, apex]], { fill: C.soft }) + circle(cx, base - r, r, { stroke: C.accent, width: 2.2 }) + dot([cx, base - r]) + seg([cx, base - r], [cx, base], { stroke: C.red, dash: '6 5' });
  g += line(cx + 5 * k + 22, base, cx + 5 * k + 22, apex, { stroke: C.muted }) + text(cx + 5 * k + 38, (base + apex) / 2, '12', { size: 15 }) + text(cx + 2.5 * k, base + 18, '5', { size: 15 }) + seg([cx, base], [cx + 5 * k, base], { stroke: C.accent }) + text(cx - 12, base - r / 2, '?', { fill: C.red });
  return frame(380, 260, g);
});
def('ol-s5-019', 'Un octágono regular con sus 8 vértices marcados.', 'A regular octagon with its 8 vertices marked.', () => {
  const V = Array.from({ length: 8 }, (_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180; return [150 + 105 * Math.cos(a), 135 + 105 * Math.sin(a)]; });
  return frame(300, 270, poly(V, { fill: C.soft }) + V.map((p) => dot(p, C.accent, 6)).join(''));
});
def('ol-s5-023', 'Cuatro tarjetas sobre la mesa: A, K, 4 y 7.', 'Four cards on the table: A, K, 4 and 7.', () => {
  let g = '';
  ['A', 'K', '4', '7'].forEach((s, i) => { const x = 40 + i * 100; g += `<rect x="${x}" y="30" width="80" height="110" rx="10" fill="#ffffff" stroke="${C.ink}" stroke-width="2.4"/>` + text(x + 40, 86, s, { size: 38, weight: 700 }); });
  return frame(460, 170, g);
});
def('ol-s5-024', 'Ana, Bruno y Carla en fila mirando al frente: Carla detrás ve a Bruno y a Ana, Bruno ve solo a Ana, y Ana no ve a nadie. Cada uno lleva un sombrero cuyo color no se ve.', 'Ana, Bruno and Carla in a line facing forward: Carla, at the back, sees Bruno and Ana, Bruno sees only Ana, and Ana sees no one. Each wears a hat whose color is hidden.', () => {
  let g = ''; const people = [['Carla', 70], ['Bruno', 210], ['Ana', 350]];
  for (const [name, x] of people) g += circle(x, 100, 26, { fill: C.soft }) + `<rect x="${x - 30}" y="128" width="60" height="50" rx="16" fill="${C.soft}" stroke="${C.ink}" stroke-width="2"/>` + poly([[x - 24, 78], [x + 24, 78], [x, 40]], { fill: '#d6dbe1', stroke: C.ink, width: 2 }) + text(x, 60, '?', { size: 16 }) + text(x, 200, name, { size: 16 });
  g += text(140, 100, '→', { size: 26, fill: C.muted }) + text(280, 100, '→', { size: 26, fill: C.muted });
  return frame(420, 225, g);
});
def('ol-s5-032', 'Un triángulo con dos lados de 6 y 8 y un ángulo de 150° entre ellos.', 'A triangle with two sides of 6 and 8 and a 150° angle between them.', () => {
  const deg = Math.PI / 180; const P = place([[0, 0], [8, 0], [6 * Math.cos(150 * deg), 6 * Math.sin(150 * deg)]], 420, 200, 40);
  return frame(420, 200, poly(P, { fill: C.soft }) + angle(P[0], P[1], P[2], '', { r: 24 }) + text(P[0][0] + 8, P[0][1] + 26, '150°', { size: 15, fill: C.accent }) + side(P[0], P[1], '8', -18, { size: 15 }) + side(P[0], P[2], '6', 18, { size: 15 }));
});
def('ol-s5-035', 'Un triángulo ABC con AB = 6, AC = 3 y el ángulo A de 120°; la bisectriz de A llega a D sobre BC, y AD tiene un signo de interrogación.', 'A triangle ABC with AB = 6, AC = 3 and angle A of 120°; the bisector of A meets BC at D, and AD has a question mark.', () => {
  const deg = Math.PI / 180; const P = place([[0, 0], [6, 0], [3 * Math.cos(120 * deg), 3 * Math.sin(120 * deg)]], 420, 230, 44);
  const [Pa, Pb, Pc] = P; const D = lerp(Pc, Pb, 3 / 9);
  let g = poly(P, { fill: C.soft }) + seg(Pa, D, { stroke: C.red, dash: '6 5' }) + angle(Pa, Pb, Pc, '', { r: 22 }) + text(Pa[0] - 44, Pa[1] - 6, '120°', { size: 15, fill: C.accent }) + dot(D);
  return frame(420, 230, g + v('A', Pa, 0, 18) + v('B', Pb, 14, 8) + v('C', Pc, -14, -6) + v('D', D, 6, -16) + side(Pa, Pb, '6', -18, { size: 15 }) + side(Pc, Pa, '3', -16, { size: 15 }) + text((Pa[0] + D[0]) / 2 + 12, (Pa[1] + D[1]) / 2 + 4, '?', { fill: C.red }));
});

// ---------- Part 2 helpers (2.º and 3.º año) ----------
const rect = (x, y, w, h, { fill = 'none', stroke = C.ink, width = 2.2, rx = 0 } = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
function digit7(x, y, w, h, d, { on = C.ink, off = null, t = 7 } = {}) { // top-left corner x, y
  const g = 1.5; const hz = (x0, x1, yy) => [[x0 + g, yy], [x0 + g + t / 2, yy - t / 2], [x1 - g - t / 2, yy - t / 2], [x1 - g, yy], [x1 - g - t / 2, yy + t / 2], [x0 + g + t / 2, yy + t / 2]];
  const vt = (xx, y0, y1) => [[xx, y0 + g], [xx + t / 2, y0 + g + t / 2], [xx + t / 2, y1 - g - t / 2], [xx, y1 - g], [xx - t / 2, y1 - g - t / 2], [xx - t / 2, y0 + g + t / 2]];
  const L = x + t / 2; const R = x + w - t / 2; const T = y + t / 2; const M = y + h / 2; const B = y + h - t / 2;
  const S = { a: hz(L, R, T), g: hz(L, R, M), d: hz(L, R, B), f: vt(L, T, M), e: vt(L, M, B), b: vt(R, T, M), c: vt(R, M, B) };
  return Object.entries(S).map(([k, p]) => (SEG[d].includes(k) ? poly(p, { fill: on, stroke: on, width: 1 }) : off ? poly(p, { fill: off, stroke: off, width: 1 }) : '')).join('');
}
const cube = (P, x, y, z, fills) => box(([a, b, c]) => P([a + x, b + y, c + z]), 1, 1, 1, fills);
function balanceBeam(cx, y, tilt, left, right, { half = 95, gap = 34 } = {}) { // tilt > 0: left side down
  const a = (tilt * Math.PI) / 180; const L = [cx - half * Math.cos(a), y + half * Math.sin(a)]; const R = [cx + half * Math.cos(a), y - half * Math.sin(a)];
  let g = poly([[cx, y], [cx - 16, y + 42], [cx + 16, y + 42]], { fill: '#d6dbe1', stroke: C.ink, width: 2 }) + seg(L, R, { width: 4 });
  const put = (p, items) => items.map((f, i) => f(p[0] + (i - (items.length - 1) / 2) * gap, p[1] - 2)).join('');
  return g + put(lerp([cx, y], L, 0.62), left) + put(lerp([cx, y], R, 0.62), right);
}
const letterBox = (s) => (x, y) => rect(x - 15, y - 30, 30, 30, { fill: C.soft, width: 2 }) + text(x, y - 14, s, { size: 16, italic: true });

// ---------- 2.º año, part 2 (problems 41–60) ----------
def('ol-s2-041', 'Un cuadrado de 10 cm de lado con un triángulo sombreado: su base es el lado de abajo y su vértice superior está sobre el lado de arriba.', 'A square with 10 cm sides and a shaded triangle: its base is the bottom side and its top vertex lies on the top side.', () => {
  const x = 70; const y = 25; const s = 180;
  return frame(320, 250, rect(x, y, s, s, { fill: C.bg }) + poly([[x, y + s], [x + s, y + s], [x + s * 0.32, y]], { fill: C.fill, stroke: C.accent }) + text(x + s / 2, y + s + 20, '10 cm', { size: 15 }));
});
def('ol-s2-042', 'Una recta con un punto O y dos rayos que salen de O hacia arriba, formando tres ángulos seguidos marcados x + 10°, 2x y 3x − 40°.', 'A straight line with a point O and two rays going up from O, making three angles in a row marked x + 10°, 2x and 3x − 40°.', () => {
  const O = [210, 170]; const d = Math.PI / 180; const ray = (deg) => [O[0] + 150 * Math.cos(deg * d), O[1] - 150 * Math.sin(deg * d)];
  const r1 = ray(45); const r2_ = ray(115);
  let g = line(30, O[1], 390, O[1], { width: 2.4 }) + seg(O, r1, { width: 2.2 }) + seg(O, r2_, { width: 2.2 }) + dot(O);
  g += angle(O, [O[0] + 50, O[1]], r1, 'x + 10°', { r: 34, lr: 82, size: 15 }) + angle(O, r1, r2_, '2x', { r: 28, lr: 56, size: 15 }) + angle(O, r2_, [O[0] - 50, O[1]], '3x − 40°', { r: 34, lr: 84, size: 15 });
  return frame(420, 200, g + v('O', O, 0, 18));
});
def('ol-s2-043', 'Un rectángulo de 12 cm por 8 cm con un punto P en su interior unido a los cuatro vértices; están sombreados el triángulo de arriba y el de abajo.', 'A 12 cm by 8 cm rectangle with a point P inside joined to the four vertices; the top and bottom triangles are shaded.', () => {
  const x = 60; const y = 30; const w = 240; const h = 160; const Pp = [x + 150, y + 64];
  const TL = [x, y]; const TR = [x + w, y]; const BR = [x + w, y + h]; const BL = [x, y + h];
  let g = poly([TL, TR, Pp], { fill: C.fill, stroke: C.accent, width: 2 }) + poly([BL, BR, Pp], { fill: C.fill, stroke: C.accent, width: 2 }) + poly([TL, TR, BR, BL], { width: 2.4 });
  g += seg(Pp, TL, { width: 1.8 }) + seg(Pp, TR, { width: 1.8 }) + seg(Pp, BR, { width: 1.8 }) + seg(Pp, BL, { width: 1.8 }) + dot(Pp);
  return frame(360, 240, g + v('P', Pp, 0, 22) + text(x + w / 2, y + h + 20, '12 cm', { size: 15 }) + text(x + w + 32, y + h / 2, '8 cm', { size: 15 }));
});
def('ol-s2-044', 'Dos cuadrados iguales de 6 cm de lado que se superponen: un vértice del segundo cuadrado está en el centro del primero, y el segundo está girado.', 'Two equal squares with 6 cm sides that overlap: one vertex of the second square is at the center of the first, and the second is turned.', () => {
  const s = 150; const x = 40; const y = 30; const c = [x + s / 2, y + s / 2]; const a = (25 * Math.PI) / 180;
  const u = [Math.cos(a), Math.sin(a)]; const w = [-Math.sin(a), Math.cos(a)];
  const Q = [c, [c[0] + s * u[0], c[1] + s * u[1]], [c[0] + s * (u[0] + w[0]), c[1] + s * (u[1] + w[1])], [c[0] + s * w[0], c[1] + s * w[1]]];
  let g = rect(x, y, s, s, { fill: 'rgba(0,90,141,0.14)', stroke: C.ink }) + poly(Q, { fill: 'rgba(58,138,92,0.16)', stroke: C.green }) + dot(c);
  return frame(330, 360, g + text(x + s / 2, y - 12, '6 cm', { size: 15 }) + side(Q[1], Q[2], '6 cm', -22, { size: 15 }));
});
def('ol-s2-045', 'Una escalera de cubos iguales, de dos cubos de fondo: la columna de la izquierda tiene 3 cubos de alto, la del medio 2 y la de la derecha 1.', 'A staircase of equal cubes, two cubes deep: the left column is 3 cubes high, the middle one 2 and the right one 1.', () => {
  const P = iso(150, 168, 46); let g = ''; const H = [3, 2, 1]; const list = [];
  for (let x = 0; x < 3; x += 1) for (let y = 0; y < 2; y += 1) for (let z = 0; z < H[x]; z += 1) list.push([x, y, z]);
  list.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[2] - q[2]);
  for (const [x, y, z] of list) g += cube(P, x, y, z);
  return frame(340, 300, g);
});
def('ol-s2-046', 'Un cuadrado dividido en 4 regiones: una franja vertical a la izquierda, de arriba abajo, y tres franjas horizontales a su derecha, una encima de otra.', 'A square split into 4 regions: a vertical strip on the left, from top to bottom, and three horizontal strips to its right, one above the other.', () => {
  const x = 70; const y = 25; const s = 180;
  return frame(320, 230, rect(x, y, s, s, { fill: C.soft }) + line(x + 70, y, x + 70, y + s) + line(x + 70, y + 60, x + s, y + 60) + line(x + 70, y + 120, x + s, y + 120));
});
def('ol-s2-047', 'Un cuadrado con sus dos diagonales y una línea vertical que une los puntos medios del lado de arriba y del de abajo.', 'A square with both diagonals and a vertical line joining the midpoints of the top and bottom sides.', () => {
  const x = 70; const y = 25; const s = 190;
  return frame(330, 240, rect(x, y, s, s, { fill: C.soft }) + line(x, y, x + s, y + s) + line(x + s, y, x, y + s) + line(x + s / 2, y, x + s / 2, y + s));
});
def('ol-s2-048', 'Un cuadrado mágico de 3 por 3. La fila de arriba tiene 2, 7 y 6; la casilla de la izquierda de la fila del medio tiene un 9; la esquina de abajo a la derecha tiene un 8; la casilla del centro tiene una X y las demás están vacías.', 'A 3 by 3 magic square. The top row has 2, 7 and 6; the left square of the middle row has a 9; the bottom-right corner has an 8; the center square has an X and the rest are empty.', () => {
  const k = 62; const x0 = 27; const y0 = 22; const at = (c, r, n, o = {}) => text(x0 + c * k + k / 2, y0 + r * k + k / 2 + 1, n, { size: 26, weight: 700, ...o });
  return frame(240, 230, grid(x0, y0, 3, 3, k) + at(0, 0, 2) + at(1, 0, 7) + at(2, 0, 6) + at(0, 1, 9) + at(2, 2, 8) + at(1, 1, 'X', { fill: C.red }));
});
def('ol-s2-049', 'Un gráfico circular con cuatro sectores A, B, C y D. A mide 150°, B mide 90° y C mide 72°; el ángulo de D no está marcado.', 'A pie chart with four sectors A, B, C and D. A is 150°, B is 90° and C is 72°; the angle of D is not marked.', () => {
  const c = [170, 130]; const R = 105; let g = ''; let start = -90; const fills = [C.fill, C.greenSoft, '#f6dcdf', '#fdf0cf'];
  [['A', 150], ['B', 90], ['C', 72], ['D', 48]].forEach(([s, deg], i) => {
    const a0 = (start * Math.PI) / 180; const a1 = ((start + deg) * Math.PI) / 180; const mid = (a0 + a1) / 2;
    g += `<path d="M${c[0]},${c[1]} L${r2(c[0] + R * Math.cos(a0))},${r2(c[1] + R * Math.sin(a0))} A${R} ${R} 0 ${deg > 180 ? 1 : 0} 1 ${r2(c[0] + R * Math.cos(a1))},${r2(c[1] + R * Math.sin(a1))} Z" fill="${fills[i]}" stroke="${C.ink}" stroke-width="2"/>`;
    g += text(c[0] + R * 0.62 * Math.cos(mid), c[1] + R * 0.62 * Math.sin(mid) - (s === 'D' ? 0 : 9), s, { size: 18, weight: 700 });
    if (s !== 'D') g += text(c[0] + R * 0.62 * Math.cos(mid), c[1] + R * 0.62 * Math.sin(mid) + 12, `${deg}°`, { size: 14 });
    start += deg;
  });
  return frame(340, 260, g);
});
def('ol-s2-050', 'Las cifras del 0 al 9 escritas con palitos, como en una pantalla digital.', 'The digits 0 to 9 written with sticks, as on a digital display.', () => {
  let g = ''; for (let d = 0; d <= 9; d += 1) g += digit7(28 + d * 50, 30, 34, 64, d, { t: 6 });
  return frame(540, 124, g);
});
def('ol-s2-051', 'Un triángulo con un círculo vacío en cada vértice y un número en el medio de cada lado: 13 en el lado izquierdo, 17 en el de abajo y 20 en el derecho.', 'A triangle with an empty circle at each vertex and a number in the middle of each side: 13 on the left side, 17 on the bottom and 20 on the right.', () => {
  const V = [[170, 42], [50, 222], [290, 222]]; let g = poly(V, { stroke: C.muted, width: 2 });
  const tag = (p, n) => rect(p[0] - 22, p[1] - 16, 44, 32, { fill: C.bg, stroke: C.accent, width: 2, rx: 6 }) + text(p[0], p[1] + 1, n, { size: 18, weight: 700, fill: C.accent });
  g += tag(lerp(V[0], V[1], 0.5), 13) + tag(lerp(V[1], V[2], 0.5), 17) + tag(lerp(V[2], V[0], 0.5), 20);
  for (const p of V) g += circle(p[0], p[1], 24, { fill: C.bg, width: 2.4 });
  return frame(340, 262, g);
});
def('ol-s2-052', 'Una torre de tres dados iguales apilados; en la cara de arriba del dado superior se ven 5 puntos.', 'A tower of three equal dice stacked up; the top face of the top die shows 5 dots.', () => {
  const P = iso(140, 205, 70); let g = '';
  for (let z = 0; z < 3; z += 1) g += cube(P, 0, 0, z, [C.bg, C.soft, '#dbe8f1']);
  for (const [a, b] of [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]]) { const p = P([a, b, 3]); g += `<ellipse cx="${r2(p[0])}" cy="${r2(p[1])}" rx="7" ry="4.2" fill="${C.ink}"/>`; }
  return frame(280, 300, g);
});
def('ol-s2-053', 'Un reloj digital visto en un espejo: la imagen reflejada parece decir 82:01.', 'A digital clock seen in a mirror: the reflected image seems to say 82:01.', () => {
  const W = 330; let real = rect(15, 20, 300, 110, { fill: '#1e293b', stroke: C.ink, rx: 12 });
  ['1', '0', null, '5', '8'].forEach((d, i) => { const x = 36 + i * 56 + (i > 2 ? -16 : 0); if (d === null) real += circle(x + 8, 58, 5, { fill: '#7dd3a7', stroke: '#7dd3a7', width: 1 }) + circle(x + 8, 92, 5, { fill: '#7dd3a7', stroke: '#7dd3a7', width: 1 }); else real += digit7(x, 40, 40, 70, Number(d), { on: '#7dd3a7', off: '#334155', t: 7 }); });
  return frame(W, 150, `<g transform="translate(${W},0) scale(-1,1)">${real}</g>`);
});
def('ol-s2-054', 'Tres balanzas. En la primera, la caja A pesa más que la caja B. En la segunda, la caja C pesa más que la A. En la tercera, la caja B pesa más que la D. El lado que pesa más está más abajo.', 'Three scales. On the first, box A is heavier than box B. On the second, box C is heavier than A. On the third, box B is heavier than D. The heavier side is lower.', () => frame(600, 170, balanceBeam(100, 95, 12, [letterBox('A')], [letterBox('B')], { half: 75 }) + balanceBeam(300, 95, 12, [letterBox('C')], [letterBox('A')], { half: 75 }) + balanceBeam(500, 95, 12, [letterBox('B')], [letterBox('D')], { half: 75 })));
def('ol-s2-055', 'Una cuadrícula de 4 por 4. Fila 1: 1, vacía, vacía, 1. Fila 2: vacía, 2, 2, vacía. Fila 3: vacía, vacía, 2, 2. Fila 4: vacía, 2, vacía, 1.', 'A 4 by 4 grid. Row 1: 1, empty, empty, 1. Row 2: empty, 2, 2, empty. Row 3: empty, empty, 2, 2. Row 4: empty, 2, empty, 1.', () => {
  const k = 56; const x0 = 28; const y0 = 20; const N = { 0: 1, 3: 1, 5: 2, 6: 2, 10: 2, 11: 2, 13: 2, 15: 1 }; let g = '';
  for (let i = 0; i < 16; i += 1) { const c = i % 4; const r = Math.floor(i / 4); g += rect(x0 + c * k, y0 + r * k, k, k, { fill: N[i] ? C.bg : C.soft, width: 0 }); if (N[i]) g += text(x0 + c * k + k / 2, y0 + r * k + k / 2 + 1, N[i], { size: 24, weight: 700, fill: C.accent }); }
  return frame(280, 265, g + grid(x0, y0, 4, 4, k));
});
def('ol-s2-056', 'Seis lámparas en fila. Están encendidas la primera, la segunda, la cuarta y la sexta; la tercera y la quinta están apagadas.', 'Six lamps in a row. The first, second, fourth and sixth are on; the third and fifth are off.', () => {
  let g = ''; [1, 1, 0, 1, 0, 1].forEach((on, i) => {
    const x = 50 + i * 72; const y = 70;
    if (on) for (let k = 0; k < 8; k += 1) { const a = (k * Math.PI) / 4; g += line(x + 28 * Math.cos(a), y + 28 * Math.sin(a), x + 36 * Math.cos(a), y + 36 * Math.sin(a), { stroke: '#e0a800', width: 2.4 }); }
    g += circle(x, y, 21, { fill: on ? '#ffd84d' : '#d6dbe1', stroke: on ? '#b58900' : C.muted, width: 2.4 }) + text(x, y + 56, i + 1, { size: 15, fill: C.muted });
  });
  return frame(480, 150, g);
});
def('ol-s2-057', 'Tres figuras de puntos con forma de cuadrado hueco: la figura 1 tiene 4 puntos (2 por lado), la figura 2 tiene 8 (3 por lado) y la figura 3 tiene 12 (4 por lado).', 'Three dot figures shaped like hollow squares: figure 1 has 4 dots (2 per side), figure 2 has 8 (3 per side) and figure 3 has 12 (4 per side).', () => {
  const k = 24; let g = '';
  [[60, 2], [170, 3], [310, 4]].forEach(([x, n], idx) => {
    const y = 100 - ((n - 1) * k) / 2; const cx = x;
    for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) if (i === 0 || j === 0 || i === n - 1 || j === n - 1) g += dot([cx - ((n - 1) * k) / 2 + i * k, y + j * k], C.accent, 6);
    g += text(cx, 168, idx + 1, { size: 16, fill: C.muted });
  });
  return frame(400, 190, g);
});
def('ol-s2-058', 'Los números del 1 al 25 escritos en espiral en una cuadrícula de 5 por 5: el 1 en el centro, el 2 a su derecha, el 3 arriba del 2, y así girando hacia la izquierda. Están sombreadas las casillas del 1, del 9 y del 25, que forman una diagonal hacia abajo a la derecha.', 'The numbers 1 to 25 written in a spiral on a 5 by 5 grid: 1 in the center, 2 to its right, 3 above the 2, and so on turning left. The squares of 1, 9 and 25 are shaded; they form a diagonal going down to the right.', () => {
  const k = 50; const x0 = 25; const y0 = 20; const pos = {}; let x = 0; let y = 0; let n = 1; pos[1] = [0, 0];
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let step = 1; let di = 0;
  while (n < 25) { for (let rep = 0; rep < 2 && n < 25; rep += 1) { for (let s = 0; s < step && n < 25; s += 1) { x += dirs[di][0]; y += dirs[di][1]; n += 1; pos[n] = [x, y]; } di = (di + 1) % 4; } step += 1; }
  let g = '';
  for (const [num, [px, py]] of Object.entries(pos)) { const cx = x0 + (px + 2) * k; const cy = y0 + (2 - py) * k; if ([1, 9, 25].includes(Number(num))) g += rect(cx, cy, k, k, { fill: C.fill, width: 0 }); g += text(cx + k / 2, cy + k / 2 + 1, num, { size: 18 }); }
  return frame(300, 290, g + grid(x0, y0, 5, 5, k));
});
def('ol-s2-059', 'Tres filas de figuras con su suma: círculo, círculo y triángulo suman 16; círculo, triángulo y cuadrado suman 15; cuadrado, cuadrado y cuadrado suman 12.', 'Three rows of shapes with their sums: circle, circle and triangle add up to 16; circle, triangle and square add up to 15; square, square and square add up to 12.', () => {
  const ball = (x, y) => circle(x, y, 16, { fill: C.fill, stroke: C.accent, width: 2.2 });
  const sq = (x, y) => rect(x - 15, y - 15, 30, 30, { fill: C.greenSoft, stroke: C.green });
  const tri = (x, y) => poly([[x - 17, y + 14], [x + 17, y + 14], [x, y - 16]], { fill: '#f6dcdf', stroke: C.red });
  let g = '';
  [[[ball, ball, tri], 16], [[ball, tri, sq], 15], [[sq, sq, sq], 12]].forEach(([shapes, sum], r) => { const y = 42 + r * 56; shapes.forEach((f, i) => { g += f(60 + i * 58, y) + (i < 2 ? text(89 + i * 58, y + 1, '+', { size: 20, fill: C.muted }) : ''); }); g += text(232, y + 1, '=', { size: 20 }) + text(270, y + 1, sum, { size: 22, weight: 700 }); });
  return frame(320, 200, g);
});
def('ol-s2-060', 'Un rectángulo formado por 5 rectángulos iguales: arriba, tres de pie uno al lado del otro; abajo, dos acostados uno al lado del otro.', 'A rectangle made of 5 equal rectangles: on top, three standing side by side; below, two lying side by side.', () => {
  const u = 14; const x0 = 50; const y0 = 25; const w = 6 * u; const l = 9 * u; let g = '';
  for (let i = 0; i < 3; i += 1) g += rect(x0 + i * w, y0, w, l, { fill: C.soft });
  for (let i = 0; i < 2; i += 1) g += rect(x0 + i * l, y0 + l, l, w, { fill: C.fill });
  return frame(350, 270, g);
});

// ---------- 3.º año, part 2 (problems 41–60) ----------
def('ol-s3-041', 'Un cuadrado de 4 cm de lado con un cuarto de círculo de radio 4 cm con centro en la esquina de abajo a la izquierda; está sombreada la parte del cuadrado que queda fuera del cuarto de círculo.', 'A square with 4 cm sides and a quarter circle of radius 4 cm centered at the bottom-left corner; the part of the square outside the quarter circle is shaded.', () => {
  const x = 80; const y = 25; const s = 180;
  const shaded = `<path d="M${x},${y} L${x + s},${y} L${x + s},${y + s} A${s} ${s} 0 0 0 ${x},${y} Z" fill="${C.fill}" stroke="none"/>`;
  const arc = `<path d="M${x + s},${y + s} A${s} ${s} 0 0 0 ${x},${y}" fill="none" stroke="${C.accent}" stroke-width="2.2"/>`;
  return frame(340, 245, shaded + arc + rect(x, y, s, s) + dot([x, y + s]) + text(x + s / 2, y + s + 20, '4 cm', { size: 15 }));
});
def('ol-s3-042', 'Un rectángulo ABCD de 8 por 6 con la diagonal AC; desde B baja un segmento perpendicular a AC que llega al punto H, y su longitud tiene un signo de interrogación.', 'A rectangle ABCD, 8 by 6, with diagonal AC; from B a segment perpendicular to AC reaches point H, and its length has a question mark.', () => {
  const k = 30; const A = [50, 210]; const B = [50 + 8 * k, 210]; const Cc = [50 + 8 * k, 210 - 6 * k]; const D = [50, 210 - 6 * k];
  const t = ((B[0] - A[0]) * (Cc[0] - A[0]) + (B[1] - A[1]) * (Cc[1] - A[1])) / ((Cc[0] - A[0]) ** 2 + (Cc[1] - A[1]) ** 2); const H = lerp(A, Cc, t);
  let g = poly([A, B, Cc, D], { fill: C.soft }) + seg(A, Cc, { width: 2 }) + seg(B, H, { stroke: C.red, dash: '6 5' }) + right(H, B, Cc, 11) + dot(H);
  return frame(340, 250, g + v('A', A, -12, 10) + v('B', B, 12, 10) + v('C', Cc, 12, -8) + v('D', D, -12, -8) + v('H', H, -8, -16) + text((A[0] + B[0]) / 2, 230, '8', { size: 16 }) + text(B[0] + 18, (B[1] + Cc[1]) / 2, '6', { size: 16 }) + text((B[0] + H[0]) / 2 + 12, (B[1] + H[1]) / 2 + 8, '?', { fill: C.red }));
});
def('ol-s3-043', 'Un cuadrado ABCD con un triángulo equilátero ABE dibujado dentro, sobre el lado AB; el punto E está unido a C y a D, y el ángulo DEC tiene un signo de interrogación.', 'A square ABCD with an equilateral triangle ABE drawn inside, on side AB; point E is joined to C and D, and angle DEC has a question mark.', () => {
  const s = 190; const A = [70, 225]; const B = [70 + s, 225]; const Cc = [70 + s, 225 - s]; const D = [70, 225 - s]; const E = [70 + s / 2, 225 - (s * Math.sqrt(3)) / 2];
  let g = poly([A, B, Cc, D], { fill: C.soft }) + poly([A, B, E], { fill: C.fill, stroke: C.accent }) + seg(E, Cc, { width: 2 }) + seg(E, D, { width: 2 }) + angle(E, Cc, D, '?', { r: 20, lr: 36, stroke: C.red });
  return frame(330, 255, g + v('A', A, -12, 10) + v('B', B, 12, 10) + v('C', Cc, 12, -8) + v('D', D, -12, -8) + v('E', E, 0, 18));
});
def('ol-s3-044', 'Un cuadrado con una circunferencia dentro que toca sus cuatro lados y otra circunferencia fuera que pasa por sus cuatro vértices.', 'A square with a circle inside touching its four sides and another circle outside passing through its four vertices.', () => {
  const c = [150, 140]; const h = 80;
  return frame(300, 280, circle(c[0], c[1], h * Math.SQRT2, { fill: C.soft, stroke: C.accent, width: 2.2 }) + rect(c[0] - h, c[1] - h, 2 * h, 2 * h, { fill: C.bg }) + circle(c[0], c[1], h, { fill: C.fill, stroke: C.accent, width: 2.2 }) + dot(c));
});
def('ol-s3-045', 'Una caja con forma de prisma rectangular; sobre tres caras que comparten un vértice están escritas sus áreas: 12 cm² arriba, 20 cm² en la cara de la izquierda y 15 cm² en la de la derecha.', 'A box shaped like a rectangular prism; its areas are written on three faces that share a vertex: 12 cm² on top, 20 cm² on the left face and 15 cm² on the right face.', () => {
  const P = iso(170, 192, 34); const a = 4; const b = 3; const c = 5; let g = box(P, a, b, c);
  const tc = P([a / 2, b / 2, c]); const yc = P([a / 2, b, c / 2]); const xc = P([a, b / 2, c / 2]);
  return frame(340, 330, g + text(tc[0], tc[1], '12 cm²', { size: 16, weight: 700 }) + text(yc[0], yc[1], '20 cm²', { size: 16, weight: 700 }) + text(xc[0], xc[1], '15 cm²', { size: 16, weight: 700 }));
});
def('ol-s3-046', 'Un trozo de 3 por 3 casillas de la tabla de números del 1 al 100. En la casilla del medio de la fila de arriba está el 37; la esquina de abajo a la derecha está sombreada y tiene un signo de interrogación.', 'A 3 by 3 piece of the table of numbers from 1 to 100. The middle square of the top row has 37; the bottom-right corner is shaded and has a question mark.', () => {
  const k = 64; const x0 = 24; const y0 = 20;
  return frame(240, 235, rect(x0 + 2 * k, y0 + 2 * k, k, k, { fill: C.fill, width: 0 }) + grid(x0, y0, 3, 3, k) + text(x0 + 1.5 * k, y0 + 0.5 * k + 1, '37', { size: 24, weight: 700 }) + text(x0 + 2.5 * k, y0 + 2.5 * k + 1, '?', { size: 26, fill: C.red }));
});
def('ol-s3-047', 'Dos indicadores de gasolina con 8 divisiones, unidos por una flecha con el texto +30 L. En el primero la aguja marca 3 de 8 divisiones; en el segundo, 6 de 8.', 'Two fuel gauges with 8 divisions, joined by an arrow labeled +30 L. On the first the needle points at 3 of 8 divisions; on the second, at 6 of 8.', () => {
  const gauge = (cx, cy, frac) => {
    let g = `<path d="M${cx - 80},${cy} A80 80 0 0 1 ${cx + 80},${cy}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.4"/>` + line(cx - 80, cy, cx + 80, cy, { width: 2.4 });
    for (let i = 0; i <= 8; i += 1) { const a = Math.PI - (i * Math.PI) / 8; g += line(cx + 80 * Math.cos(a), cy - 80 * Math.sin(a), cx + 66 * Math.cos(a), cy - 66 * Math.sin(a), { width: i % 4 === 0 ? 2.6 : 1.6 }); }
    const a = Math.PI - frac * Math.PI; return g + line(cx, cy, cx + 60 * Math.cos(a), cy - 60 * Math.sin(a), { stroke: C.red, width: 3.5 }) + dot([cx, cy], C.ink, 6) + text(cx - 80, cy + 16, '0', { size: 14, fill: C.muted }) + text(cx + 80, cy + 16, '1', { size: 14, fill: C.muted });
  };
  return frame(470, 160, gauge(110, 120, 3 / 8) + gauge(360, 120, 6 / 8) + text(235, 72, '+30 L', { size: 17, weight: 700, fill: C.accent }) + text(235, 98, '→', { size: 28, fill: C.muted }));
});
def('ol-s3-048', 'Una suma en columna: el número AB más el número BA da 121; A y B son cifras.', 'A column addition: the number AB plus the number BA makes 121; A and B are digits.', () => {
  const cell = (x, y, s, it = true) => text(x, y, s, { size: 28, italic: it, weight: it ? 400 : 700 });
  let g = cell(150, 40, 'A') + cell(185, 40, 'B') + cell(150, 82, 'B') + cell(185, 82, 'A') + text(108, 82, '+', { size: 28 }) + line(95, 106, 205, 106, { width: 2.6 });
  g += cell(115, 132, '1', false) + cell(150, 132, '2', false) + cell(185, 132, '1', false);
  return frame(280, 165, g);
});
def('ol-s3-049', 'Un reloj de agujas que marca las 4:20.', 'An analog clock showing 4:20.', () => frame(250, 250, clock(125, 125, 105, 4, 20)));
def('ol-s3-050', 'Dos vistas del mismo cubo. En la primera se ven el 1 arriba, el 2 en la cara de la izquierda y el 3 en la de la derecha. En la segunda se ven el 1 arriba, el 6 a la izquierda y el 5 a la derecha.', 'Two views of the same cube. The first shows 1 on top, 2 on the left face and 3 on the right face. The second shows 1 on top, 6 on the left and 5 on the right.', () => {
  const view = (ox, nums) => { const P = iso(ox, 112, 80); const [t, l, r] = nums; const tc = P([0.5, 0.5, 1]); const lc = P([0.5, 1, 0.5]); const rc = P([1, 0.5, 0.5]); return box(P, 1, 1, 1) + text(tc[0], tc[1], t, { size: 26, weight: 700 }) + text(lc[0], lc[1], l, { size: 26, weight: 700 }) + text(rc[0], rc[1], r, { size: 26, weight: 700 }); };
  return frame(400, 215, view(110, [1, 2, 3]) + view(295, [1, 6, 5]));
});
def('ol-s3-051', 'Nueve monedas iguales en fila y una balanza de dos platos vacía.', 'Nine identical coins in a row and an empty two-pan balance.', () => {
  let g = ''; for (let i = 0; i < 9; i += 1) g += circle(42 + i * 40, 40, 15, { fill: '#f3d27a', stroke: '#a57d14', width: 2 });
  const cx = 200; g += line(cx, 90, cx, 170, { width: 3 }) + rect(cx - 40, 168, 80, 10, { fill: '#d6dbe1', width: 2 }) + line(cx - 110, 92, cx + 110, 92, { width: 4 });
  for (const s of [-1, 1]) { const x = cx + s * 105; g += line(x, 92, x - 30, 130, { width: 1.6 }) + line(x, 92, x + 30, 130, { width: 1.6 }) + `<path d="M${x - 40},130 Q${x},152 ${x + 40},130 Z" fill="${C.soft}" stroke="${C.ink}" stroke-width="2"/>`; }
  return frame(400, 195, g);
});
def('ol-s3-052', 'Una cuadrícula de 4 por 4 vacía con números fuera: a la izquierda de la fila 1 hay un 4; a la derecha de la fila 3 hay un 4; debajo de la columna 3 hay un 1 y debajo de la columna 4 hay un 3. La primera casilla de la fila 2 está sombreada y tiene un signo de interrogación.', 'An empty 4 by 4 grid with numbers outside: left of row 1 there is a 4; right of row 3 there is a 4; below column 3 there is a 1 and below column 4 there is a 3. The first square of row 2 is shaded and has a question mark.', () => {
  const k = 52; const x0 = 52; const y0 = 22; const out_ = (x, y, n) => text(x, y, n, { size: 20, weight: 700, fill: C.accent });
  let g = rect(x0, y0 + k, k, k, { fill: C.fill, width: 0 }) + grid(x0, y0, 4, 4, k) + text(x0 + k / 2, y0 + 1.5 * k + 1, '?', { size: 24, fill: C.red });
  g += out_(x0 - 22, y0 + k / 2 + 1, 4) + out_(x0 + 4 * k + 22, y0 + 2.5 * k + 1, 4) + out_(x0 + 2.5 * k, y0 + 4 * k + 22, 1) + out_(x0 + 3.5 * k, y0 + 4 * k + 22, 3);
  return frame(310, 280, g);
});
def('ol-s3-053', 'Un diagrama de flechas: de A salen dos flechas a dos puntos; del de arriba salen tres flechas a tres puntos de la columna siguiente, y del de abajo, dos flechas a los dos puntos de abajo de esa columna; de esos tres puntos sale una flecha a B.', 'An arrow diagram: two arrows leave A for two points; from the upper one, three arrows go to the three points of the next column, and from the lower one, two arrows go to the two lower points of that column; one arrow goes from each of those three points to B.', () => {
  const A = [40, 130]; const P1 = [150, 75]; const Q = [150, 185]; const X = [270, 45]; const Y = [270, 130]; const Z = [270, 215]; const B = [380, 130];
  const arr = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const ux = (b[0] - a[0]) / d; const uy = (b[1] - a[1]) / d; const e = [b[0] - ux * 14, b[1] - uy * 14]; const s = [a[0] + ux * 14, a[1] + uy * 14]; return seg(s, e, { width: 2, stroke: C.muted }) + poly([e, [e[0] - ux * 11 - uy * 5, e[1] - uy * 11 + ux * 5], [e[0] - ux * 11 + uy * 5, e[1] - uy * 11 - ux * 5]], { fill: C.muted, stroke: C.muted, width: 1 }); };
  let g = [[A, P1], [A, Q], [P1, X], [P1, Y], [P1, Z], [Q, Y], [Q, Z], [X, B], [Y, B], [Z, B]].map(([a, b]) => arr(a, b)).join('');
  for (const p of [P1, Q, X, Y, Z]) g += dot(p, C.accent, 7);
  return frame(420, 260, g + circle(A[0], A[1], 14, { fill: C.soft }) + text(A[0], A[1] + 1, 'A', { size: 16, weight: 700 }) + circle(B[0], B[1], 14, { fill: C.soft }) + text(B[0], B[1] + 1, 'B', { size: 16, weight: 700 }));
});
def('ol-s3-054', 'Un cubo grande pintado por fuera, formado por 3 por 3 por 3 cubitos.', 'A large cube painted on the outside, made of 3 by 3 by 3 small cubes.', () => {
  const P = iso(150, 166, 46); let g = box(P, 3, 3, 3, ['#fde7c2', '#f7c873', '#f0b450']);
  for (let i = 1; i < 3; i += 1) { g += seg(P([i, 0, 3]), P([i, 3, 3]), { width: 1.6 }) + seg(P([0, i, 3]), P([3, i, 3]), { width: 1.6 }) + seg(P([i, 3, 0]), P([i, 3, 3]), { width: 1.6 }) + seg(P([0, 3, i]), P([3, 3, i]), { width: 1.6 }) + seg(P([3, i, 0]), P([3, i, 3]), { width: 1.6 }) + seg(P([3, 0, i]), P([3, 3, i]), { width: 1.6 }); }
  return frame(300, 330, g);
});
def('ol-s3-055', 'Una cuadrícula de 4 cuadritos de ancho y 3 de alto, con A en la esquina de abajo a la izquierda y B en la de arriba a la derecha. Hay un charco en el punto que está 2 cuadritos a la derecha y 1 hacia arriba de A.', 'A grid 4 squares wide and 3 high, with A at the bottom-left corner and B at the top-right corner. There is a puddle at the point 2 squares right of A and 1 up.', () => {
  const k = 60; const ox = 50; const oy = 210; const P = (x, y) => [ox + x * k, oy - y * k];
  const pd = P(2, 1);
  return frame(350, 250, grid(ox, oy - 3 * k, 4, 3, k) + `<ellipse cx="${pd[0]}" cy="${pd[1]}" rx="17" ry="12" fill="#7cb7e0" stroke="${C.accent}" stroke-width="2"/>` + dot(P(0, 0), C.ink, 6) + dot(P(4, 3), C.ink, 6) + v('A', P(0, 0), -16, 12, { italic: false, weight: 700 }) + v('B', P(4, 3), 16, -12, { italic: false, weight: 700 }));
});
def('ol-s3-056', 'Una balanza en equilibrio. A la izquierda hay 3 bolsas iguales y una pesa de 2 kg; a la derecha, 1 bolsa igual y una pesa de 10 kg.', 'A balanced scale. On the left there are 3 equal bags and a 2 kg weight; on the right, 1 equal bag and a 10 kg weight.', () => {
  const bag = (x, y) => `<path d="M${x - 13},${y} Q${x - 17},${y - 22} ${x - 6},${y - 28} L${x + 6},${y - 28} Q${x + 17},${y - 22} ${x + 13},${y} Z" fill="#e8d5b5" stroke="#8a6d3b" stroke-width="2"/>` + line(x - 7, y - 28, x + 7, y - 28, { stroke: '#8a6d3b', width: 3 });
  const wt = (s) => (x, y) => poly([[x - 24, y], [x + 24, y], [x + 17, y - 28], [x - 17, y - 28]], { fill: '#94a3b8', stroke: C.ink, width: 2 }) + text(x, y - 13, s, { size: 12, weight: 700, fill: '#ffffff' });
  return frame(460, 175, balanceBeam(230, 110, 0, [bag, bag, bag, wt('2 kg')], [bag, wt('10 kg')], { half: 190, gap: 46 }));
});
def('ol-s3-057', 'Un rectángulo con lados marcados x y x + 3, y con 40 cm² escrito dentro.', 'A rectangle with sides marked x and x + 3, and 40 cm² written inside.', () => frame(330, 200, rect(60, 30, 208, 130, { fill: C.soft }) + text(164, 96, '40 cm²', { size: 20, weight: 700 }) + text(164, 180, 'x + 3', { size: 18, italic: true }) + text(40, 96, 'x', { size: 18, italic: true })));
def('ol-s3-058', 'Un plano cartesiano con dos rectas: una pasa por los puntos (0, 2) y (4, 4); la otra, por (0, 8) y (4, 0). Está sombreado el triángulo que forman las dos rectas con el eje y.', 'A coordinate plane with two lines: one goes through (0, 2) and (4, 4); the other, through (0, 8) and (4, 0). The triangle that the two lines form with the y-axis is shaded.', () => {
  const k = 28; const ox = 60; const oy = 282; const P = (x, y) => [ox + x * k, oy - y * k]; let g = '';
  for (let i = 0; i <= 6; i += 1) g += line(ox + i * k, oy, ox + i * k, oy - 9 * k, { stroke: C.grid, width: 1.2 });
  for (let j = 0; j <= 9; j += 1) g += line(ox, oy - j * k, ox + 6 * k, oy - j * k, { stroke: C.grid, width: 1.2 });
  g += poly([P(0, 2), P(0, 8), P(2.4, 3.2)], { fill: 'rgba(0,90,141,0.18)', stroke: 'none' });
  g += line(ox, oy, ox + 6.3 * k, oy, { width: 2 }) + line(ox, oy, ox, oy - 9.3 * k, { width: 2 });
  for (let i = 1; i <= 6; i += 1) g += text(ox + i * k, oy + 15, i, { size: 12, fill: C.muted });
  for (let j = 1; j <= 9; j += 1) g += text(ox - 12, oy - j * k, j, { size: 12, fill: C.muted });
  g += seg(P(0, 2), P(6, 5), { stroke: C.accent, width: 2.6 }) + seg(P(0, 8), P(4, 0), { stroke: C.green, width: 2.6 });
  for (const p of [P(0, 2), P(4, 4), P(0, 8), P(4, 0)]) g += dot(p, C.ink, 4.5);
  return frame(280, 312, g + text(ox + 6.3 * k + 2, oy - 12, 'x', { size: 14, italic: true }) + text(ox + 12, oy - 9.3 * k, 'y', { size: 14, italic: true }));
});
def('ol-s3-059', 'Tres figuras hechas de hexágonos: la figura 1 es un hexágono; la figura 2 tiene 7 (uno en el centro rodeado por 6); la figura 3 tiene 19 (otra vuelta de 12 alrededor).', 'Three figures made of hexagons: figure 1 is one hexagon; figure 2 has 7 (one in the center surrounded by 6); figure 3 has 19 (another ring of 12 around them).', () => {
  const hex = (cx, cy, r) => poly(Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }), { fill: C.fill, stroke: C.ink, width: 1.6 });
  const fig = (cx, cy, n, r) => { let g = ''; const w = Math.sqrt(3) * r; for (let q = -(n - 1); q <= n - 1; q += 1) for (let s = -(n - 1); s <= n - 1; s += 1) { const t = -q - s; if (Math.abs(t) > n - 1) continue; g += hex(cx + w * (q + s / 2), cy + 1.5 * r * s, r); } return g; };
  return frame(470, 200, fig(55, 90, 1, 15) + fig(155, 90, 2, 15) + fig(330, 90, 3, 15) + text(55, 180, '1', { size: 16, fill: C.muted }) + text(155, 180, '2', { size: 16, fill: C.muted }) + text(330, 180, '3', { size: 16, fill: C.muted }));
});
def('ol-s3-060', 'Una tabla de 5 columnas, A a E. Fila 1: 1, 2, 3, 4, 5. Fila 2: 10, 9, 8, 7, 6. Fila 3: 11, 12, 13, 14, 15. Debajo, puntos suspensivos.', 'A table with 5 columns, A to E. Row 1: 1, 2, 3, 4, 5. Row 2: 10, 9, 8, 7, 6. Row 3: 11, 12, 13, 14, 15. Below, an ellipsis.', () => {
  const k = 54; const x0 = 30; const y0 = 50; let g = '';
  'ABCDE'.split('').forEach((s, i) => { g += text(x0 + i * k + k / 2, y0 - 18, s, { size: 18, weight: 700, fill: C.accent }); });
  [[1, 2, 3, 4, 5], [10, 9, 8, 7, 6], [11, 12, 13, 14, 15]].forEach((row, r) => row.forEach((n, i) => { g += text(x0 + i * k + k / 2, y0 + r * 40 + 20, n, { size: 18 }); }));

  for (let r = 0; r <= 3; r += 1) g += line(x0, y0 + r * 40, x0 + 5 * k, y0 + r * 40, { stroke: C.grid, width: 1.4 });
  for (let i = 0; i <= 5; i += 1) g += line(x0 + i * k, y0, x0 + i * k, y0 + 120, { stroke: C.grid, width: 1.4 });
  return frame(330, 210, g + text(x0 + 2.5 * k, y0 + 142, '⋮', { size: 22, fill: C.muted }));
});

// ---------- Part 2 helpers (4.º and 5.º año) ----------
function plane(ox, oy, k, x0, x1, y0, y1, { labels = true } = {}) { // axes with a light grid; origin at (ox, oy) in px
  let g = '';
  for (let i = x0; i <= x1; i += 1) g += line(ox + i * k, oy - y0 * k, ox + i * k, oy - y1 * k, { stroke: C.grid, width: 1.2 });
  for (let j = y0; j <= y1; j += 1) g += line(ox + x0 * k, oy - j * k, ox + x1 * k, oy - j * k, { stroke: C.grid, width: 1.2 });
  g += line(ox + x0 * k - 6, oy, ox + x1 * k + 10, oy, { width: 1.8 }) + line(ox, oy - y0 * k + 6, ox, oy - y1 * k - 10, { width: 1.8 });
  if (labels) {
    for (let i = x0; i <= x1; i += 1) if (i) g += text(ox + i * k, oy + 13, i, { size: 11, fill: C.muted });
    for (let j = y0; j <= y1; j += 1) if (j) g += text(ox - 11, oy - j * k, j, { size: 11, fill: C.muted });
  }
  return g + text(ox + x1 * k + 18, oy - 10, 'x', { size: 14, italic: true }) + text(ox + 12, oy - y1 * k - 12, 'y', { size: 14, italic: true });
}
const curve = (f, a, b, map, { stroke = C.accent, width = 2.6, n = 160 } = {}) => `<polyline points="${pts(Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return map(x, f(x)); }))}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
function gearShape(cx, cy, R, n, rot, fill) {
  const P = [];
  for (let i = 0; i < n; i += 1) { const a = rot + (i * 2 * Math.PI) / n; const w = Math.PI / n; for (const [da, rr] of [[-w * 0.5, R - 6], [-w * 0.3, R + 6], [w * 0.3, R + 6], [w * 0.5, R - 6]]) P.push([cx + rr * Math.cos(a + da), cy + rr * Math.sin(a + da)]); }
  return poly(P, { fill, width: 1.8 }) + circle(cx, cy, 6, { fill: C.bg, width: 1.8 });
}
function spinner(cx, cy, R, labels, fills) {
  let g = ''; const n = labels.length;
  labels.forEach((s, i) => {
    const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n; const a1 = a0 + (2 * Math.PI) / n; const mid = (a0 + a1) / 2;
    g += `<path d="M${cx},${cy} L${r2(cx + R * Math.cos(a0))},${r2(cy + R * Math.sin(a0))} A${R} ${R} 0 0 1 ${r2(cx + R * Math.cos(a1))},${r2(cy + R * Math.sin(a1))} Z" fill="${fills[i % fills.length]}" stroke="${C.ink}" stroke-width="2"/>`;
    g += text(cx + R * 0.66 * Math.cos(mid), cy + R * 0.66 * Math.sin(mid) + 1, s, { size: 18, weight: 700 });
  });
  return g + poly([[cx - 6, cy], [cx + 6, cy], [cx + 2, cy - R * 0.75], [cx - 2, cy - R * 0.75]], { fill: C.red, stroke: C.red, width: 1 }) + dot([cx, cy], C.ink, 6);
}

// ---------- 4.º año, part 2 (problems 41–60) ----------
def('ol-s4-041', 'Un rectángulo de 6 por 8 dibujado dentro de una circunferencia que pasa por sus cuatro vértices.', 'A 6 by 8 rectangle drawn inside a circle that passes through its four vertices.', () => {
  const k = 18; const c = [170, 125];
  return frame(340, 250, circle(c[0], c[1], 5 * k, { fill: C.soft, stroke: C.accent, width: 2.2 }) + rect(c[0] - 4 * k, c[1] - 3 * k, 8 * k, 6 * k, { fill: C.fill }) + text(c[0], c[1] + 3 * k - 14, '8', { size: 16 }) + text(c[0] + 4 * k - 14, c[1], '6', { size: 16 }));
});
def('ol-s4-042', 'Dos circunferencias con el mismo centro; el anillo entre ellas está sombreado. Una cuerda de la circunferencia grande, de 10 cm, toca a la pequeña en un solo punto.', 'Two circles with the same center; the ring between them is shaded. A 10 cm chord of the big circle touches the small one at a single point.', () => {
  const c = [170, 125]; const R = 105; const r = 62; const h = Math.sqrt(R * R - r * r);
  return frame(340, 250, circle(c[0], c[1], R, { fill: C.fill, stroke: C.accent, width: 2.2 }) + circle(c[0], c[1], r, { fill: C.bg, stroke: C.accent, width: 2.2 }) + line(c[0] - h, c[1] + r, c[0] + h, c[1] + r, { stroke: C.red, width: 2.6 }) + dot([c[0], c[1] + r]) + dot(c) + text(c[0], c[1] + r + 18, '10 cm', { size: 15, fill: C.red }));
});
def('ol-s4-043', 'Un cuadrado ABCD de 10 cm de lado, con A abajo a la izquierda y D arriba a la izquierda. E es el punto medio del lado DC. Los segmentos AE y BD se cortan en F, y el triángulo DEF está sombreado.', 'A square ABCD with 10 cm sides, with A at the bottom left and D at the top left. E is the midpoint of side DC. Segments AE and BD meet at F, and triangle DEF is shaded.', () => {
  const s = 190; const x0 = 70; const y0 = 220; const P = (x, y) => [x0 + (x * s) / 10, y0 - (y * s) / 10];
  const A = P(0, 0); const B = P(10, 0); const Cc = P(10, 10); const D = P(0, 10); const E = P(5, 10); const F = P(10 / 3, 20 / 3);
  let g = poly([A, B, Cc, D], { fill: C.soft }) + poly([D, E, F], { fill: C.fill, stroke: C.accent }) + seg(A, E, { width: 2 }) + seg(B, D, { width: 2 }) + dot(E) + dot(F);
  return frame(340, 255, g + v('A', A, -12, 10) + v('B', B, 12, 10) + v('C', Cc, 12, -8) + v('D', D, -12, -8) + v('E', E, 0, -14) + v('F', F, -16, 6) + text((A[0] + B[0]) / 2, y0 + 20, '10 cm', { size: 15 }));
});
def('ol-s4-044', 'Una circunferencia de centro O con tres puntos A, B y C sobre ella. El ángulo central AOB mide 110°. C está en el arco grande, y el ángulo ACB tiene un signo de interrogación.', 'A circle with center O and three points A, B and C on it. The central angle AOB is 110°. C is on the major arc, and angle ACB has a question mark.', () => {
  const O = [170, 130]; const R = 100; const at = (deg) => [O[0] + R * Math.cos((deg * Math.PI) / 180), O[1] - R * Math.sin((deg * Math.PI) / 180)];
  const A = at(-145); const B = at(-35); const Cc = at(100);
  let g = circle(O[0], O[1], R, { fill: C.soft, width: 2.2 }) + seg(O, A, { width: 2 }) + seg(O, B, { width: 2 }) + seg(Cc, A, { stroke: C.accent, width: 2 }) + seg(Cc, B, { stroke: C.accent, width: 2 });
  g += angle(O, A, B, '110°', { r: 22, lr: 40, size: 14 }) + angle(Cc, A, B, '?', { r: 24, lr: 42, stroke: C.red }) + dot(O) + dot(A) + dot(B) + dot(Cc);
  return frame(340, 260, g + v('O', O, -14, -4) + v('A', A, -12, 10) + v('B', B, 12, 10) + v('C', Cc, 0, -16));
});
def('ol-s4-045', 'Desde un punto P fuera de una circunferencia de centro O salen dos rectas tangentes que la tocan en A y en B; el ángulo APB mide 40°. C es un punto del arco grande AB, y el ángulo ACB tiene un signo de interrogación.', 'From a point P outside a circle with center O, two tangent lines touch it at A and B; angle APB is 40°. C is a point on the major arc AB, and angle ACB has a question mark.', () => {
  const O = [130, 130]; const R = 80; const d = R / Math.sin((20 * Math.PI) / 180); const Pp = [O[0] + d, O[1]];
  const tA = (Math.acos(R / d) * 180) / Math.PI; const at = (deg) => [O[0] + R * Math.cos((deg * Math.PI) / 180), O[1] - R * Math.sin((deg * Math.PI) / 180)];
  const A = at(tA); const B = at(-tA); const Cc = at(180);
  let g = circle(O[0], O[1], R, { fill: C.soft, width: 2.2 }) + seg(Pp, A, { width: 2 }) + seg(Pp, B, { width: 2 }) + seg(Cc, A, { stroke: C.accent, width: 2 }) + seg(Cc, B, { stroke: C.accent, width: 2 });
  g += angle(Pp, A, B, '40°', { r: 40, lr: 62, size: 14 }) + angle(Cc, B, A, '?', { r: 28, lr: 46, stroke: C.red }) + dot(O) + dot(A) + dot(B) + dot(Cc) + dot(Pp);
  return frame(400 + Math.max(0, d - 270), 260, g + v('O', O, 0, 16) + v('A', A, 0, -14) + v('B', B, 0, 16) + v('C', Cc, -14, 0) + v('P', Pp, 14, 0));
});
def('ol-s4-046', 'Un triángulo rectángulo con catetos de 5 y 12; el ángulo θ está en el vértice que no es recto y que queda al lado del cateto de 12.', 'A right triangle with legs 5 and 12; angle θ is at the non-right vertex next to the leg of 12.', () => {
  const k = 22; const R0 = [300, 200]; const T = [300 - 12 * k, 200]; const U = [300, 200 - 5 * k];
  return frame(350, 240, poly([T, R0, U], { fill: C.soft }) + right(R0, T, U) + angle(T, R0, U, 'θ', { r: 34, lr: 52, size: 16 }) + text((T[0] + R0[0]) / 2, 220, '12', { size: 16 }) + text(R0[0] + 16, (R0[1] + U[1]) / 2, '5', { size: 16 }));
});
def('ol-s4-047', 'Un plano cartesiano con una recta que pasa por los puntos marcados (0, −1) y (2, 3).', 'A coordinate plane with a line through the marked points (0, −1) and (2, 3).', () => {
  const k = 30; const ox = 90; const oy = 170; const M = (x, y) => [ox + x * k, oy - y * k];
  return frame(300, 290, plane(ox, oy, k, -2, 6, -3, 5) + curve((x) => 2 * x - 1, -1, 3, M) + dot(M(0, -1), C.ink, 5) + dot(M(2, 3), C.ink, 5));
});
def('ol-s4-048', 'Una parábola con vértice en el punto marcado (2, −1) que pasa por el punto marcado (0, 3).', 'A parabola with its vertex at the marked point (2, −1), passing through the marked point (0, 3).', () => {
  const k = 30; const ox = 80; const oy = 190; const M = (x, y) => [ox + x * k, oy - y * k];
  return frame(300, 260, plane(ox, oy, k, -2, 6, -2, 5) + curve((x) => (x - 2) ** 2 - 1, -0.45, 4.45, M) + dot(M(2, -1), C.ink, 5) + dot(M(0, 3), C.ink, 5) + text(M(2, -1)[0] + 30, M(2, -1)[1] + 4, '(2, −1)', { size: 13 }) + text(M(0, 3)[0] + 34, M(0, 3)[1] - 2, '(0, 3)', { size: 13 }));
});
def('ol-s4-049', 'La gráfica de una función f hecha de segmentos: pasa por los puntos (−3, 0), (−1, 3), (1, −1), (3, 2) y (5, 2), sobre una cuadrícula.', 'The graph of a function f made of segments: it goes through the points (−3, 0), (−1, 3), (1, −1), (3, 2) and (5, 2), on a grid.', () => {
  const k = 30; const ox = 130; const oy = 170; const M = (x, y) => [ox + x * k, oy - y * k]; const V = [[-3, 0], [-1, 3], [1, -1], [3, 2], [5, 2]];
  return frame(340, 240, plane(ox, oy, k, -3, 6, -2, 4) + `<polyline points="${pts(V.map(([x, y]) => M(x, y)))}" fill="none" stroke="${C.accent}" stroke-width="2.6" stroke-linejoin="round"/>` + V.map(([x, y]) => dot(M(x, y), C.accent, 4)).join(''));
});
def('ol-s4-050', 'Un cuadrado de lado x dentro de un cuadrado más grande, en la esquina de abajo a la izquierda; el cuadrado grande sobresale 2 por arriba y 2 por la derecha, y la parte en forma de L que sobra está sombreada.', 'A square with side x inside a larger square, in the bottom-left corner; the larger square sticks out 2 at the top and 2 on the right, and the L-shaped part left over is shaded.', () => {
  const x0 = 60; const yb = 220; const a = 140; const b = 40;
  return frame(330, 250, rect(x0, yb - a - b, a + b, a + b, { fill: C.fill }) + rect(x0, yb - a, a, a, { fill: C.bg }) + text(x0 + a / 2, yb - a / 2, 'x', { size: 20, italic: true }) + text(x0 + a / 2, yb + 18, 'x', { size: 16, italic: true }) + text(x0 + a + b / 2, yb + 18, '2', { size: 16 }) + text(x0 + a + b + 16, yb - a - b / 2, '2', { size: 16 }) + text(x0 + a + b + 16, yb - a / 2, 'x', { size: 16, italic: true }));
});
def('ol-s4-051', 'Un diagrama con tres círculos A, B y C que se cortan, dentro de un rectángulo. Solo en A hay 5; solo en B, 6; solo en C, 4; en A y B pero no en C, 3; en B y C pero no en A, 2; en A y C pero no en B, 1; en los tres, 2; fuera de los círculos, 7.', 'A diagram with three overlapping circles A, B and C inside a rectangle. Only in A there are 5; only in B, 6; only in C, 4; in A and B but not C, 3; in B and C but not A, 2; in A and C but not B, 1; in all three, 2; outside the circles, 7.', () => {
  const R = 70; const cA = [150, 105]; const cB = [230, 105]; const cC = [190, 170];
  let g = rect(20, 15, 340, 250, { fill: C.bg, width: 2 }) + circle(cA[0], cA[1], R, { fill: 'rgba(0,90,141,0.10)', stroke: C.accent }) + circle(cB[0], cB[1], R, { fill: 'rgba(58,138,92,0.10)', stroke: C.green }) + circle(cC[0], cC[1], R, { fill: 'rgba(200,66,79,0.08)', stroke: C.red });
  const n = (x, y, s) => text(x, y, s, { size: 18, weight: 700 });
  g += text(95, 50, 'A', { size: 18, italic: true, fill: C.accent }) + text(285, 50, 'B', { size: 18, italic: true, fill: C.green }) + text(258, 238, 'C', { size: 18, italic: true, fill: C.red });
  g += n(120, 95, 5) + n(262, 95, 6) + n(190, 205, 4) + n(190, 78, 3) + n(228, 150, 2) + n(152, 150, 1) + n(190, 128, 2) + n(330, 245, 7);
  return frame(380, 280, g);
});
def('ol-s4-052', 'Un reloj de agujas que marca las 9 en punto.', 'An analog clock showing 9 o’clock.', () => frame(250, 250, clock(125, 125, 105, 9, 0)));
def('ol-s4-053', 'Una máquina: a un número n se le aplica n/2 si es de la forma 2k, o 3n + 1 si es de la forma 2k + 1, y el resultado vuelve a entrar. Debajo, el comienzo de la cadena que empieza en 7: 7, 22, 11, …', 'A machine: a number n becomes n/2 if it has the form 2k, or 3n + 1 if it has the form 2k + 1, and the result goes back in. Below, the start of the chain beginning at 7: 7, 22, 11, …', () => {
  const arrowTo = (p, q, color = C.muted) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); const ux = (q[0] - p[0]) / d; const uy = (q[1] - p[1]) / d; const e = [q[0] - ux * 10, q[1] - uy * 10]; return seg(p, e, { stroke: color, width: 2.2 }) + poly([q, [e[0] - uy * 6, e[1] + ux * 6], [e[0] + uy * 6, e[1] - ux * 6]], { fill: color, stroke: color, width: 1 }); };
  const N = [70, 95]; const R = 26; const top = [200, 28, 120, 42]; const bot = [200, 118, 120, 42]; const xr = 360; const yb = 190;
  let g = circle(N[0], N[1], R, { fill: C.soft, width: 2.2 }) + text(N[0], N[1] + 1, 'n', { size: 22, italic: true });
  g += rect(...top, { fill: C.fill, stroke: C.accent, rx: 8 }) + text(top[0] + 60, top[1] + 22, 'n / 2', { size: 18, italic: true });
  g += rect(...bot, { fill: C.greenSoft, stroke: C.green, rx: 8 }) + text(bot[0] + 60, bot[1] + 22, '3n + 1', { size: 18, italic: true });
  g += arrowTo([N[0] + R, N[1] - 8], [top[0] - 2, top[1] + 21], C.accent) + arrowTo([N[0] + R, N[1] + 8], [bot[0] - 2, bot[1] + 21], C.green);
  g += text(140, 44, 'n = 2k', { size: 13, fill: C.accent }) + text(140, 150, 'n = 2k + 1', { size: 13, fill: C.green });
  g += line(top[0] + 120, top[1] + 21, xr, top[1] + 21, { stroke: C.muted, width: 2.2 }) + line(bot[0] + 120, bot[1] + 21, xr, bot[1] + 21, { stroke: C.muted, width: 2.2 });
  g += line(xr, top[1] + 21, xr, yb, { stroke: C.muted, width: 2.2 }) + line(xr, yb, N[0], yb, { stroke: C.muted, width: 2.2 }) + arrowTo([N[0], yb], [N[0], N[1] + R + 2]);
  g += text(210, 226, '7 → 22 → 11 → …', { size: 18, weight: 700 });
  return frame(400, 250, g);
});
def('ol-s4-054', 'Un gráfico de barras de las notas de 20 estudiantes: nota 1, 2 estudiantes; nota 2, 3; nota 3, 5; nota 4, 6; nota 5, 4.', 'A bar chart of the grades of 20 students: grade 1, 2 students; grade 2, 3; grade 3, 5; grade 4, 6; grade 5, 4.', () => {
  const u = 26; const ox = 60; const oy = 210; let g = '';
  for (let n = 0; n <= 6; n += 1) g += line(ox, oy - n * u, ox + 290, oy - n * u, { stroke: n ? C.grid : C.ink, width: n ? 1.4 : 2.2 }) + text(ox - 16, oy - n * u + 1, n, { size: 14, fill: C.muted });
  [2, 3, 5, 6, 4].forEach((v0, i) => { const x = ox + 22 + i * 54; g += rect(x, oy - v0 * u, 34, v0 * u, { fill: C.fill, stroke: C.accent, width: 2 }) + text(x + 17, oy + 18, i + 1, { size: 15 }); });
  return frame(380, 240, g + line(ox, oy, ox, oy - 6.4 * u, { width: 2.2 }));
});
def('ol-s4-055', 'Una ruleta dividida en 8 sectores iguales, numerados del 1 al 8, con una flecha en el centro.', 'A spinner split into 8 equal sectors, numbered 1 to 8, with an arrow in the center.', () => frame(260, 250, spinner(130, 125, 105, [1, 2, 3, 4, 5, 6, 7, 8], [C.soft, C.fill])));
def('ol-s4-056', 'Dos ruletas: la primera dividida en 3 sectores iguales con 1, 2 y 3; la segunda en 4 sectores iguales con 1, 2, 3 y 4.', 'Two spinners: the first split into 3 equal sectors with 1, 2 and 3; the second into 4 equal sectors with 1, 2, 3 and 4.', () => frame(430, 220, spinner(110, 110, 90, [1, 2, 3], [C.soft, C.fill, C.greenSoft]) + spinner(320, 110, 90, [1, 2, 3, 4], [C.soft, C.fill])));
def('ol-s4-057', 'Una cuadrícula de 4 por 4 puntos. Como ejemplo hay dos cuadrados dibujados: uno con lados horizontales y verticales, y otro inclinado.', 'A 4 by 4 grid of dots. Two example squares are drawn: one with horizontal and vertical sides, and one tilted.', () => {
  const k = 60; const x0 = 60; const y0 = 30; const P = (i, j) => [x0 + i * k, y0 + j * k]; let g = '';
  g += poly([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], { fill: 'rgba(0,90,141,0.15)', stroke: C.accent }) + poly([P(2, 1), P(3, 2), P(2, 3), P(1, 2)], { fill: 'rgba(58,138,92,0.15)', stroke: C.green });
  for (let i = 0; i < 4; i += 1) for (let j = 0; j < 4; j += 1) g += dot(P(i, j), C.ink, 6);
  return frame(300, 240, g);
});
def('ol-s4-058', 'Un circuito con una pila, una bombilla y tres interruptores: S1 está en serie, y después vienen S2 y S3 en paralelo; los tres están abiertos.', 'A circuit with a battery, a light bulb and three switches: S1 is in series, followed by S2 and S3 in parallel; all three are open.', () => {
  const sw = (x, y, label) => dot([x, y], C.ink, 4) + dot([x + 40, y], C.ink, 4) + line(x, y, x + 34, y - 18, { width: 2.4 }) + text(x + 20, y + 18, label, { size: 14, italic: true });
  let g = line(40, 60, 40, 200) + line(40, 60, 100, 60) + sw(100, 60, 'S1') + line(140, 60, 190, 60) + line(190, 30, 190, 90) + line(190, 30, 230, 30) + sw(230, 30, 'S2') + line(270, 30, 310, 30) + line(190, 90, 230, 90) + sw(230, 90, 'S3') + line(270, 90, 310, 90) + line(310, 30, 310, 90) + line(310, 60, 380, 60) + line(380, 60, 380, 200);
  g += line(40, 200, 180, 200) + line(180, 186, 180, 214, { width: 3 }) + line(192, 192, 192, 208, { width: 5 }) + line(192, 200, 260, 200);
  g += circle(290, 200, 22, { fill: '#fff6cc', stroke: C.ink, width: 2.2 }) + line(274, 184, 306, 216, { width: 1.6 }) + line(306, 184, 274, 216, { width: 1.6 }) + line(312, 200, 380, 200);
  return frame(420, 240, g);
});
def('ol-s4-059', 'Una cuadrícula de 4 por 4 vacía con pistas. A la izquierda de las filas, de arriba abajo: «1 2», «1 1», «2» y «1». Encima de las columnas, de izquierda a derecha: «1 2», «2», «1» y «2».', 'An empty 4 by 4 grid with clues. Left of the rows, top to bottom: “1 2”, “1 1”, “2” and “1”. Above the columns, left to right: “1 2”, “2”, “1” and “2”.', () => {
  const k = 50; const x0 = 100; const y0 = 80; let g = grid(x0, y0, 4, 4, k);
  ['1 2', '1 1', '2', '1'].forEach((s, r) => { g += text(x0 - 16, y0 + r * k + k / 2 + 1, s, { size: 18, weight: 700, fill: C.accent, anchor: 'end' }); });
  [['1', '2'], ['2'], ['1'], ['2']].forEach((col, c) => col.forEach((s, i) => { g += text(x0 + c * k + k / 2, y0 - 12 - (col.length - 1 - i) * 22, s, { size: 18, weight: 700, fill: C.accent }); }));
  return frame(330, 300, g);
});
def('ol-s4-060', 'Un cuadrado de 8 cm de lado; uniendo los puntos medios de sus lados se forma un segundo cuadrado, con el segundo un tercero, y así hasta cuatro cuadrados.', 'A square with 8 cm sides; joining the midpoints of its sides makes a second square, the second makes a third, and so on up to four squares.', () => {
  const c = [150, 130]; let half = 100; let g = ''; let rot = 0;
  for (let i = 0; i < 4; i += 1) { const V = [0, 1, 2, 3].map((j) => { const a = rot + Math.PI / 4 + (j * Math.PI) / 2; return [c[0] + half * Math.SQRT2 * Math.cos(a), c[1] + half * Math.SQRT2 * Math.sin(a)]; }); g += poly(V, { fill: i % 2 ? C.soft : C.fill, width: 2 }); half /= Math.SQRT2; rot += Math.PI / 4; }
  return frame(300, 270, g + text(150, 250, '8 cm', { size: 15 }));
});

// ---------- 5.º año, part 2 (problems 41–60) ----------
def('ol-s5-041', 'Una circunferencia de radio 1 con centro en el origen y un punto P sobre ella; el ángulo entre el eje x positivo y el radio OP mide 150°.', 'A circle of radius 1 centered at the origin and a point P on it; the angle from the positive x-axis to radius OP is 150°.', () => {
  const O = [170, 130]; const R = 95; const a = (150 * Math.PI) / 180; const Pp = [O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)];
  let g = line(40, O[1], 300, O[1], { width: 1.8 }) + line(O[0], 20, O[0], 240, { width: 1.8 }) + circle(O[0], O[1], R, { stroke: C.accent, width: 2.2 }) + seg(O, Pp, { width: 2.4 }) + line(Pp[0], Pp[1], Pp[0], O[1], { stroke: C.muted, dash: '5 5', width: 1.6 });
  g += angle(O, [O[0] + 40, O[1]], Pp, '', { r: 24 }) + text(O[0] + 44, O[1] - 30, '150°', { size: 14, fill: C.accent }) + dot(Pp, C.red, 5) + dot(O);
  return frame(340, 260, g + v('P', Pp, -10, -14) + v('O', O, 12, 14) + text(O[0] + R + 8, O[1] + 14, '1', { size: 13, fill: C.muted }) + text(305, O[1] - 10, 'x', { size: 14, italic: true }) + text(O[0] + 12, 26, 'y', { size: 14, italic: true }));
});
def('ol-s5-042', 'Un triángulo con dos lados de 5 y 8 y un ángulo de 60° entre ellos; el tercer lado tiene un signo de interrogación.', 'A triangle with two sides of 5 and 8 and a 60° angle between them; the third side has a question mark.', () => {
  const d = Math.PI / 180; const P = place([[0, 0], [8, 0], [5 * Math.cos(60 * d), 5 * Math.sin(60 * d)]], 360, 230);
  return frame(360, 230, poly(P, { fill: C.soft }) + angle(P[0], P[1], P[2], '60°', { r: 26, lr: 46, size: 14 }) + side(P[0], P[1], '8', -18, { size: 16 }) + side(P[2], P[0], '5', -16, { size: 16 }) + side(P[1], P[2], '?', -18, { fill: C.red }));
});
def('ol-s5-043', 'Dos circunferencias de radio 4; cada una pasa por el centro de la otra. La región común, con forma de lente, está sombreada.', 'Two circles of radius 4; each passes through the center of the other. The shared lens-shaped region is shaded.', () => {
  const R = 80; const c1 = [150, 125]; const c2 = [230, 125]; const h = R * Math.sin(Math.PI / 3);
  const lens = `<path d="M190,${125 - h} A${R} ${R} 0 0 1 190,${125 + h} A${R} ${R} 0 0 1 190,${125 - h} Z" fill="${C.fill}" stroke="none"/>`;
  return frame(380, 250, lens + circle(c1[0], c1[1], R, { stroke: C.accent, width: 2.2 }) + circle(c2[0], c2[1], R, { stroke: C.accent, width: 2.2 }) + dot(c1) + dot(c2) + seg(c1, [c1[0] - R, c1[1]], { stroke: C.muted, dash: '5 4', width: 1.6 }) + text(c1[0] - R / 2, c1[1] - 12, '4', { size: 15 }));
});
def('ol-s5-044', 'Un cubo de arista 2. En una esquina, los tres vértices vecinos a ella están unidos formando un triángulo sombreado, cuyos lados son diagonales de las caras.', 'A cube with edge 2. At one corner, the three vertices next to it are joined into a shaded triangle whose sides are face diagonals.', () => {
  const P = iso(150, 145, 85); const p = (x, y, z) => P([x, y, z]); let g = box(P, 1, 1, 1, [C.bg, C.bg, C.bg]);
  const T = [p(0, 1, 1), p(1, 0, 1), p(1, 1, 0)];
  g += poly(T, { fill: 'rgba(0,90,141,0.22)', stroke: C.accent, width: 2.4 }) + dot(p(1, 1, 1), C.red, 5);
  return frame(300, 300, g + side(p(1, 1, 0), p(1, 0, 0), '2', -14, { size: 15 }));
});
def('ol-s5-045', 'Una semicircunferencia de radio 5 con un cuadrado dentro: un lado del cuadrado está sobre el diámetro y los dos vértices de arriba tocan el arco. El cuadrado está sombreado.', 'A semicircle of radius 5 with a square inside: one side of the square lies on the diameter and the two top vertices touch the arc. The square is shaded.', () => {
  const k = 26; const c = [190, 200]; const R = 5 * k; const s = Math.sqrt(20) * k;
  return frame(380, 240, `<path d="M${c[0] - R},${c[1]} A${R} ${R} 0 0 1 ${c[0] + R},${c[1]} Z" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.2"/>` + rect(c[0] - s / 2, c[1] - s, s, s, { fill: C.fill, stroke: C.accent }) + dot(c) + seg(c, [c[0] + R, c[1]], { stroke: C.red, width: 2.2 }) + text(c[0] + R / 2 + 26, c[1] + 16, '5', { size: 15, fill: C.red }));
});
def('ol-s5-046', 'Un cilindro de radio 3 cm y altura 4 cm.', 'A cylinder with radius 3 cm and height 4 cm.', () => frame(300, 260, cylinder(140, 50, 80, 24, 150) + line(140, 50, 220, 50, { stroke: C.red, width: 2.2 }) + text(180, 38, '3 cm', { size: 15, fill: C.red }) + line(240, 50, 240, 200, { stroke: C.muted }) + text(266, 125, '4 cm', { size: 15 })));
def('ol-s5-047', 'La gráfica de una función exponencial y = a · b^x que pasa por los puntos marcados (0, 3) y (1, 6).', 'The graph of an exponential function y = a · b^x through the marked points (0, 3) and (1, 6).', () => {
  const k = 26; const ox = 120; const oy = 230; const M = (x, y) => [ox + x * k, oy - y * k];
  return frame(300, 270, plane(ox, oy, k, -4, 5, 0, 8) + curve((x) => 3 * 2 ** x, -4, 1.4, M) + dot(M(0, 3), C.ink, 5) + dot(M(1, 6), C.ink, 5));
});
def('ol-s5-048', 'Las gráficas de y = |x − 2| − 1 (una V con vértice en (2, −1)) y de la recta horizontal y = 2, en un plano cartesiano.', 'The graphs of y = |x − 2| − 1 (a V with vertex at (2, −1)) and of the horizontal line y = 2, on a coordinate plane.', () => {
  const k = 26; const ox = 90; const oy = 160; const M = (x, y) => [ox + x * k, oy - y * k];
  return frame(340, 230, plane(ox, oy, k, -3, 8, -2, 4) + curve((x) => Math.abs(x - 2) - 1, -2.5, 6.5, M) + curve(() => 2, -3, 8, M, { stroke: C.green, n: 2 }) + text(M(7.4, 2)[0], M(7.4, 2)[1] - 12, 'y = 2', { size: 13, fill: C.green }));
});
def('ol-s5-049', 'La gráfica de un polinomio de grado 3 que corta al eje x en −2, 1 y 3, y al eje y en 6.', 'The graph of a degree-3 polynomial that crosses the x-axis at −2, 1 and 3, and the y-axis at 6.', () => {
  const kx = 30; const ky = 10; const ox = 130; const oy = 150; const M = (x, y) => [ox + x * kx, oy - y * ky];
  let g = line(20, oy, 330, oy, { width: 1.8 }) + line(ox, 20, ox, 260, { width: 1.8 });
  for (let i = -3; i <= 6; i += 1) if (i) g += line(M(i, 0)[0], oy - 4, M(i, 0)[0], oy + 4, { width: 1.4 }) + text(M(i, 0)[0], oy + 15, i, { size: 11, fill: C.muted });
  g += curve((x) => (x + 2) * (x - 1) * (x - 3), -2.45, 3.75, M) + dot(M(0, 6), C.ink, 5) + text(M(0, 6)[0] + 14, M(0, 6)[1] - 10, '6', { size: 14 });
  return frame(350, 280, g + text(335, oy - 10, 'x', { size: 14, italic: true }) + text(ox + 12, 24, 'y', { size: 14, italic: true }));
});
def('ol-s5-050', 'Una recta que pasa por los puntos marcados (−1, 5) y (3, −3), en un plano cartesiano.', 'A line through the marked points (−1, 5) and (3, −3), on a coordinate plane.', () => {
  const k = 26; const ox = 130; const oy = 160; const M = (x, y) => [ox + x * k, oy - y * k];
  return frame(320, 300, plane(ox, oy, k, -3, 5, -4, 5) + curve((x) => -2 * x + 3, -1.5, 3.5, M) + dot(M(-1, 5), C.ink, 5) + dot(M(3, -3), C.ink, 5) + text(M(-1, 5)[0] - 34, M(-1, 5)[1], '(−1, 5)', { size: 13 }) + text(M(3, -3)[0] + 36, M(3, -3)[1], '(3, −3)', { size: 13 }));
});
def('ol-s5-051', 'Una pirámide de tres filas de ladrillos. Abajo: 2, 4 y 8; la fila del medio está vacía; el ladrillo de arriba tiene un signo de interrogación.', 'A three-row brick pyramid. Bottom: 2, 4 and 8; the middle row is empty; the top brick has a question mark.', () => {
  const w = 80; const h = 42; const cx = 160; const yb = 170; let g = '';
  [['2', '4', '8'], ['', ''], ['?']].forEach((row, r) => row.forEach((s, i) => { const x = cx - (row.length * w) / 2 + i * w; const y = yb - (r + 1) * h; g += rect(x, y, w, h, { fill: s && s !== '?' ? C.soft : C.bg, width: 2 }) + (s ? text(x + w / 2, y + h / 2 + 1, s, { size: 20, fill: s === '?' ? C.red : C.ink }) : ''); }));
  return frame(320, 200, g);
});
def('ol-s5-052', 'Un rectángulo de 120 cm por 84 cm; en una esquina hay un cuadrado punteado que representa una baldosa.', 'A 120 cm by 84 cm rectangle; in one corner there is a dashed square standing for a tile.', () => {
  const k = 2; const x0 = 50; const y0 = 25;
  return frame(340, 230, rect(x0, y0, 120 * k, 84 * k, { fill: C.soft }) + rect(x0, y0, 24, 24, { fill: C.fill, stroke: C.accent, width: 1.8 }).replace('/>', ' stroke-dasharray="5 4"/>') + text(x0 + 60 * k, y0 + 84 * k + 18, '120 cm', { size: 15 }) + text(x0 + 120 * k + 28, y0 + 42 * k, '84 cm', { size: 15 }));
});
def('ol-s5-053', 'Seis lámparas en fila: de izquierda a derecha, encendida, apagada, encendida, encendida, apagada, encendida.', 'Six lamps in a row: from left to right, on, off, on, on, off, on.', () => {
  let g = ''; [1, 0, 1, 1, 0, 1].forEach((on, i) => { const x = 50 + i * 72; const y = 62; if (on) for (let k = 0; k < 8; k += 1) { const a = (k * Math.PI) / 4; g += line(x + 28 * Math.cos(a), y + 28 * Math.sin(a), x + 36 * Math.cos(a), y + 36 * Math.sin(a), { stroke: '#e0a800', width: 2.4 }); } g += circle(x, y, 21, { fill: on ? '#ffd84d' : '#d6dbe1', stroke: on ? '#b58900' : C.muted, width: 2.4 }) + text(x, y + 54, 2 ** (5 - i), { size: 14, fill: C.muted }); });
  return frame(480, 140, g);
});
def('ol-s5-054', 'Un diagrama de puntos de 10 notas sobre una recta del 4 al 10: un punto en 4, dos en 5, tres en 6, dos en 7, uno en 8 y uno en 10.', 'A dot plot of 10 scores on a line from 4 to 10: one dot at 4, two at 5, three at 6, two at 7, one at 8 and one at 10.', () => {
  const x = (n) => 40 + (n - 4) * 50; let g = line(25, 160, 355, 160, { width: 2.2 });
  for (let n = 4; n <= 10; n += 1) g += line(x(n), 154, x(n), 166, { width: 2 }) + text(x(n), 182, n, { size: 15 });
  for (const [n, c] of [[4, 1], [5, 2], [6, 3], [7, 2], [8, 1], [10, 1]]) for (let i = 0; i < c; i += 1) g += dot([x(n), 140 - i * 24], C.accent, 9);
  return frame(380, 200, g);
});
def('ol-s5-055', 'Una tabla de 6 por 6 con las sumas de dos dados: las filas son el primer dado (1 a 6), las columnas el segundo (1 a 6), y cada casilla tiene la suma.', 'A 6 by 6 table of the sums of two dice: rows are the first die (1 to 6), columns the second (1 to 6), and each square holds the sum.', () => {
  const k = 38; const x0 = 58; const y0 = 50; let g = '';
  for (let i = 1; i <= 6; i += 1) { g += text(x0 + (i - 0.5) * k, y0 - 16, i, { size: 15, weight: 700, fill: C.accent }) + text(x0 - 18, y0 + (i - 0.5) * k + 1, i, { size: 15, weight: 700, fill: C.accent }); for (let j = 1; j <= 6; j += 1) g += text(x0 + (j - 0.5) * k, y0 + (i - 0.5) * k + 1, i + j, { size: 15 }); }
  return frame(310, 300, grid(x0, y0, 6, 6, k, C.muted) + g + text(x0 - 22, y0 - 18, '+', { size: 18, weight: 700 }));
});
def('ol-s5-056', 'Un cubo con dos vértices opuestos marcados: A abajo a la izquierda en la cara de adelante y B arriba a la derecha en la cara de atrás, en los extremos de una diagonal del cubo.', 'A cube with two opposite vertices marked: A at the bottom left of the front face and B at the top right of the back face, at the ends of a diagonal of the cube.', () => {
  const s0 = 150; const dx = 70; const dy = -55; const fx = 44; const fy = 236; // front face bottom-left at (fx, fy)
  const F = (x, y) => [fx + x * s0, fy - y * s0]; const Bk = (x, y) => [fx + dx + x * s0, fy + dy - y * s0];
  let g = seg(Bk(0, 0), Bk(1, 0), { stroke: C.muted, dash: '6 5', width: 1.8 }) + seg(Bk(0, 0), Bk(0, 1), { stroke: C.muted, dash: '6 5', width: 1.8 }) + seg(Bk(0, 0), F(0, 0), { stroke: C.muted, dash: '6 5', width: 1.8 });
  g += poly([F(0, 1), F(1, 1), Bk(1, 1), Bk(0, 1)], { fill: C.fill }) + poly([F(1, 0), Bk(1, 0), Bk(1, 1), F(1, 1)], { fill: '#dbe8f1' }) + poly([F(0, 0), F(1, 0), F(1, 1), F(0, 1)], { fill: C.soft });
  const A = F(0, 0); const B = Bk(1, 1);
  return frame(316, 290, g + dot(A, C.red, 6) + dot(B, C.red, 6) + v('A', A, -14, 10, { italic: false, weight: 700 }) + v('B', B, 14, -10, { italic: false, weight: 700 }));
});
def('ol-s5-057', 'Un hexágono convexo irregular con todas sus diagonales trazadas.', 'An irregular convex hexagon with all its diagonals drawn.', () => {
  const H = [[0, 0], [5, -1], [9, 2], [8, 7], [3, 8], [-1, 4]].map(([x, y]) => [80 + x * 24, 220 - (y + 1) * 21]);
  let g = poly(H, { fill: C.soft });
  for (let i = 0; i < 6; i += 1) for (let j = i + 2; j < 6; j += 1) { if (i === 0 && j === 5) continue; g += seg(H[i], H[j], { stroke: C.accent, width: 1.6 }); }
  return frame(360, 240, g + H.map((p) => dot(p)).join(''));
});
def('ol-s5-058', 'Cinco ruedas dentadas en fila, cada una engranada con la siguiente; la primera, a la izquierda, gira en el sentido de las agujas del reloj (flecha).', 'Five gears in a row, each meshing with the next; the first one, on the left, turns clockwise (arrow).', () => {
  let g = ''; const R = 34;
  for (let i = 0; i < 5; i += 1) g += gearShape(55 + i * (2 * R + 3), 95, R, 12, i % 2 ? Math.PI / 12 : 0, i % 2 ? C.fill : C.soft);
  g += `<path d="M30,48 A48 48 0 0 1 82,50" fill="none" stroke="${C.red}" stroke-width="2.6"/>` + poly([[86, 52], [74, 42], [76, 57]], { fill: C.red, stroke: C.red, width: 1 });
  g += text(55 + 4 * (2 * R + 3), 95, '?', { size: 20, fill: C.red, weight: 700 });
  return frame(420, 170, g);
});
def('ol-s5-059', 'Una cuadrícula de 4 por 4. La esquina de arriba a la derecha tiene un 2. Hay tres signos de desigualdad: en la columna 3, la casilla de la fila 3 es mayor que la de la fila 4; en la fila 4, la casilla de la columna 2 es menor que la de la columna 3, y la de la columna 3 es mayor que la de la columna 4. La esquina de arriba a la izquierda está sombreada con un signo de interrogación.', 'A 4 by 4 grid. The top-right corner has a 2. There are three inequality signs: in column 3, the square in row 3 is greater than the one in row 4; in row 4, the square in column 2 is less than the one in column 3, and the one in column 3 is greater than the one in column 4. The top-left corner is shaded with a question mark.', () => {
  const k = 58; const x0 = 40; const y0 = 20; let g = rect(x0, y0, k, k, { fill: C.fill, width: 0 }) + grid(x0, y0, 4, 4, k);
  g += text(x0 + 3.5 * k, y0 + 0.5 * k + 1, '2', { size: 26, weight: 700 }) + text(x0 + 0.5 * k, y0 + 0.5 * k + 1, '?', { size: 26, fill: C.red });
  const sign = (x, y, s, rot = 0) => `<g transform="translate(${r2(x)},${r2(y)}) rotate(${rot})">${rect(-11, -11, 22, 22, { fill: C.bg, width: 0 })}${text(0, 1, s, { size: 22, weight: 700, fill: C.accent })}</g>`;
  g += sign(x0 + 2.5 * k, y0 + 3 * k, '>', 90) + sign(x0 + 2 * k, y0 + 3.5 * k, '<') + sign(x0 + 3 * k, y0 + 3.5 * k, '>');
  return frame(312, 272, g);
});
def('ol-s5-060', 'Las cinco primeras filas del triángulo de Pascal: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1. Cada número es la suma de los dos que tiene encima.', 'The first five rows of Pascal’s triangle: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1. Each number is the sum of the two above it.', () => {
  const rows = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]; let g = '';
  rows.forEach((row, r) => row.forEach((n, i) => { const x = 170 + (i - (row.length - 1) / 2) * 52; const y = 30 + r * 38; g += circle(x, y, 17, { fill: C.soft, stroke: C.accent, width: 1.8 }) + text(x, y + 1, n, { size: 16, weight: 700 }); }));
  return frame(340, 228, g + text(170, 212, '⋮', { size: 20, fill: C.muted }));
});

export const ALTS = A;
export const IDS = Object.keys(F);
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
if (isMain) {
  fs.mkdirSync(OUT, { recursive: true });
  for (const id of IDS) fs.writeFileSync(path.join(OUT, `${id}.svg`), F[id]());
  console.log(`Wrote ${IDS.length} figures to ${OUT}`);
}
