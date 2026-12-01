// Olimpiada coverage plan (PLAN F4-1): counts the original bank by grade × topic
// and grade × difficulty against the launch target (src/data/olimpiada/schema.js,
// TARGETS: 200 secondary + 100 primary). The batches (F4-2, F5-1) fill the gaps.
//
//   node scripts/olimpiada/coverage.mjs            # table (Markdown)
//   node scripts/olimpiada/coverage.mjs --json     # same data as JSON
import { OLIMPIADA_PROBLEMS } from '../../src/data/olimpiada/index.js';
import { DIFFICULTIES, TOPICS, coverage } from '../../src/data/olimpiada/schema.js';

function markdown(rows) {
  const have = rows.reduce((s, r) => s + r.have, 0);
  const target = rows.reduce((s, r) => s + r.target, 0);
  const out = [`Bank: ${have} problems · target ${target}`, '',
    `| Grade | Have | Target | ${TOPICS.join(' | ')} | ${DIFFICULTIES.join(' | ')} |`,
    `|---|---|---|${TOPICS.map(() => '---').join('|')}|${DIFFICULTIES.map(() => '---').join('|')}|`];
  for (const r of rows) {
    const topics = TOPICS.map((t) => (r.byTopic[t].target ? `${r.byTopic[t].have}/${r.byTopic[t].target}` : '—'));
    const levels = DIFFICULTIES.map((d) => `${r.byDifficulty[d].have}/${r.byDifficulty[d].target}`);
    out.push(`| ${r.grade} | ${r.have} | ${r.target} | ${topics.join(' | ')} | ${levels.join(' | ')} |`);
  }
  return out.join('\n');
}

const rows = coverage(OLIMPIADA_PROBLEMS);
console.log(process.argv.includes('--json') ? JSON.stringify(rows, null, 2) : markdown(rows));
