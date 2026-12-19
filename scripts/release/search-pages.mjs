import { SAT_GUIDES, guideTo } from '../../src/guides/sat.js';
import { OLIMPIADA_STRATEGIES, strategyTo } from '../../src/guides/olimpiada.js';
import { origin, pageLabel, searchTags } from '../../src/app/searchMetadata.js';

const virtual = 'virtual:search-pages';
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const plain = (s) => s.replaceAll('$', '').replace(/\\le\b/g, '≤');

// Only these editorial pages have public HTML. Never derive links from session
// state, request parameters or the paths of authenticated visitors.
export function pages() {
  const entries = new Map();
  function add(path, title, description, links = [], canonical = path, sections = []) {
    entries.set(path, { title, description: plain(description), links, canonical, sections });
  }
  add('/', 'Práctica de SAT Math y olimpiadas de matemática',
    'Practica matemáticas gratis en español e inglés con guías, ejercicios explicados y simulacros de SAT y olimpiadas. Puedes empezar sin cuenta.',
    ['/sat', '/primaria', '/olimpiada', '/acerca']);
  add('/acerca', 'Acerca de Bisectriz',
    'Conoce a Aldair Hoyos Torres, el profesor de matemáticas que creó Bisectriz, y el origen de sus materiales de práctica.', ['/']);
  add('/sat', 'SAT Math en español e inglés',
    'Prepara la sección de matemáticas del SAT con ejercicios por habilidad, diagnóstico, plan de estudio y simulacro de dos módulos.', ['/sat/guias']);
  add('/primaria', 'Olimpiadas de matemática de primaria',
    'Practica problemas de olimpiadas de primaria por grado, tema y nivel. Aprende estrategias y prueba un examen con tiempo.', ['/primaria/estrategias']);
  add('/olimpiada', 'Olimpiadas de matemática de secundaria',
    'Resuelve problemas de olimpiadas de secundaria, estudia estrategias y practica por tema o con un examen cronometrado.', ['/olimpiada/estrategias']);
  add('/sat/guias', 'Guías de matemáticas para el SAT',
    'Estudia álgebra, matemática avanzada, análisis de datos, geometría y trigonometría con fórmulas y ejemplos resueltos.', SAT_GUIDES.map(g => guideTo(g.id)));
  for (const g of SAT_GUIDES) {
    add(guideTo(g.id), g.title.es + ' · SAT Math', g.summary.es, ['/sat/guias'], guideTo(g.id), g.sections);
  }
  // Both school levels use the same lessons. Preserve each student's navigation
  // while pointing search engines at a single copy of each text.
  for (const base of ['/olimpiada', '/primaria']) {
    const index = strategyTo(null, base);
    add(index, 'Estrategias para resolver problemas de olimpiadas',
      'Aprende a trabajar hacia atrás, descartar opciones, identificar patrones y usar la paridad con ejemplos de olimpiadas de matemática.',
      OLIMPIADA_STRATEGIES.map(s => strategyTo(s.id, base)), strategyTo(null));
    for (const s of OLIMPIADA_STRATEGIES) {
      add(strategyTo(s.id, base), s.title.es + ' · Olimpiadas', s.summary.es, [index], strategyTo(s.id), s.sections);
    }
  }
  return entries;
}

function render(shell, entry, entries, production) {
  const { title, description, links, sections } = entry;
  const heading = escape(title);
  const label = escape(pageLabel(entry));
  const summary = escape(description);
  const tags = searchTags(entry, production).map(([key, name, value]) => key === 'rel'
    ? '<link rel="canonical" href="' + escape(value) + '" />'
    : '<meta ' + key + '="' + name + '" content="' + escape(value) + '" />');
  const topics = sections.map(s => '<li>' + escape(plain(s.heading.es)) + '</li>').join('');
  const nav = links.map(path => '<li><a href="' + path + '">' + escape(entries.get(path).title) + '</a></li>').join('');
  const intro = '<main class="mx-auto max-w-3xl px-6 py-12"><a href="/">Bisectriz</a>' +
    '<h1 class="type-display my-6">' + heading + '</h1><p class="type-body">' + summary + '</p>' +
    (topics ? '<ul class="my-6">' + topics + '</ul>' : '') +
    '<nav><ul class="my-6">' + nav + '</ul></nav></main>';
  return shell
    .replace(/<title>.*?<\/title>/, () => '<title>' + label + '</title>')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace('<meta name="robots" content="noindex" />', () => tags.join('\n    '))
    .replace('<div id="root"></div>', () => '<div id="root"><noscript>' + intro + '</noscript></div>');
}

export function searchPages({ isApp, production }) {
  const entries = pages();
  const urls = [...entries].filter(([path, page]) => page.canonical === path).map(([path]) => origin + path);
  return {
    name: 'bisectriz-search',
    resolveId(id) { if (id === virtual) return '\0' + virtual; },
    load(id) {
      if (id !== '\0' + virtual) return;
      const meta = Object.fromEntries([...entries].map(([path, { title, description, canonical }]) =>
        [path, { title, description, canonical }]));
      return 'export const indexable = ' + production + ';export default ' + JSON.stringify(meta);
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html'];
        const shell = index.source;
        const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source });
        emit('app-shell.html', shell);
        if (!isApp) return;
        for (const [path, entry] of entries) {
          const html = render(shell, entry, entries, production);
          if (path === '/') index.source = html;
          else emit(path.slice(1) + '.html', html);
        }
        emit('robots.txt', 'User-agent: *\nAllow: /\n' + (production ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''));
        if (production) emit('sitemap.xml', [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls.map(url => '  <url><loc>' + url + '</loc></url>'), '</urlset>', '',
        ].join('\n'));
      },
    },
  };
}
