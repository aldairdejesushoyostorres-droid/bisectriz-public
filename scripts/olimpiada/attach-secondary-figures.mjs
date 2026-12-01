// Adds `figure: { src, alt }` to the secondary problems that have one in
// secondary-figures.mjs (right after the problem's `question` block). Safe to run
// again: a problem that already has a figure is left alone.
//
//   node scripts/olimpiada/attach-secondary-figures.mjs
import fs from 'fs';
import { ALTS } from './secondary-figures.mjs';

const FILES = Object.fromEntries([1, 2, 3, 4, 5].map((n) => [n, `src/data/olimpiada/s${n}.js`]));
const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
let added = 0;

for (const [grade, file] of Object.entries(FILES)) {
  let src = fs.readFileSync(file, 'utf8');
  const nl = src.includes('\r\n') ? '\r\n' : '\n';
  for (const [id, alt] of Object.entries(ALTS)) {
    const m = id.match(/^ol-s(\d)-(\d{3})$/);
    if (m[1] !== grade) continue;
    const n = Number(m[2]);
    const start = src.indexOf(`  s${grade}(${n}, `);
    if (start < 0) throw new Error(`${id} not found in ${file}`);
    const next = src.indexOf(`  s${grade}(${n + 1}, `, start + 1);
    const block = src.slice(start, next < 0 ? undefined : next);
    if (block.includes('figure:')) continue;
    const qEnd = block.indexOf(`${nl}    },${nl}`);
    if (qEnd < 0) throw new Error(`${id}: question block not found`);
    const at = start + qEnd + `${nl}    },${nl}`.length;
    const fig = [
      '    figure: {',
      `      src: '/question-images/olimpiada/${id}.svg',`,
      `      alt: { es: ${q(alt.es)}, en: ${q(alt.en)} },`,
      '    },',
    ].join(nl) + nl;
    src = src.slice(0, at) + fig + src.slice(at);
    added += 1;
  }
  src = src.replace(/ No figures\./g, ' Figures: scripts/olimpiada/secondary-figures.mjs.');
  fs.writeFileSync(file, src);
}
console.log(`Added ${added} figures.`);
