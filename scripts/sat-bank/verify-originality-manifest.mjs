#!/usr/bin/env node
// CI side of the originality gate: every SAT question must match the
// fingerprint a passing check-originality.mjs run recorded. A new or edited
// question fails here until the full gate is run locally again:
//
//   node scripts/sat-bank/check-originality.mjs --official "<folder>"
//
// which rewrites originality-manifest.json on PASS.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MANIFEST_PATH, fingerprint } from './originality-manifest.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

if (!fs.existsSync(MANIFEST_PATH)) {
  console.error('Missing originality-manifest.json: run check-originality.mjs locally.');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

const { ALL_SAT_QUESTIONS } = await import(pathToFileURL(path.join(root, 'src/data/SATQuestions.js')).href);

const stale = ALL_SAT_QUESTIONS.filter((q) => manifest.questions?.[q.id] !== fingerprint(q)).map((q) => q.id);

if (stale.length === 0) {
  console.log(`PASS: all ${ALL_SAT_QUESTIONS.length} SAT questions match the originality manifest (gate run ${manifest.checkedAt}, ${manifest.minWords}-word threshold).`);
  process.exit(0);
}
console.error(`FAIL: ${stale.length} question(s) are new or changed since the last originality check:`);
console.error(`  ${stale.join(', ')}`);
console.error('Run check-originality.mjs locally with the official tests; it updates the manifest on PASS.');
process.exit(1);
