#!/usr/bin/env node
// Render every SAT figure spec to public/question-images/sat/<id>.svg.
//   node scripts/sat-bank/render-figures.mjs [id ...]   (no ids = all)
// Specs live in scripts/sat-bank/figure-specs.json (see figures.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderFigure } from './figures.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../../public/question-images/sat');
const specs = JSON.parse(fs.readFileSync(path.join(here, 'figure-specs.json'), 'utf8'));
const only = process.argv.slice(2);

fs.mkdirSync(outDir, { recursive: true });
let n = 0;
for (const [id, spec] of Object.entries(specs)) {
  if (only.length && !only.includes(id)) continue;
  const svgId = `f${id.replace(/[^a-z0-9]/gi, '')}`;
  fs.writeFileSync(path.join(outDir, `${id}.svg`), renderFigure(spec, svgId) + '\n');
  n++;
}
console.log(`Rendered ${n} figure(s) to ${path.relative(process.cwd(), outDir)}`);
