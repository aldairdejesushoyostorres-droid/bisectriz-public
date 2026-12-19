import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { pages, searchPages } from '../../../scripts/release/search-pages.mjs';
import { appHead } from '../pwa';
import { updateHead } from '../searchMetadata';

const shell = readFileSync('index.html', 'utf8');
const parse = html => new DOMParser().parseFromString(html, 'text/html');
const robots = doc => doc.querySelector('meta[name=robots]').content;

function build(production, isApp = true) {
  const files = { 'index.html': { source: isApp ? appHead(shell) : shell } };
  searchPages({ isApp, production }).generateBundle.handler.call({
    emitFile(asset) { files[asset.fileName] = asset; },
  }, {}, files);
  return Object.fromEntries(Object.entries(files).map(([name, asset]) => [name, asset.source]));
}

describe('Educational pages', () => {
  it('only advertises unique public lessons, with working links and matching metadata', () => {
    const files = build(true);
    expect(files['robots.txt']).toContain('Sitemap: https://bisectriz.com/sitemap.xml');
    const xml = new DOMParser().parseFromString(files['sitemap.xml'], 'application/xml');
    const urls = [...xml.querySelectorAll('loc')].map(node => node.textContent);
    expect(urls).toHaveLength(33);
    expect(new Set(urls).size).toBe(urls.length);
    const titles = new Set();
    const entries = pages();
    for (const [path, { canonical }] of entries) {
      expect(path).toMatch(/^\/(?:acerca|primaria|olimpiada|sat|(?:olimpiada|primaria)\/estrategias(?:\/[a-z-]+)?|sat\/guias(?:\/[a-z-]+)?)?$/);
      const doc = parse(files[path === '/' ? 'index.html' : path.slice(1) + '.html']);
      expect(robots(doc)).toBe('index,follow');
      expect(doc.querySelectorAll('meta[name=description]')).toHaveLength(1);
      expect(doc.querySelector('meta[property="og:title"]').content).toBe(doc.title);
      expect(doc.querySelector('link[rel=canonical]').href).toBe('https://bisectriz.com' + canonical);
      expect(urls).toContain('https://bisectriz.com' + canonical);
      expect(urls.includes('https://bisectriz.com' + path)).toBe(canonical === path);
      expect(doc.querySelector('#root h1')).toBeTruthy();
      for (const a of doc.links) expect(entries.has(a.getAttribute('href'))).toBe(true);
      if (canonical === path) titles.add(doc.title);
    }
    expect(titles.size).toBe(urls.length);
    expect(robots(parse(files['app-shell.html']))).toBe('noindex');
  });

  it('does not publish previews or the closed notice', () => {
    for (const files of [build(false), build(true, false)]) {
      expect(files['sitemap.xml']).toBeUndefined();
      for (const name of Object.keys(files).filter(name => name.endsWith('.html'))) {
        expect(robots(parse(files[name]))).toBe('noindex');
      }
    }
  });

  it('clears public metadata on personal routes and restores it on navigation', () => {
    const doc = parse(build(true)['index.html']);
    const entries = pages();
    for (const path of ['/cuenta', '/repaso', '/sat/simulacro', '/unexpected']) {
      updateHead(doc.head, entries.get(path), true);
      expect(robots(doc)).toBe('noindex');
      expect(doc.querySelector('link[rel=canonical], meta[property], meta[name=description]')).toBeNull();
      updateHead(doc.head, entries.get('/primaria/estrategias/paridad'), true);
      expect(robots(doc)).toBe('index,follow');
      expect(doc.querySelector('link[rel=canonical]').href).toBe('https://bisectriz.com/olimpiada/estrategias/paridad');
    }
    updateHead(doc.head, entries.get('/'), false);
    expect(robots(doc)).toBe('noindex');
  });
});
