// Adds `figure: { src, alt }` to the primary problems that have one in
// primary-figures.mjs (right after the problem's `question` block). Safe to run
// again: a problem that already has a figure is left alone.
//
//   node scripts/olimpiada/attach-primary-figures.mjs
import fs from 'fs';
import { ALTS } from './primary-figures.mjs';

const FILES = { 5: 'src/data/olimpiada/p5.js', 6: 'src/data/olimpiada/p6.js' };
const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
let added = 0;

for (const [grade, file] of Object.entries(FILES)) {
  let src = fs.readFileSync(file, 'utf8');
  const nl = src.includes('\r\n') ? '\r\n' : '\n';
  for (const [id, alt] of Object.entries(ALTS)) {
    const m = id.match(/^ol-p(\d)-(\d{3})$/);
    if (m[1] !== grade) continue;
    const n = Number(m[2]);
    const start = src.indexOf(`  p${grade}(${n}, `);
    if (start < 0) throw new Error(`${id} not found in ${file}`);
    const next = src.indexOf(`  p${grade}(${n + 1}, `, start + 1);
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
  src = src.replaceAll('16 hard. No figures.', '16 hard. Figures: scripts/olimpiada/primary-figures.mjs.')
    .replaceAll('8 hard. No figures. Closes', '8 hard. Closes');
  fs.writeFileSync(file, src);
}
console.log(`Added ${added} figures.`);
