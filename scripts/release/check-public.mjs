#!/usr/bin/env node
// Check the files selected for public release. --list prints the selection.
//
// Usage: node scripts/release/check-public.mjs [--list]
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const PRIVATE_PATHS = [
  'CLAUDE.md', // agent guide, points to the notes below
  'docs/PLAN.md',
  'docs/PRODUCT_SPEC.md',
  'docs/WORKLOG.md',
  'design/about/', // the owner's uncropped photo
  'docs/audit/', // findings and open leads
];

const TERMS = {
  'old competition name': /canguro|kangaroo|känguru/i,
  // The owner's university (Universidad de Carabobo) is on the About page by his
  // choice; any other Carabobo (the old school's name) is not.
  'old brand': /\bCIC\b|Math Hub|cicvalencia|cicmath|(?<!Universidad de |University of )Carabobo/i,
  // The owner's book is not published yet; he asked not to name it (8 nov).
  'unpublished book': /Master SAT Math/i,
  'people and groups in the notes': /Lamoneda|\bOJM\b|ormve/i,
  'personal email': /@gmail\.com/i,
  'local path': /[A-Z]:\\Users|\/Users\/User/,
  'link to private notes': /docs\/(PLAN|PRODUCT_SPEC|WORKLOG)\.md/,
};

// Each exception is deliberate: guards that must name what they refuse, and the
// contact address the owner chose to publish.
const ALLOWED = {
  'scripts/release/check-public.mjs': Object.keys(TERMS),
  'src/data/olimpiada/schema.js': ['old competition name'],
  'src/data/__tests__/olimpiada.test.js': ['old competition name'],
  'src/guides/__tests__/strategies.test.jsx': ['old competition name'],
  'src/practice/__tests__/weekly.test.jsx': ['old competition name'],
  'src/notice/__tests__/ClosedNotice.test.jsx': ['old brand'],
  'src/legal/content.js': ['personal email'],
  'src/shell/__tests__/shell.test.jsx': ['personal email'],
};

const NOT_TEXT = /\.(png|jpe?g|webp|ico|gif|woff2?|ttf|otf|pdf|mp4)$/i;
const NOT_SCANNED = new Set(['package-lock.json']); // hashes match by chance

const isPrivate = (file) =>
  PRIVATE_PATHS.some((p) => (p.endsWith('/') ? file.startsWith(p) : file === p));

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 26 })
  .split('\0')
  .filter(Boolean);
const publicFiles = tracked.filter((file) => !isPrivate(file));

if (process.argv.includes('--list')) {
  console.log(publicFiles.join('\n'));
  process.exit(0);
}

const problems = [];
for (const file of publicFiles) {
  if (NOT_TEXT.test(file) || NOT_SCANNED.has(file)) continue;
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [name, pattern] of Object.entries(TERMS)) {
      if (pattern.test(line) && !ALLOWED[file]?.includes(name)) {
        problems.push(`${file}:${i + 1}: ${name}: ${line.trim().slice(0, 100)}`);
      }
    }
  });
}

if (problems.length) {
  console.error(`${problems.length} problem(s) in the files that go public:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`OK: ${publicFiles.length} public files, ${tracked.length - publicFiles.length} private.`);
