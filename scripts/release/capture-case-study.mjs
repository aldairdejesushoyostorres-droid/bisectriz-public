#!/usr/bin/env node
// Screenshots and the short video of the case study (docs/case-study/).
// Rerun it after any visible change, and once more with the final name.
//
//   VITE_FULL_APP=true npx vite build
//   node scripts/release/capture-case-study.mjs [--shots] [--video]
//
// Uses the installed Chrome, and ffmpeg from PATH for the video. Math.random is
// seeded so that every run picks the same exercises.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { preview } from 'vite';

const OUT = resolve('docs/case-study');
const PORT = 4179;
const BASE = `http://localhost:${PORT}`;
const DESKTOP = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const VIDEO = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 };

const SEED_RANDOM = `(() => {
  let a = 20261106;
  Math.random = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
})();`;

async function open(browser, device, { locale = 'es', colorScheme = 'light' } = {}) {
  const context = await browser.newContext({
    ...device, locale, colorScheme, serviceWorkers: 'block', reducedMotion: 'reduce',
  });
  await context.addInitScript(SEED_RANDOM);
  const page = await context.newPage();
  const go = async (route) => {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.activeElement?.blur());
  };
  return { context, page, go };
}

const shot = (page, name, fullPage = false) => page.screenshot({ path: join(OUT, `${name}.png`), fullPage });

// Answers wrongly on purpose: walks the exercises until one choice is marked wrong.
async function missOne(page, nextName) {
  for (let i = 0; i < 10; i += 1) {
    const choices = page.locator('main label:has(input[type=radio])');
    if (await choices.count()) {
      await choices.first().click();
      await page.getByRole('button', { name: /^(Comprobar|Check)/ }).click();
      await page.getByRole('button', { name: nextName }).waitFor();
      if (await page.getByText(/^(Esta no|Not this one)/).count()) return;
    } else {
      await page.getByRole('button', { name: /^(Ver la solución|Show the solution)/ }).click().catch(() => {});
    }
    await page.getByRole('button', { name: nextName }).click();
  }
  throw new Error('No wrong answer in 10 exercises');
}

async function handIn(page) {
  await page.getByRole('button', { name: 'Entregar', exact: true }).first().click();
  await page.getByRole('button', { name: 'Entregar', exact: true }).last().click();
}

async function answerModule(page) {
  for (let i = 0; i < 22; i += 1) {
    const choices = page.locator('main label:has(input[type=radio])');
    if (await choices.count()) await choices.nth(i % (await choices.count())).click();
    if (i < 21) await page.getByRole('button', { name: 'Siguiente', exact: true }).click();
  }
}

async function shots(browser) {
  const desktop = await open(browser, DESKTOP);
  await desktop.go('/');
  await shot(desktop.page, 'home-desktop');

  await desktop.go('/olimpiada/practicar');
  await missOne(desktop.page, /^(Siguiente problema|Ver resultados)/);
  await desktop.page.waitForTimeout(200);
  await shot(desktop.page, 'wrong-answer-desktop', true);

  await desktop.go('/olimpiada/elegir');
  await shot(desktop.page, 'olympiad-pick-desktop');

  await desktop.go('/sat/guias/percentages');
  await shot(desktop.page, 'guide-desktop');

  await desktop.go('/sat/simulacro');
  await desktop.page.getByRole('button', { name: 'Empezar el módulo 1' }).click();
  await desktop.page.waitForTimeout(300);
  await answerModule(desktop.page);
  await shot(desktop.page, 'mock-exam-desktop');
  await handIn(desktop.page);
  await desktop.page.getByRole('button', { name: 'Empezar el módulo 2' }).click();
  await answerModule(desktop.page);
  await handIn(desktop.page);
  await desktop.page.getByRole('button', { name: /Revisar/ }).first().waitFor();
  await shot(desktop.page, 'mock-results-desktop', true);
  await desktop.context.close();

  const dark = await open(browser, DESKTOP, { locale: 'en', colorScheme: 'dark' });
  await dark.go('/');
  await shot(dark.page, 'home-desktop-dark-en');
  await dark.context.close();

  const phone = await open(browser, PHONE);
  await phone.go('/');
  await shot(phone.page, 'home-phone');
  await phone.go('/primaria/practicar');
  await shot(phone.page, 'primary-phone');
  await phone.context.close();

  const phoneDark = await open(browser, PHONE, { colorScheme: 'dark' });
  await phoneDark.go('/sat/practicar');
  await shot(phoneDark.page, 'sat-phone-dark');
  await phoneDark.context.close();
}

// Chrome's screencast keeps the real timing; the pauses are the video's pacing.
async function video(browser) {
  const dir = mkdtempSync(join(tmpdir(), 'case-study-'));
  const { context, page, go } = await open(browser, VIDEO);
  await go('/');
  const cdp = await context.newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const file = `f${String(frames.length).padStart(5, '0')}.jpg`;
    writeFileSync(join(dir, file), Buffer.from(data, 'base64'));
    frames.push({ file, at: metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 1280, maxHeight: 720 });

  const pause = (ms = 1600) => page.waitForTimeout(ms);
  await pause(2200);
  await page.getByRole('link', { name: /SAT Math/ }).first().click();
  await pause();
  await page.getByRole('link', { name: /Practicar 10/ }).click();
  await pause(2000);
  await go('/olimpiada/practicar');
  await pause(1500);
  await missOne(page, /^(Siguiente problema|Ver resultados)/);
  await pause(1200);
  await page.mouse.wheel(0, 500);
  await pause(2800);
  await go('/olimpiada/examen');
  await pause(1200);
  await page.getByRole('button', { name: 'Empezar' }).first().click();
  await pause(2200);
  await go('/primaria/practicar');
  await pause(2000);
  await go('/sat/guias/percentages');
  await pause(1200);
  await page.mouse.wheel(0, 600);
  await pause(2000);
  await go('/');
  await pause(600);
  await page.getByRole('button', { name: /^Tema/ }).first().click();
  await pause(1000);
  await page.getByRole('button', { name: /^Tema/ }).first().click();
  await pause(1200);
  await page.getByRole('button', { name: 'EN', exact: true }).first().click();
  await pause(2400);

  await cdp.send('Page.stopScreencast');
  await context.close();
  if (frames.length < 2) throw new Error('The screencast produced no frames');

  const list = frames.map((f, i) => {
    const next = frames[i + 1]?.at ?? f.at + 1;
    return `file '${f.file}'\nduration ${(next - f.at).toFixed(3)}`;
  });
  writeFileSync(join(dir, 'list.txt'), `${list.join('\n')}\nfile '${frames.at(-1).file}'\n`);
  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(dir, 'list.txt'),
    '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '27',
    '-movflags', '+faststart', '-an', join(OUT, 'tour.mp4'),
  ]);
  rmSync(dir, { recursive: true, force: true });
}

const only = process.argv.slice(2);
mkdirSync(OUT, { recursive: true });
const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'error' });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  if (!only.length || only.includes('--shots')) await shots(browser);
  if (!only.length || only.includes('--video')) await video(browser);
} finally {
  await browser.close();
  await server.close();
}
process.exit(0);
