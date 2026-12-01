// Figures for the SAT geometry guides (owner's review, 2026-11-12): how to picture and
// draw each idea. Same palette as the SAT figures. Most carry no words (letters,
// numbers, angles), so one SVG serves both languages; the one with words (the names of
// the sides for sine, cosine and tangent) has a file per language.
//
//   node scripts/guides/geometry-figures.mjs
//
// Output: public/guide-images/<name>.svg
import fs from 'fs';
import path from 'path';

const OUT = 'public/guide-images';
const C = {
  bg: '#ffffff', border: '#e2e8f0', ink: '#1e293b', muted: '#64748b',
  accent: '#005a8d', fill: '#cfe3f0', soft: '#eef4f8', green: '#3a8a5c', greenSoft: '#dcefe3', grid: '#e5e9f0',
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
const dot = (x, y, c = C.ink) => circle(x, y, 4, { fill: c, stroke: c, width: 1 });
const text = (x, y, s, { size = 19, anchor = 'middle', fill = C.ink, italic = false } = {}) =>
  `<text x="${r2(x)}" y="${r2(y)}" font-size="${size}" text-anchor="${anchor}" dominant-baseline="middle" fill="${fill}"${italic ? ' font-style="italic"' : ''}>${String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
const v = (s, x, y, o = {}) => text(x, y, s, { italic: true, ...o }); // a variable or point name
const frame = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}">`
  + `<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="10" fill="${C.bg}" stroke="${C.border}"/>${body}</svg>\n`;
function sideLabel([x1, y1], [x2, y2], s, off = 18, o = {}) {
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2; const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
  return text(mx + (dy / len) * off, my - (dx / len) * off, s, o);
}
function arc(vx, vy, a1, a2, r, { stroke = C.accent, width = 2 } = {}) {
  let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
  const p1 = [vx + r * Math.cos(a1), vy + r * Math.sin(a1)]; const p2 = [vx + r * Math.cos(a1 + d), vy + r * Math.sin(a1 + d)];
  return { svg: `<path d="M${r2(p1[0])},${r2(p1[1])} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${r2(p2[0])},${r2(p2[1])}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`, mid: a1 + d / 2 };
}
function angle(v0, a, b, label, { r = 28, lr = 50, stroke = C.accent, size = 17 } = {}) {
  const a1 = Math.atan2(a[1] - v0[1], a[0] - v0[0]); const a2 = Math.atan2(b[1] - v0[1], b[0] - v0[0]);
  const { svg, mid } = arc(v0[0], v0[1], a1, a2, r, { stroke });
  return svg + (label ? text(v0[0] + lr * Math.cos(mid), v0[1] + lr * Math.sin(mid), label, { size, fill: stroke }) : '');
}
function rightMark(v0, a, b, s = 14) {
  const u = (p) => { const dx = p[0] - v0[0]; const dy = p[1] - v0[1]; const l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  const [ux, uy] = u(a); const [wx, wy] = u(b);
  return `<polyline points="${pts([[v0[0] + ux * s, v0[1] + uy * s], [v0[0] + (ux + wx) * s, v0[1] + (uy + wy) * s], [v0[0] + wx * s, v0[1] + wy * s]])}" fill="none" stroke="${C.accent}" stroke-width="1.8"/>`;
}
const iso = (ox, oy, s) => ([x, y, z]) => [ox + (x - y) * s * Math.cos(Math.PI / 6), oy + (x + y) * s * Math.sin(Math.PI / 6) - z * s];
function cylinder(cx, top, rx, ry, h, { fill = C.soft } = {}) {
  const bot = top + h;
  return `<path d="M${cx - rx},${top} L${cx - rx},${bot} A${rx} ${ry} 0 0 0 ${cx + rx},${bot} L${cx + rx},${top}" fill="${fill}" stroke="${C.ink}" stroke-width="2.2"/>`
    + `<path d="M${cx - rx},${bot} A${rx} ${ry} 0 0 1 ${cx + rx},${bot}" fill="none" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>`
    + `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${C.fill}" stroke="${C.ink}" stroke-width="2.2"/>`;
}

const FIG = {};

// ---------- Area and volume ----------
FIG['area-composite'] = () => {
  const k = 30; const x = 70; const y = 30;
  const P = ([a, b]) => [x + a * k, y + b * k];
  let g = poly([[0, 0], [4, 0], [4, 3], [8, 3], [8, 6], [0, 6]].map(P), { fill: C.soft });
  g += line(...P([0, 3]), ...P([4, 3]), { stroke: C.accent, width: 2, dash: '7 6' });
  g += v('A₁', ...P([2, 1.5]), { fill: C.accent }) + v('A₂', ...P([4, 4.5]), { fill: C.accent });
  g += text(...P([4, 6.75]), '8') + text(...P([-0.6, 3]), '6') + text(...P([2, -0.5]), '4') + text(...P([8.55, 4.5]), '3');
  return frame(350, 250, g);
};
FIG['area-solids'] = () => {
  const P = iso(95, 120, 26);
  const box = (a, b, c) => {
    const p = (x2, y2, z) => P([x2, y2, z]);
    return poly([p(0, 0, c), p(a, 0, c), p(a, b, c), p(0, b, c)], { fill: C.soft })
      + poly([p(0, b, 0), p(a, b, 0), p(a, b, c), p(0, b, c)], { fill: C.fill })
      + poly([p(a, 0, 0), p(a, b, 0), p(a, b, c), p(a, 0, c)], { fill: '#dbe8f1' });
  };
  let g = box(3, 2, 3);
  const [l1x, l1y] = P([0, 2, 0]); const [l2x, l2y] = P([3, 2, 0]); const [w2x, w2y] = P([3, 0, 0]);
  g += v('ℓ', (l1x + l2x) / 2 - 8, (l1y + l2y) / 2 + 18) + v('w', (l2x + w2x) / 2 + 16, (l2y + w2y) / 2 + 14);
  const [hx, hy] = P([0, 2, 0]); const [, hy2] = P([0, 2, 3]); g += v('h', hx - 16, (hy + hy2) / 2);
  // cylinder
  const cx = 300; const top = 60;
  g += cylinder(cx, top, 52, 15, 130);
  g += line(cx, top, cx + 52, top, { stroke: C.accent, width: 2 }) + dot(cx, top, C.accent) + v('r', cx + 26, top - 26, { fill: C.accent });
  g += line(cx + 70, top, cx + 70, top + 130, { stroke: C.muted, width: 1.6 }) + v('h', cx + 84, top + 65);
  // cone
  const qx = 480; const base = 190; const apex = 56;
  g += `<path d="M${qx - 50},${base} L${qx},${apex} L${qx + 50},${base} A50 14 0 0 1 ${qx - 50},${base}" fill="${C.soft}" stroke="${C.ink}" stroke-width="2.2"/>`;
  g += `<path d="M${qx - 50},${base} A50 14 0 0 1 ${qx + 50},${base}" fill="none" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
  g += line(qx, apex, qx, base, { stroke: C.muted, width: 1.6, dash: '6 5' }) + line(qx, base, qx + 50, base, { stroke: C.accent, width: 2 }) + dot(qx, base, C.accent);
  g += v('h', qx - 12, (apex + base) / 2 + 10) + v('r', qx + 25, base + 24, { fill: C.accent });
  return frame(570, 240, g);
};
FIG['area-scale'] = () => {
  const cube = (ox, oy, s, n) => {
    const P = iso(ox, oy, s / n);
    let g = poly([P([0, 0, n]), P([n, 0, n]), P([n, n, n]), P([0, n, n])], { fill: C.soft })
      + poly([P([0, n, 0]), P([n, n, 0]), P([n, n, n]), P([0, n, n])], { fill: C.fill })
      + poly([P([n, 0, 0]), P([n, n, 0]), P([n, n, n]), P([n, 0, n])], { fill: '#dbe8f1' });
    for (let i = 1; i < n; i += 1) {
      g += line(...P([i, 0, n]), ...P([i, n, n]), { width: 1.2 }) + line(...P([0, i, n]), ...P([n, i, n]), { width: 1.2 })
        + line(...P([i, n, 0]), ...P([i, n, n]), { width: 1.2 }) + line(...P([0, n, i]), ...P([n, n, i]), { width: 1.2 })
        + line(...P([n, i, 0]), ...P([n, i, n]), { width: 1.2 }) + line(...P([n, 0, i]), ...P([n, n, i]), { width: 1.2 });
    }
    const [ax, ay] = P([0, n, 0]); const [bx, by] = P([n, n, 0]);
    return g + v(n === 1 ? 'a' : '2a', (ax + bx) / 2 - 8, (ay + by) / 2 + 20);
  };
  return frame(420, 300, cube(100, 180, 60, 1) + cube(280, 160, 120, 2) + text(178, 168, '→', { size: 28, fill: C.muted }));
};
FIG['area-example'] = () => {
  const cx = 150; const top = 50;
  let g = cylinder(cx, top, 70, 19, 140);
  g += line(cx, top, cx + 70, top, { stroke: C.accent, width: 2 }) + dot(cx, top, C.accent) + text(cx + 35, top - 32, '3', { fill: C.accent });
  g += line(cx + 92, top, cx + 92, top + 140, { stroke: C.muted, width: 1.6 }) + text(cx + 108, top + 70, '5');
  return frame(300, 240, g);
};

// ---------- Lines, angles and triangles ----------
FIG['lines-parallel'] = () => {
  let g = line(40, 80, 440, 80, { width: 2.4 }) + line(40, 180, 440, 180, { width: 2.4 });
  const mark = (x, y) => `<path d="M${x - 6},${y - 6} L${x + 2},${y} L${x - 6},${y + 6}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  g += mark(400, 80) + mark(400, 180);
  const T1 = [180, 40]; const T2 = [300, 220];
  g += line(...T1, ...T2, { width: 2.4 });
  const at = (y) => [T1[0] + ((y - T1[1]) / (T2[1] - T1[1])) * (T2[0] - T1[0]), y];
  const P = at(80); const Q = at(180); const dir = Math.atan2(T2[1] - T1[1], T2[0] - T1[0]);
  for (const X of [P, Q]) {
    g += arc(X[0], X[1], 0, dir + Math.PI, 26).svg; // upper-right angle: alpha
  }
  g += arc(P[0], P[1], Math.PI, dir, 26).svg; // lower-left at P (vertical to alpha)
  g += text(P[0] + 40, P[1] - 18, 'α', { fill: C.accent, italic: true }) + text(Q[0] + 40, Q[1] - 18, 'α', { fill: C.accent, italic: true }) + text(P[0] - 40, P[1] + 20, 'α', { fill: C.accent, italic: true });
  g += arc(Q[0], Q[1], dir + Math.PI, Math.PI, 26, { stroke: C.green }).svg + text(Q[0] - 42, Q[1] - 18, 'β', { fill: C.green, italic: true });
  g += text(120, 236, 'α + β = 180°', { size: 16, fill: C.muted });
  return frame(480, 260, g);
};
FIG['lines-exterior'] = () => {
  const A = [50, 200]; const B = [260, 200]; const Cc = [130, 60]; const E = [360, 200];
  let g = poly([A, B, Cc], { fill: C.soft }) + line(...B, ...E, { width: 2.2, dash: '7 6' });
  g += angle(A, B, Cc, 'a', { stroke: C.accent }) + angle(Cc, A, B, 'b', { stroke: C.green, r: 24, lr: 44 });
  g += angle(B, E, Cc, 'a + b', { stroke: C.ink, r: 30, lr: 62, size: 17 });
  return frame(400, 240, g + v('A', A[0] - 14, A[1] + 14) + v('B', B[0], B[1] + 22) + v('C', Cc[0] - 6, Cc[1] - 18));
};
FIG['lines-similar'] = () => {
  const tri = (ox, oy, k) => [[ox, oy], [ox + 4 * k, oy], [ox + 1.4 * k, oy - 2.6 * k]];
  const t1 = tri(40, 190, 30); const t2 = tri(230, 210, 48);
  const sides = (t, labels) => sideLabel(t[0], t[1], labels[0], -20) + sideLabel(t[1], t[2], labels[1], -20) + sideLabel(t[2], t[0], labels[2], -20);
  let g = poly(t1, { fill: C.soft }) + poly(t2, { fill: C.soft });
  for (const t of [t1, t2]) g += angle(t[0], t[1], t[2], '', { r: 22 }) + angle(t[1], t[2], t[0], '', { r: 22, stroke: C.green });
  g += sides(t1, ['4', '3', '2']) + sides(t2, ['8', '6', '4']);
  return frame(470, 240, g + text(180, 120, '×2', { size: 18, fill: C.muted }));
};
FIG['lines-example'] = () => {
  const A = [50, 200]; const B = [270, 200]; const E = [370, 200];
  const tA = Math.tan(50 * Math.PI / 180); const tB = Math.tan(65 * Math.PI / 180);
  const xc = (tB * (B[0] - A[0])) / (tA + tB); const Cc = [A[0] + xc, A[1] - xc * tA];
  let g = poly([A, B, Cc], { fill: C.soft }) + line(...B, ...E, { width: 2.2, dash: '7 6' });
  g += angle(A, B, Cc, '50°') + angle(Cc, A, B, '65°', { r: 24, lr: 46 }) + angle(B, Cc, A, '?', { r: 24, lr: 44 }) + angle(B, E, Cc, '?', { r: 30, lr: 50, stroke: C.ink });
  return frame(410, 240, g);
};

// ---------- Right triangles and trigonometry ----------
const RT = { A: [60, 200], B: [330, 200], C: [330, 50] };
FIG['trig-pythagoras'] = () => {
  const { A, B, C: Cc } = RT;
  return frame(400, 250, poly([A, B, Cc], { fill: C.soft }) + rightMark(B, A, Cc) + v('a', (A[0] + B[0]) / 2, B[1] + 24) + v('b', B[0] + 20, (B[1] + Cc[1]) / 2) + v('c', (A[0] + Cc[0]) / 2 - 14, (A[1] + Cc[1]) / 2 - 16, { fill: C.accent }));
};
FIG['trig-special'] = () => {
  const s = 120;
  const A = [50, 200]; const B = [50 + s, 200]; const Cc = [50 + s, 200 - s];
  let g = poly([A, B, Cc], { fill: C.soft }) + rightMark(B, A, Cc) + angle(A, B, Cc, '45°', { r: 30, lr: 52 }) + angle(Cc, A, B, '45°', { r: 26, lr: 46 });
  g += text((A[0] + B[0]) / 2, B[1] + 22, '1') + text(B[0] + 16, (B[1] + Cc[1]) / 2, '1') + text((A[0] + Cc[0]) / 2 - 18, (A[1] + Cc[1]) / 2 - 12, '√2', { fill: C.accent });
  const D = [270, 200]; const E = [270 + s * Math.sqrt(3), 200]; const F = [270 + s * Math.sqrt(3), 200 - s];
  g += poly([D, E, F], { fill: C.soft }) + rightMark(E, D, F) + angle(D, E, F, '30°', { r: 34, lr: 60 }) + angle(F, D, E, '60°', { r: 24, lr: 44 });
  g += text((D[0] + E[0]) / 2, E[1] + 22, '√3') + text(E[0] + 16, (E[1] + F[1]) / 2, '1') + text((D[0] + F[0]) / 2 - 10, (D[1] + F[1]) / 2 - 16, '2', { fill: C.accent });
  return frame(510, 240, g);
};
const ratioFig = (opp, adj, hyp) => () => {
  const { A, B, C: Cc } = RT;
  let g = poly([A, B, Cc], { fill: C.soft }) + rightMark(B, A, Cc) + angle(A, B, Cc, 'θ', { r: 40, lr: 60, size: 20 });
  g += text((A[0] + B[0]) / 2, B[1] + 24, adj, { size: 17 }) + text(B[0] + 16, (B[1] + Cc[1]) / 2, opp, { size: 17, anchor: 'start' }) + text((A[0] + Cc[0]) / 2 - 22, (A[1] + Cc[1]) / 2 - 18, hyp, { size: 17, fill: C.accent });
  return frame(470, 250, g);
};
FIG['trig-ratios-es'] = ratioFig('opuesto', 'adyacente', 'hipotenusa');
FIG['trig-ratios-en'] = ratioFig('opposite', 'adjacent', 'hypotenuse');
FIG['trig-complement'] = () => {
  const { A, B, C: Cc } = RT;
  return frame(400, 250, poly([A, B, Cc], { fill: C.soft }) + rightMark(B, A, Cc) + angle(A, B, Cc, 'x°', { r: 40, lr: 64 }) + angle(Cc, A, B, '', { r: 26, stroke: C.green }) + text(Cc[0] - 64, Cc[1] - 2, '(90 − x)°', { size: 16, fill: C.green }) + v('a', B[0] + 20, (B[1] + Cc[1]) / 2));
};
FIG['trig-example'] = () => {
  const A = [50, 200]; const B = [50 + 260, 200]; const Cc = [B[0], 200 - 260 * Math.tan(Math.PI / 6)];
  return frame(380, 240, poly([A, B, Cc], { fill: C.soft }) + rightMark(B, A, Cc) + angle(A, B, Cc, '30°', { r: 44, lr: 68 }) + text((A[0] + Cc[0]) / 2 - 12, (A[1] + Cc[1]) / 2 - 16, '10', { fill: C.accent }) + text((A[0] + B[0]) / 2, B[1] + 22, '?') + text(B[0] + 16, (B[1] + Cc[1]) / 2, '?'));
};

// ---------- Circles ----------
FIG['circle-equation'] = () => {
  const ox = 70; const oy = 230; const u = 30;
  let g = '';
  for (let i = 0; i <= 10; i += 1) g += line(ox + i * u - u, 20, ox + i * u - u, 250, { stroke: C.grid, width: 1 });
  for (let j = 0; j <= 8; j += 1) g += line(20, oy - j * u + u / 2 - 15, 370, oy - j * u + u / 2 - 15, { stroke: C.grid, width: 1 });
  g += line(ox, 250, ox, 20, { width: 2 }) + line(20, oy, 370, oy, { width: 2 }) + v('x', 362, oy + 16) + v('y', ox - 14, 26);
  const cx = ox + 6 * u; const cy = oy - 4 * u; const R = 3 * u;
  g += circle(cx, cy, R, { stroke: C.accent, width: 2.6 }) + dot(cx, cy, C.accent);
  g += line(cx, cy, cx + R, cy, { stroke: C.accent, width: 2 }) + v('r', cx + R / 2, cy - 14, { fill: C.accent }) + text(cx - 4, cy + 22, '(h, k)', { size: 17 });
  return frame(390, 270, g);
};
FIG['circle-sector'] = () => {
  const cx = 160; const cy = 140; const R = 100; const a1 = -Math.PI / 2 + 0.2; const a2 = a1 + 1.25;
  const p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)]; const p2 = [cx + R * Math.cos(a2), cy + R * Math.sin(a2)];
  let g = circle(cx, cy, R, { width: 2.2 });
  g += `<path d="M${cx},${cy} L${r2(p1[0])},${r2(p1[1])} A${R} ${R} 0 0 1 ${r2(p2[0])},${r2(p2[1])} Z" fill="${C.fill}" stroke="${C.accent}" stroke-width="2"/>`;
  g += `<path d="M${r2(p1[0])},${r2(p1[1])} A${R} ${R} 0 0 1 ${r2(p2[0])},${r2(p2[1])}" fill="none" stroke="${C.accent}" stroke-width="5"/>`;
  g += arc(cx, cy, a1, a2, 24).svg + v('θ', cx + 40 * Math.cos((a1 + a2) / 2), cy + 40 * Math.sin((a1 + a2) / 2), { fill: C.accent }) + dot(cx, cy);
  g += sideLabel([cx, cy], p2, 'r', -14);
  return frame(320, 280, g);
};
FIG['circle-inscribed'] = () => {
  const cx = 170; const cy = 150; const R = 110;
  const at = (deg) => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
  const A = at(20); const B = at(110); const P = at(250);
  let g = circle(cx, cy, R, { width: 2.2 });
  g += `<path d="M${r2(A[0])},${r2(A[1])} A${R} ${R} 0 0 1 ${r2(B[0])},${r2(B[1])}" fill="none" stroke="${C.accent}" stroke-width="5"/>`;
  g += line(cx, cy, ...A, { stroke: C.green, width: 2 }) + line(cx, cy, ...B, { stroke: C.green, width: 2 }) + line(...P, ...A, { width: 2 }) + line(...P, ...B, { width: 2 });
  g += angle([cx, cy], A, B, '2θ', { r: 22, lr: 40, stroke: C.green }) + angle(P, A, B, 'θ', { r: 30, lr: 50 });
  g += dot(cx, cy) + dot(...A) + dot(...B) + dot(...P);
  return frame(340, 300, g + v('O', cx - 16, cy - 8));
};
FIG['circle-tangent'] = () => {
  const cx = 140; const cy = 150; const R = 90; const ang = -0.6;
  const T = [cx + R * Math.cos(ang), cy + R * Math.sin(ang)]; const d = [-Math.sin(ang), Math.cos(ang)];
  let g = circle(cx, cy, R, { width: 2.2 }) + line(cx, cy, ...T, { stroke: C.accent, width: 2 }) + v('r', (cx + T[0]) / 2 - 6, (cy + T[1]) / 2 - 14, { fill: C.accent });
  g += line(T[0] - d[0] * 120, T[1] - d[1] * 120, T[0] + d[0] * 130, T[1] + d[1] * 130, { width: 2.4 });
  g += rightMark(T, [cx, cy], [T[0] + d[0] * 50, T[1] + d[1] * 50], 15) + dot(cx, cy) + dot(...T) + v('O', cx - 16, cy + 4) + v('T', T[0] + 16, T[1] - 14);
  return frame(340, 290, g);
};

// ---------- Olimpiada strategy "draw a figure" ----------
FIG['strategy-garden'] = () => {
  const k = 34; const x = 50; const y = 30;
  const P = ([a, b]) => [x + a * k, y + b * k];
  let g = poly([[0, 0], [8, 0], [8, 6], [0, 6]].map(P), { fill: C.fill, stroke: C.accent });
  g += poly([[1, 1], [7, 1], [7, 5], [1, 5]].map(P), { fill: C.greenSoft, stroke: C.green });
  g += text(...P([4, 3.1]), '6 × 4', { fill: C.green }) + text(...P([4, 6.6]), '8') + text(...P([8.5, 3]), '6');
  g += line(...P([0, 3]), ...P([1, 3]), { stroke: C.ink, width: 1.4 }) + text(...P([0.5, 2.6]), '1', { size: 16 });
  return frame(380, 270, g);
};

export const NAMES = Object.keys(FIG);
fs.mkdirSync(OUT, { recursive: true });
for (const name of NAMES) fs.writeFileSync(path.join(OUT, `${name}.svg`), FIG[name]());
console.log(`Wrote ${NAMES.length} figures to ${OUT}`);
