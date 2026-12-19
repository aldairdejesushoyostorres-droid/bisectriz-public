import { chromium } from 'playwright';
import { preview } from 'vite';
import { readFile } from 'node:fs/promises';
import { pages } from './search-pages.mjs';

// Exercise the files in dist, including the lazy-loaded SAT question bank.
const server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } });
let browser;
try {
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
  const page = await browser.newPage({ locale: 'es' });
  const url = new URL('/sat/practicar', server.resolvedUrls.local[0]);
  await page.goto(url.href);
  await page.getByRole('button', { name: 'Comprobar', exact: true }).waitFor();
  console.log('Built app loaded a SAT exercise.');

  // Cache-Control alone cannot bypass the offline worker's precached homepage.
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  const probe = page.waitForResponse(url.origin + '/?check-version=1');
  await page.evaluate(async () => {
    await fetch('/?check-version=1', { cache: 'no-store' });
  });
  const response = await probe;
  if (response.fromServiceWorker() || !response.ok()) throw new Error('Version probe did not reach the server');

  // Validate the actual build, then repeat with the offline worker in control.
  const production = process.env.VERCEL_ENV === 'production';
  const robots = production ? 'index,follow' : 'noindex';
  const sitemap = production ? await readFile('dist/sitemap.xml', 'utf8') : '';
  const entries = pages();
  for (const [path, { canonical }] of entries) {
    const file = path === '/' ? 'index.html' : path.slice(1) + '.html';
    const html = await readFile('dist/' + file, 'utf8');
    const href = 'https://bisectriz.com' + canonical;
    if (!html.includes(`<link rel="canonical" href="${href}"`) ||
        !html.includes(`<meta name="robots" content="${robots}"`) ||
        (production && !sitemap.includes('<loc>' + href + '</loc>'))) {
      throw new Error('Missing public metadata: ' + path);
    }
    await page.goto(url.origin + path);
    await page.locator('#root h1').first().waitFor({ state: 'attached', timeout: 5000 });
    await page.locator(`head link[rel="canonical"][href="${href}"]`).waitFor({ state: 'attached', timeout: 5000 });
    if (await page.locator('meta[name=robots]').getAttribute('content') !== robots) {
      throw new Error('Incorrect robots policy: ' + path);
    }
  }
  console.log('Verified', entries.size, 'public pages and their canonical URLs.');
  await page.goto(url.origin + '/sat/guias/linear-one-var');
  await page.locator('a[href^="/sat/practicar"]').first().click();
  await page.getByRole('button', { name: 'Comprobar', exact: true }).waitFor();
  for (const path of ['/sat/practicar', '/cuenta', '/repaso']) {
    if (path !== '/sat/practicar') await page.goto(url.origin + path);
    await page.locator('#root h1').first().waitFor({ state: 'attached', timeout: 5000 });
    if (await page.locator('link[rel=canonical], meta[property="og:url"]').count() ||
        await page.locator('meta[name=robots]').getAttribute('content') !== 'noindex') {
      throw new Error('Leaked public metadata: ' + path);
    }
  }
  console.log('Practice, account and review remain noindex.');

  // Only fetch groups for the selection. Verify a real adaptive pause and draft
  // across reloads against the compiled catalog, including choice ordering.
  const mock = await browser.newPage({ locale: 'es', serviceWorkers: 'block' });
  const groups = new Set();
  let fullBank = false;
  mock.on('request', (r) => {
    const path = new URL(r.url()).pathname;
    if (path.startsWith('/assets/sat-practice/')) groups.add(path);
    if (path.startsWith('/assets/SATQuestions-')) fullBank = true;
  });
  const draft = () => mock.evaluate(() => JSON.parse(sessionStorage.getItem('timed-draft:sat')));
  await mock.goto(url.origin + '/sat/simulacro');
  await mock.getByRole('button', { name: 'Empezar el módulo 1' }).click();
  await mock.getByRole('timer').waitFor();
  if (fullBank || !groups.size || groups.size > 22) throw new Error('Unexpected first module download');
  const initial = await draft();
  await mock.reload();
  await mock.getByRole('timer').waitFor();
  const resumed = await draft();
  if (initial.active.deadline !== resumed.active.deadline || initial.first.join() !== resumed.first.join()) {
    throw new Error('Reload changed the first module');
  }
  await mock.getByRole('button', { name: 'Entregar', exact: true }).first().click();
  await mock.getByRole('alertdialog').getByRole('button', { name: 'Entregar', exact: true }).click();
  const next = mock.getByRole('button', { name: 'Empezar el módulo 2' });
  await next.waitFor();
  const pause = await draft();
  await mock.reload();
  await next.click();
  await mock.getByRole('timer').waitFor();
  const second = await draft();
  if (fullBank || groups.size > 44 || new Set([...initial.first, ...second.second]).size !== 44
    || pause.second.join() !== second.second.join() || pause.order !== second.order) {
    throw new Error('Unexpected second module or duplicate exercises');
  }
  console.log('Restored both SAT modules from', groups.size, 'groups.');
  await mock.close();

  // Simulate a deployment that retired the question files known to an open tab.
  // An in-memory retry will still get a 404 until a new document is requested.
  for (const route of ['/sat/practicar?habilidad=linear-one-var', '/sat/diagnostico']) {
    const tab = await browser.newPage({ locale: 'es', serviceWorkers: 'block' });
    const target = new URL(route, url).href;
    let documents = 0;
    tab.on('request', (request) => {
      if (request.isNavigationRequest() && request.frame() === tab.mainFrame()) documents++;
    });
    await tab.route(/\/assets\/(sat-practice\/|SATQuestions-)/, (request) =>
      documents === 1 ? request.fulfill({ status: 404, body: 'Retired asset' }) : request.continue());
    // The version probe sees a different release, but only a click may reload.
    await tab.route(url.origin + '/?check-version=1', (request) => request.fulfill({
      contentType: 'text/html', body: '<script type="module" src="/assets/index-next.js"></script>',
    }));
    await tab.goto(target);
    await tab.getByText(/Bisectriz se actualizó/).waitFor();
    if (documents !== 1) throw new Error('Unexpected automatic reload');
    await tab.getByRole('button', { name: 'Recargar página', exact: true }).click();
    await tab.getByRole('button', { name: 'Comprobar', exact: true }).waitFor();
    if (documents !== 2 || tab.url() !== target) throw new Error('Unexpected reload for ' + route);
    console.log('Recovered with one reload:', route);
    await tab.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
