import assert from 'node:assert/strict';
import test from 'node:test';
import { checkProduction } from './check-production.mjs';

const assets = {
  '/': ['text/html', '<title>Bisectriz</title><div id="root"></div><script src="/assets/index-A_.js"></script><link href="/assets/index-1.css">'],
  '/assets/index-A_.js': ['application/javascript', '"assets/MathText-22.css"'],
  '/assets/index-1.css': ['text/css', 'html{color:black}'],
  '/assets/MathText-22.css': ['text/css', '.math{color:black}'],
  '/question-images/sat/ch20-n05.svg': ['image/svg+xml', '<svg><path/></svg>'],
  '/question-images/olimpiada/ol-p5-015.svg': ['image/svg+xml', '<svg><path/></svg>'],
};

function fixture(overrides = {}, seen = []) {
  return async (url, options) => {
    const { origin, pathname } = new URL(url);
    assert.equal(origin, 'https://bisectriz.com');
    assert.equal(options.redirect, 'manual');
    seen.push(pathname);
    const [type, body, status = 200] = overrides[pathname] ?? assets[pathname];
    return new Response(body, { status, headers: { 'content-type': type + '; charset=utf-8' } });
  };
}

test('follows current build filenames and checks each representative asset', async () => {
  const seen = [];
  await checkProduction(fixture({}, seen));
  assert.deepEqual(seen.sort(), Object.keys(assets).sort());
});

for (const [label, path, replacement, error] of [
  ['redirect', '/', ['text/html', '', 307], /returned 307/],
  ['placeholder', '/', ['text/html', '<title>Bisectriz</title>'], /Missing app shell/],
  ['missing MathText CSS', '/assets/MathText-22.css', ['text/html', '', 404], /returned 404/],
  ['HTML fallback', '/question-images/sat/ch20-n05.svg', assets['/'], /text\/html/],
  ['truncated diagram', '/question-images/olimpiada/ol-p5-015.svg', ['image/svg+xml', '<svg>'], /Unexpected content/],
]) {
  test('rejects ' + label, async () => {
    await assert.rejects(checkProduction(fixture({ [path]: replacement })), error);
  });
}
