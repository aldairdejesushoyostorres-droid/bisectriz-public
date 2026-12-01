import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import katex from 'katex';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { EXAM_MINUTES, EXAM_SIZE, PENALTY } from '../../practice/olimpiadaExam';
import { OLIMPIADA_STRATEGIES, strategyById, strategyTo } from '../olimpiada';
import StrategiesIndex from '../StrategiesIndex';
import StrategyPage from '../StrategyPage';

const LANGS = ['es', 'en'];
const texts = (g) => LANGS.flatMap((lang) => [
  g.title[lang],
  g.summary[lang],
  ...g.sections.flatMap((s) => [s.heading[lang], ...s.body[lang]]),
  ...(g.example ? [g.example[lang].statement, ...g.example[lang].steps, g.example[lang].answer] : []),
]);

describe('strategy lessons content', () => {
  it('has every text in both languages, with math that renders', () => {
    expect(new Set(OLIMPIADA_STRATEGIES.map((s) => s.id)).size).toBe(OLIMPIADA_STRATEGIES.length);
    for (const s of OLIMPIADA_STRATEGIES) {
      expect(s.sections.length, s.id).toBeGreaterThan(0);
      for (const sec of s.sections) expect(sec.body.es.length, s.id).toBe(sec.body.en.length);
      if (s.example) expect(s.example.es.steps.length, s.id).toBe(s.example.en.steps.length);
      for (const text of texts(s)) {
        expect(text.trim().length, s.id).toBeGreaterThan(0);
        expect(s.summary.es + s.summary.en, s.id).not.toContain('$');
        expect((text.match(/\$/g) ?? []).length % 2, text).toBe(0);
        expect(text, s.id).not.toMatch(/canguro|kangaroo/i);
        for (const [, math] of text.matchAll(/\$([^$]+)\$/g)) expect(() => katex.renderToString(math, { throwOnError: true }), math).not.toThrow();
      }
    }
  });

  it('teaches every strategy of the spec, each with an example', () => {
    for (const id of ['hacia-atras', 'descartar', 'patrones', 'dibujar', 'casos-pequenos']) {
      expect(strategyById(id)?.example, id).toBeTruthy();
    }
    expect(strategyById('nope')).toBeNull();
    expect(strategyTo('hacia-atras')).toBe('/olimpiada/estrategias/hacia-atras');
  });

  // The exam lesson quotes these numbers: if the exam changes, so must the lesson.
  it('matches the real exam', () => {
    expect([EXAM_SIZE, EXAM_MINUTES, PENALTY]).toEqual([30, 75, 1 / 4]);
    const guess = (options) => 1 / options - ((options - 1) / options) * PENALTY;
    expect(guess(5)).toBeCloseTo(0);
    expect(guess(4)).toBeCloseTo(1 / 16);
  });

  // The second, independent solution of each worked example.
  it('solves the examples again', () => {
    let money = 30;
    for (let shop = 0; shop < 3; shop += 1) money -= money / 2 + 1;
    expect(money).toBe(2);

    expect(347 * 26).toBe(9022);

    let digits = '';
    let rest = 1;
    for (let i = 0; i < 100; i += 1) {
      rest *= 10;
      digits += Math.floor(rest / 7);
      rest %= 7;
    }
    expect(digits[99]).toBe('8');

    expect(8 * 6 - 6 * 4).toBe(24);

    expect(Array.from({ length: 50 }, (_, i) => 2 * i + 1).reduce((a, b) => a + b, 0)).toBe(2500);

    const ends = new Set();
    for (let mask = 0; mask < 2 ** 6; mask += 1) {
      let at = 0;
      for (let k = 1; k <= 6; k += 1) at += (mask >> (k - 1)) & 1 ? k : -k;
      ends.add(at);
    }
    expect(ends.has(0)).toBe(false);
    expect([...ends].every((n) => n % 2 !== 0)).toBe(true);
  });
});

const renderAt = (path, lang = 'es') => render(
  <LanguageProvider initial={lang}>
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/olimpiada/estrategias" element={<StrategiesIndex />} />
        <Route path="/olimpiada/estrategias/:id" element={<StrategyPage />} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);

describe('strategy pages', () => {
  it('lists every lesson', () => {
    renderAt('/olimpiada/estrategias');
    expect(screen.getByRole('heading', { level: 1, name: 'Estrategias de resolución' })).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(OLIMPIADA_STRATEGIES.length);
    expect(screen.getByRole('link', { name: /Trabajar hacia atrás/ })).toHaveAttribute('href', '/olimpiada/estrategias/hacia-atras');
  });

  it('shows a lesson with its example, in either language', () => {
    renderAt('/olimpiada/estrategias/hacia-atras');
    expect(screen.getByRole('heading', { level: 1, name: 'Trabajar hacia atrás' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ejemplo resuelto' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Todas las lecciones' })).toHaveAttribute('href', '/olimpiada/estrategias');
  });

  it('shows the exam lesson without an example, and a missing one as not found', () => {
    const first = renderAt('/olimpiada/estrategias/examen', 'en');
    expect(screen.getByRole('heading', { level: 1, name: 'How to approach the exam' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Worked example' })).toBeNull();
    first.unmount();
    renderAt('/olimpiada/estrategias/nope');
    expect(screen.getByRole('heading', { name: 'Esta página no existe' })).toBeInTheDocument();
  });
});

describe('strategy lessons under each path', () => {
  it('keeps a primary student in Primaria (list, lesson, practice and back)', () => {
    render(
      <LanguageProvider initial="es">
        <MemoryRouter initialEntries={['/primaria/estrategias/dibujar']}>
          <Routes>
            <Route path="/primaria/estrategias/:id" element={<StrategyPage base="/primaria" />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
    );
    for (const link of screen.getAllByRole('link', { name: 'Practicar 10' })) expect(link).toHaveAttribute('href', '/primaria/practicar');
    expect(screen.getByRole('link', { name: 'Todas las lecciones' })).toHaveAttribute('href', '/primaria/estrategias');
    expect(strategyTo('dibujar', '/primaria')).toBe('/primaria/estrategias/dibujar');
  });
});
