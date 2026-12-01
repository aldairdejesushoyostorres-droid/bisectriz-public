#!/usr/bin/env node
// Cuaderno tokens: design/tokens.json -> src/styles/brand-tokens.css (CSS variables,
// light + dark) and src/styles/brand-theme.css (Tailwind 4 @theme mapping).
//   node scripts/brand/build-tokens.mjs          write both files
//   node scripts/brand/build-tokens.mjs --check  fail if they are out of date (CI)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const SOURCE = resolve(ROOT, 'design/tokens.json');
export const TOKENS_CSS = resolve(ROOT, 'src/styles/brand-tokens.css');
export const THEME_CSS = resolve(ROOT, 'src/styles/brand-theme.css');

const HEADER = '/* Cuaderno tokens: generated from design/tokens.json by scripts/brand/build-tokens.mjs. Do not edit by hand. */';

const colorVars = (palette, indent) =>
  Object.entries(palette).map(([name, value]) => `${indent}--${name}: ${value};`).join('\n');

const typeClass = (name, t) => {
  const decl = [
    `font-family: var(--font-${t.family})`,
    `font-size: ${t.size}`,
    `line-height: ${t.line}`,
    `font-weight: ${t.weight}`,
    t.style && `font-style: ${t.style}`,
    t.tracking && `letter-spacing: ${t.tracking}`,
    t.numeric && `font-variant-numeric: ${t.numeric}`,
  ].filter(Boolean);
  return `.type-${name} { ${decl.join('; ')}; }`;
};

export function renderTokens(tokens) {
  const { light, dark } = tokens.color;
  const scalar = [
    ...Object.entries(tokens.font).map(([k, v]) => `  --font-${k}: ${v};`),
    ...Object.entries(tokens.space).map(([k, v]) => `  --space-${k}: ${v};`),
    ...Object.entries(tokens.radius).map(([k, v]) => `  --radius-${k}: ${v};`),
    ...Object.entries(tokens.shadow).map(([k, v]) => `  --shadow-${k}: ${v};`),
    ...Object.entries(tokens.motion).map(([k, v]) => `  --motion-${k}: ${v};`),
    ...Object.entries(tokens.grid).map(([k, v]) => `  --grid-${k}: ${v};`),
  ];

  const tokensCss = [
    HEADER,
    `:root, [data-theme="light"] {\n${colorVars(light, '  ')}\n  color-scheme: light;\n}`,
    `[data-theme="dark"] {\n${colorVars(dark, '  ')}\n  color-scheme: dark;\n}`,
    `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n${colorVars(dark, '    ')}\n    color-scheme: dark;\n  }\n}`,
    `:root {\n${scalar.join('\n')}\n}`,
    ...Object.entries(tokens.type).map(([name, t]) => typeClass(name, t)),
    '',
  ].join('\n');

  const themeCss = [
    HEADER,
    '@theme inline {',
    ...Object.keys(light).map((name) => `  --color-${name}: var(--${name});`),
    ...Object.entries(tokens.font).map(([k, v]) => `  --font-${k}: ${v};`),
    ...Object.entries(tokens.radius).map(([k, v]) => `  --radius-${k}: ${v};`),
    ...Object.entries(tokens.shadow).map(([k, v]) => `  --shadow-${k}: ${v};`),
    '  --ease-cuaderno: var(--motion-ease);',
    '}',
    '',
  ].join('\n');

  return { tokensCss, themeCss };
}

function main() {
  const tokens = JSON.parse(readFileSync(SOURCE, 'utf8'));
  const { tokensCss, themeCss } = renderTokens(tokens);
  const outputs = [[TOKENS_CSS, tokensCss], [THEME_CSS, themeCss]];
  if (process.argv.includes('--check')) {
    const stale = outputs.filter(([file, css]) => {
      try { return readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== css; } catch { return true; }
    });
    if (stale.length) {
      console.error(`Out of date: ${stale.map(([f]) => f).join(', ')}. Run \`npm run tokens\`.`);
      process.exit(1);
    }
    console.log('Brand tokens are up to date.');
    return;
  }
  for (const [file, css] of outputs) writeFileSync(file, css);
  console.log('Wrote src/styles/brand-tokens.css and src/styles/brand-theme.css');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
