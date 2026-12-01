#!/usr/bin/env node
// Originality gate for the SAT bank.
//
// Compares every question (stem + options) against the text of the official
// Digital SAT practice tests and fails if any question shares a long
// word-for-word run with them. Generic test phrasing ("What is the value of
// x?") is far shorter than the threshold; a cloned question is not.
//
// The official tests are College Board material: keep them OUTSIDE the repo
// and point this script at them.
//
//   node scripts/sat-bank/check-originality.mjs --official "<folder of PDFs or .txt>" [--min 12]
//
// PDFs are converted with poppler's `pdftotext` (winget: oschwartz10612.Poppler).
// Known, reviewed exceptions go in scripts/sat-bank/originality-allowlist.json
// as { "<question id>": "why this overlap is acceptable" }.
//
// On PASS at the standard threshold (12 words or fewer) it rewrites
// originality-manifest.json, which CI checks with verify-originality-manifest.mjs.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MANIFEST_PATH, checkedText, fingerprint } from './originality-manifest.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const officialDir = opt('official', process.env.SAT_OFFICIAL_DIR);
const MIN = Number(opt('min', 12));
if (!officialDir || !fs.existsSync(officialDir)) {
  console.error('Usage: check-originality.mjs --official "<folder of official test PDFs or .txt>" [--min 12]');
  process.exit(2);
}

/** Lowercase words with LaTeX markup removed, so "$\\frac{3}{4}x$" ~ "3 4 x". */
export const toWords = (text) =>
  String(text)
    .replace(/\\[a-zA-Z]+/g, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9%.,/=+\-()]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

function officialTexts(dir) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sat-official-'));
  return fs.readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    if (/\.txt$/i.test(f)) return [{ name: f, text: fs.readFileSync(p, 'utf8') }];
    if (/\.pdf$/i.test(f)) {
      const out = path.join(tmp, `${f}.txt`);
      execFileSync('pdftotext', ['-q', '-raw', p, out]);
      return [{ name: f, text: fs.readFileSync(out, 'utf8') }];
    }
    return [];
  });
}

const index = new Map();
for (const { name, text } of officialTexts(officialDir)) {
  const w = toWords(text);
  for (let i = 0; i + MIN <= w.length; i++) {
    const g = w.slice(i, i + MIN).join(' ');
    if (!index.has(g)) index.set(g, name);
  }
}
if (index.size === 0) {
  console.error('No official test text found in', officialDir);
  process.exit(2);
}

/** Longest run of `w` (length >= MIN) that also appears in the official text. */
function longestSharedRun(w) {
  let best = null;
  let i = 0;
  while (i + MIN <= w.length) {
    const g = w.slice(i, i + MIN).join(' ');
    if (!index.has(g)) { i++; continue; }
    let j = i + MIN;
    while (j < w.length && index.has(w.slice(j - MIN + 1, j + 1).join(' '))) j++;
    if (!best || j - i > best.length) best = { length: j - i, source: index.get(g), text: w.slice(i, j).join(' ') };
    i = j;
  }
  return best;
}

const { ALL_SAT_BANKS } = await import(pathToFileURL(path.join(root, 'src/data/SATQuestions.js')).href);
const questions = Object.values(ALL_SAT_BANKS).flatMap((byDifficulty) => Object.values(byDifficulty).flat());

const allowPath = path.join(here, 'originality-allowlist.json');
const allow = fs.existsSync(allowPath) ? JSON.parse(fs.readFileSync(allowPath, 'utf8')) : {};

const flagged = [];
for (const q of questions) {
  const run = longestSharedRun(toWords(checkedText(q)));
  if (run && !allow[q.id]) flagged.push({ id: q.id, ...run });
}

console.log(`Checked ${questions.length} questions against ${index.size.toLocaleString()} official ${MIN}-word sequences.`);
if (flagged.length === 0) {
  console.log(`PASS: no question shares ${MIN}+ consecutive words with the official tests.`);
  if (MIN <= 12) {
    const manifest = {
      checkedAt: new Date().toISOString().slice(0, 10),
      minWords: MIN,
      questions: Object.fromEntries(questions.map((q) => [q.id, fingerprint(q)]).sort(([a], [b]) => a.localeCompare(b))),
    };
    fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`Updated ${path.relative(root, MANIFEST_PATH)} (${questions.length} fingerprints).`);
  }
  process.exit(0);
}
flagged.sort((a, b) => b.length - a.length);
console.log(`FAIL: ${flagged.length} question(s) share ${MIN}+ consecutive words:`);
for (const f of flagged) console.log(`  ${f.id}  [${f.length} words, ${f.source}]  "${f.text.slice(0, 160)}"`);
process.exit(1);
