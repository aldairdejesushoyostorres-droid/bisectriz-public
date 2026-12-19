import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const site = 'https://bisectriz.com';
const svg = /<svg\b[^>]*>[\s\S]*<\/svg>/i;
const css = /[^{}]+\{[^{}]+\}/;

export async function checkProduction(request = fetch) {
  async function read(path, mime, marker) {
    const response = await request(site + path, {
      redirect: 'manual', signal: AbortSignal.timeout(12000), cache: 'no-store',
    });
    const type = response.headers.get('content-type')?.split(';')[0].trim();
    if (response.status !== 200 || !mime.includes(type)) {
      throw new Error(path + ' returned ' + response.status + ' (' + type + ')');
    }
    const body = await response.text();
    if (!marker.test(body)) throw new Error('Unexpected content at ' + path);
    console.log('OK', path);
    return body;
  }

  // Only fetch known file patterns on the canonical origin, never an arbitrary URL.
  const html = await read('/', ['text/html'], /<title>Bisectriz\b/i);
  const main = html.match(/src="(\/assets\/index-[\w-]+\.js)"/)?.[1];
  const style = html.match(/href="(\/assets\/index-[\w-]+\.css)"/)?.[1];
  if (!main || !style || !html.includes('id="root"')) throw new Error('Missing app shell');
  const js = await read(main, ['application/javascript', 'text/javascript'], /MathText-/);
  const math = js.match(/assets\/MathText-[\w-]+\.css/)?.[0];
  if (!math) throw new Error('Missing formula stylesheet reference in ' + main);
  await read(style, ['text/css'], css);
  await read('/' + math, ['text/css'], css);
  await read('/question-images/sat/ch20-n05.svg', ['image/svg+xml'], svg);
  await read('/question-images/olimpiada/ol-p5-015.svg', ['image/svg+xml'], svg);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Refresh the entire manifest on retries, in case a deployment happened mid-check.
  for (let attempt = 1; ; attempt++) {
    try {
      await checkProduction();
      break;
    } catch (error) {
      if (attempt === 3) throw error;
      console.warn(error.message, error.cause?.code ?? '', 'Retrying…');
      await delay(attempt * 5000);
    }
  }
}
