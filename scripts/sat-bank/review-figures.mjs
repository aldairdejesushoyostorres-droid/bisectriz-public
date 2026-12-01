#!/usr/bin/env node
// Contact sheets of the SAT figures, for the visual check required before a
// figure ships (see "Question Figures" in CLAUDE.md).
//   node scripts/sat-bank/review-figures.mjs <out dir> [id prefix ...]
// Uses Playwright with the system Microsoft Edge (no browser download needed).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const svgDir = path.resolve(here, '../../public/question-images/sat');
const [outDir, ...prefixes] = process.argv.slice(2);
if (!outDir) {
  console.error('Usage: review-figures.mjs <out dir> [id prefix ...]');
  process.exit(2);
}
const PER_SHEET = 12;
const files = fs.readdirSync(svgDir)
  .filter((f) => f.endsWith('.svg') && (!prefixes.length || prefixes.some((p) => f.startsWith(p))))
  .sort();

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
let sheet = 0;
for (let i = 0; i < files.length; i += PER_SHEET) {
  const cells = files.slice(i, i + PER_SHEET).map((f) =>
    `<figure><figcaption>${f.replace('.svg', '')}</figcaption>${fs.readFileSync(path.join(svgDir, f), 'utf8')}</figure>`).join('');
  await page.setContent(`<html><head><style>
    body{margin:0;padding:10px;background:#0b1220;font:13px sans-serif;color:#cbd5e1;width:1380px}
    .g{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start}
    figure{margin:0} figcaption{margin:0 0 3px 4px;font-weight:700}
    figure svg{max-width:330px;max-height:300px;width:auto;height:auto;display:block}
  </style></head><body><div class="g">${cells}</div></body></html>`);
  sheet++;
  await page.locator('body').screenshot({ path: path.join(outDir, `sheet-${String(sheet).padStart(2, '0')}.png`) });
}
await browser.close();
console.log(`${files.length} figure(s) on ${sheet} sheet(s) in ${outDir}`);
