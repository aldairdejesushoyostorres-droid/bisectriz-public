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
} finally {
  await browser?.close();
  await server.close();
}
