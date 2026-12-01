import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BRAND_NAME } from '../../brand/name';
import { appHead, appManifest, noticeManifest, preloadTextFont } from '../pwa';

const indexHtml = readFileSync('index.html', 'utf8');

describe('PWA manifest and head', () => {
  it('installs the new app with its name and a maskable icon', () => {
    const m = appManifest();
    expect(m.name).toBe(BRAND_NAME);
    expect(m.icons.some((i) => i.purpose === 'maskable')).toBe(true);
    for (const icon of m.icons) expect(readFileSync(`public${icon.src}`).length).toBeGreaterThan(0);
  });

  it('keeps the closed-site notice free of the new brand', () => {
    expect(JSON.stringify(noticeManifest())).not.toContain(BRAND_NAME);
    expect(indexHtml).not.toContain(BRAND_NAME);
  });

  it('gives the app its own head and drops the notice title', () => {
    const html = appHead(indexHtml);
    expect(html).toContain(`<title>${BRAND_NAME}: práctica de matemática</title>`);
    expect(html).toContain('/app/favicon.svg');
    expect(html).not.toContain('Estamos construyendo');
    expect(html).toContain('<script type="module" src="/src/main.jsx"></script>');
    expect(() => appHead('<html></html>')).toThrow(/markers/);
  });
});

describe('preloadTextFont', () => {
  const html = '<head></head>';

  it('preloads the hashed text font', () => {
    const out = preloadTextFont(html, ['assets/index-a.js', 'assets/newsreader-latin-400-normal-AbC_1.woff2']);
    expect(out).toContain('<link rel="preload" href="/assets/newsreader-latin-400-normal-AbC_1.woff2" as="font" type="font/woff2" crossorigin />');
  });

  it('fails the build if the font is gone', () => {
    expect(() => preloadTextFont(html, ['assets/newsreader-latin-400-italic-x.woff2'])).toThrow(/text font/);
  });
});
