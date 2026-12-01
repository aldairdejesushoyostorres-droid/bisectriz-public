// Renders the logo SVGs to PNG for visual review and the app icons:
//   node design/logo/render.mjs  ->  design/logo/out/*.png (git-ignored review copies) + icon-180/192/512.png,
//   icon-maskable-512.png (copy the icons to public/app/ for the app manifest)
import { chromium } from 'playwright';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const svg = (f) => readFileSync(resolve(here, f), 'utf8');
mkdirSync(resolve(here, 'out'), { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' }); // the installed Chrome; no browser download
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function shot(html, w, h, file, scheme = 'light') {
  await page.emulateMedia({ colorScheme: scheme });
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0">${html}</body></html>`);
  await page.screenshot({ path: resolve(here, file), omitBackground: true });
}
const fill = (s, size) => s.replace(/width="32" height="32"/, `width="${size}" height="${size}"`);
await shot(fill(svg('favicon.svg'), 180), 180, 180, 'icon-180.png');
await shot(fill(svg('favicon.svg'), 512), 512, 512, 'icon-512.png');
await shot(fill(svg('favicon.svg'), 192), 192, 192, 'icon-192.png');
// Maskable: the launcher crops to its own shape, so the mark sits inside the 80% safe
// zone on a full-bleed accent square.
await shot(`<div style="width:512px;height:512px;background:#0E5E57;display:grid;place-items:center">${fill(svg('mark-on-accent.svg'), 360)}</div>`, 512, 512, 'icon-maskable-512.png');
const sheet = (bg) => `<div style="display:flex;gap:24px;align-items:end;padding:24px;background:${bg}">
  ${fill(svg('mark.svg'), 128)}${fill(svg('mark.svg'), 32)}${fill(svg('mark.svg'), 16)}
  ${fill(svg('favicon.svg'), 128)}${fill(svg('favicon.svg'), 32)}${fill(svg('favicon.svg'), 16)}</div>`;
await shot(sheet('#F2F4F3'), 520, 180, 'out/review-light.png');
await shot(sheet('#111816'), 520, 180, 'out/review-dark.png', 'dark');
await browser.close();
console.log('Rendered design/logo icons and review sheets.');
