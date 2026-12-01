// SAT coverage plan (PLAN F3-2): counts the bank by official skill × difficulty
// and compares it with the ~1,000-question target.
//
// Target per skill: the domain's share of the real test (SAT_DOMAINS.share)
// split evenly across the domain's skills, then a third per difficulty.
// The gap list is what the new-question batches (F3-3) fill, largest first.
//
//   node scripts/sat-bank/coverage.mjs            # table + gaps (Markdown)
//   node scripts/sat-bank/coverage.mjs --json     # same data as JSON
import { ALL_SAT_QUESTIONS } from '../../src/data/SATQuestions.js';
import { SAT_DOMAINS, SAT_SKILLS } from '../../src/data/satSkills.js';

const TARGET_TOTAL = 1000;
const LEVELS = ['Easy', 'Normal', 'Hard'];

export function coverage(questions = ALL_SAT_QUESTIONS, total = TARGET_TOTAL) {
  const rows = SAT_SKILLS.map((skill) => {
    const domain = SAT_DOMAINS.find((d) => d.id === skill.domain);
    const siblings = SAT_SKILLS.filter((s) => s.domain === skill.domain).length;
    const target = Math.round((total * domain.share) / siblings);
    const mine = questions.filter((q) => q.satSkill === skill.id);
    const byLevel = Object.fromEntries(LEVELS.map((l) => [l, mine.filter((q) => q.difficulty === l).length]));
    const levelTarget = Math.round(target / 3);
    const gaps = Object.fromEntries(LEVELS.map((l) => [l, Math.max(0, levelTarget - byLevel[l])]));
    const free = mine.filter((q) => q.type === 'free-response').length;
    return {
      skill: skill.id, domain: skill.domain, have: mine.length, target, byLevel, levelTarget, gaps,
      gap: LEVELS.reduce((n, l) => n + gaps[l], 0), freeResponse: free,
    };
  });
  return { total: questions.length, target: total, rows };
}

function markdown({ total, target, rows }) {
  const out = [`Bank: ${total} questions · target ${target}`, '',
    '| Skill | Domain | Have | Target | Easy | Normal | Hard | Gap | Free-response |',
    '|---|---|---|---|---|---|---|---|---|'];
  for (const r of rows) {
    const lv = LEVELS.map((l) => `${r.byLevel[l]}/${r.levelTarget}`);
    out.push(`| ${r.skill} | ${r.domain} | ${r.have} | ${r.target} | ${lv.join(' | ')} | ${r.gap} | ${r.freeResponse} |`);
  }
  const sum = rows.reduce((n, r) => n + r.gap, 0);
  out.push('', `Total gap: ${sum}`, '', 'Gaps, largest first:');
  for (const r of [...rows].sort((a, b) => b.gap - a.gap)) {
    if (!r.gap) continue;
    const parts = LEVELS.filter((l) => r.gaps[l]).map((l) => `${r.gaps[l]} ${l}`);
    out.push(`- ${r.skill}: ${r.gap} (${parts.join(', ')})`);
  }
  return out.join('\n');
}

if (process.argv[1]?.endsWith('coverage.mjs')) {
  const data = coverage();
  console.log(process.argv.includes('--json') ? JSON.stringify(data, null, 2) : markdown(data));
}
