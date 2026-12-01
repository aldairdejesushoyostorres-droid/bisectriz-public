// What the browser installs (PWA manifest) and the page head, per build. Read by
// vite.config.js. The new app carries the brand; the closed-site notice in
// production stays neutral until launch (PLAN F0-3: it never names the new brand).
import { BRAND_NAME } from '../brand/name.js';

// Cuaderno paper (light / dark), from design/tokens.json.
const PAPER = { light: '#F2F4F3', dark: '#111816' };

export function appManifest() {
  return {
    name: BRAND_NAME,
    short_name: BRAND_NAME,
    description: 'Práctica de matemática gratuita: SAT Math y olimpiadas de matemática, en español e inglés.',
    lang: 'es',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: PAPER.light,
    background_color: PAPER.light,
    icons: [
      { src: '/app/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/app/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/app/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}

export function noticeManifest() {
  return {
    name: 'Próximamente · Coming soon',
    short_name: 'Próximamente',
    lang: 'es',
    description: 'Estamos construyendo algo nuevo. We’re building something new.',
    display: 'standalone',
    theme_color: '#0f172a',
    background_color: '#0f172a',
    icons: [
      { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}

const HEAD_START = '<!-- Icons -->';
const HEAD_END = '<!-- /Social -->';

/** index.html head for the new app: brand icons, title, description, paper-colored bars. */
export function appHead(html) {
  const start = html.indexOf(HEAD_START);
  const end = html.indexOf(HEAD_END);
  if (start === -1 || end === -1) throw new Error('index.html: head markers missing');
  const head = [
    '<link rel="icon" href="/app/favicon.svg" type="image/svg+xml" />',
    '<link rel="apple-touch-icon" href="/app/icon-180.png" />',
    `<title>${BRAND_NAME}: práctica de matemática</title>`,
    '<meta name="description" content="Práctica de matemática gratuita y sin anuncios: SAT Math y olimpiadas de matemática, en español e inglés." />',
    `<meta name="theme-color" content="${PAPER.light}" media="(prefers-color-scheme: light)" />`,
    `<meta name="theme-color" content="${PAPER.dark}" media="(prefers-color-scheme: dark)" />`,
    '<meta name="robots" content="noindex" />',
  ].join('\n    ');
  return html.slice(0, start) + head + '\n    ' + html.slice(end + HEAD_END.length);
}

// The text face of statements and guides. Fetched from the start, it is there when the
// app first paints: a guide's paragraphs do not rewrap when it arrives (CLS, PLAN F6-2).
const PRELOADED_FONT = /newsreader-latin-400-normal-[^/]+\.woff2$/;

/** Adds the preload of the text font; `assets` are the file names of the build. */
export function preloadTextFont(html, assets) {
  const font = assets.find((name) => PRELOADED_FONT.test(name));
  if (!font) throw new Error('build: text font missing, cannot preload it');
  const link = `<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin />`;
  return html.replace('</head>', () => `  ${link}\n  </head>`);
}
