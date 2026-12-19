import { chromium } from 'playwright';
import { preview } from 'vite';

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
