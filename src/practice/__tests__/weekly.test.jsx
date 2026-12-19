import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import katex from 'katex';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { WEEKLY_PROBLEMS } from '../../data/olimpiada/weekly';
import { DIFFICULTIES, TOPICS } from '../../data/olimpiada/schema';
import { LanguageProvider } from '../../i18n';
import { WEEK_COUNT, currentWeek, weeklyTo } from '../weekly';
import WeeklyIndex from '../WeeklyIndex';
import WeeklyProblem from '../WeeklyProblem';

const LETTERS = 'ABCDE';
const key = (p, lang = 'es') => p.options[lang][LETTERS.indexOf(p.correctAnswer)].replace(/\$/g, '');
const all = WEEKLY_PROBLEMS.flatMap((w) => [w.primary, w.secondary]);

describe('weekly problems', () => {
  it('has both levels of every week, well formed in both languages', () => {
    expect(WEEKLY_PROBLEMS.map((w) => w.week)).toEqual(Array.from({ length: WEEK_COUNT }, (_, i) => i + 1));
    expect(new Set(all.map((p) => p.id)).size).toBe(WEEK_COUNT * 2);
    for (const p of all) {
      expect(TOPICS, p.id).toContain(p.topic);
      expect(DIFFICULTIES, p.id).toContain(p.difficulty);
      expect(LETTERS, p.id).toContain(p.correctAnswer);
      for (const lang of ['es', 'en']) {
        expect(p.options[lang], p.id).toHaveLength(5);
        expect(new Set(p.options[lang]).size, p.id).toBe(5);
        for (const text of [p.question[lang], p.hint[lang], p.explanation[lang], ...p.options[lang]]) {
          expect(text.trim().length, p.id).toBeGreaterThan(0);
          expect(text, p.id).not.toMatch(/canguro|kangaroo/i);
          expect((text.match(/\$/g) ?? []).length % 2, text).toBe(0);
          for (const [, math] of text.matchAll(/\$([^$]+)\$/g)) expect(() => katex.renderToString(math, { throwOnError: true }), math).not.toThrow();
        }
      }
    }
    expect(WEEKLY_PROBLEMS.every((w) => w.primary.topic !== 'algebra')).toBe(true);
  });

  // The second, independent solution of every key.
  it('solves every problem again', () => {
    const p = (n) => WEEKLY_PROBLEMS[n - 1].primary;
    const s = (n) => WEEKLY_PROBLEMS[n - 1].secondary;
    const count = (from, to, ok) => { let c = 0; for (let i = from; i <= to; i += 1) if (ok(i)) c += 1; return c; };
    const near = (a, b) => Math.abs(a - b) < 1e-9;

    expect(key(p(1))).toBe(String(count(10, 99, (n) => Math.floor(n / 10) + (n % 10) === 7)));
    expect(key(s(1))).toBe(String(count(1, 360, (d) => 360 % d === 0)));

    const pets = ['gato', 'perro', 'pez'];
    const orders = pets.flatMap((e) => pets.filter((x) => x !== e).map((f) => [e, f, pets.find((x) => x !== e && x !== f)]));
    const fits = orders.filter(([e, f, g]) => e !== 'gato' && f !== 'perro' && g === 'pez');
    expect(fits).toEqual([['perro', 'gato', 'pez']]);
    expect(key(p(2))).toBe('Flor');
    expect(key(s(2))).toBe(String(5 ** 2 + 2 ** 2));

    const rect = [];
    for (let w = 1; w < 10; w += 1) if (2 * (w + w + 4) === 20) rect.push(w * (w + 4));
    expect(key(p(3))).toBe(`${rect[0]} cm²`);
    expect(near((2 * ((9 * 12) / 2)) / Math.hypot(9, 12), 7.2)).toBe(true);
    expect(key(s(3), 'en')).toBe('7.2');

    let tiles = 3;
    for (let n = 2; n <= 20; n += 1) tiles += 4;
    expect(key(p(4))).toBe(String(tiles));
    const codes = [];
    for (const a of [2, 3, 6]) for (const b of [2, 3, 6]) for (const c of [2, 3, 6]) {
      if (new Set([a, b, c]).size === 3 && a !== 6 && b !== 3 && c !== 2 && a !== 3 && b !== 2 && c !== 6) codes.push(`${a}${b}${c}`);
    }
    expect(codes).toEqual([key(s(4))]);

    expect(key(p(5))).toBe(String(4 * 3 * 2));
    expect(key(s(5))).toBe(String(Math.round((5 * Math.SQRT2) ** 2)));

    const payable = (n) => count(0, Math.floor(n / 5), (a) => (n - 5 * a) % 3 === 0) > 0;
    expect(key(p(6))).toBe(String(Math.max(...Array.from({ length: 200 }, (_, i) => i + 1).filter((n) => !payable(n)))));
    let f = 1n;
    for (let i = 1n; i <= 100n; i += 1n) f *= i;
    expect(key(s(6))).toBe(String(f.toString().match(/0+$/)[0].length));

    expect(key(p(7))).toBe(String(20 + 2 * 5));
    expect(near((3 / 4) * (2 / 5), 3 / 10)).toBe(true);
    expect(key(s(7))).toBe('\\dfrac{3}{10}');

    expect(key(p(8))).toBe(`${(8 * 8) / 4} cm²`);
    let players = 64;
    let matches = 0;
    while (players > 1) { matches += Math.floor(players / 2); players = Math.ceil(players / 2); }
    expect(key(s(8))).toBe(String(matches));

    let candies = 31;
    while (candies % 4 || candies % 6) candies += 1;
    expect(key(p(9))).toBe(String(candies));
    const seq = [2, 5];
    while (seq.length < 30) seq.push(seq.at(-1) + seq.at(-2));
    expect(key(s(9))).toBe(String(seq.filter((n) => n % 2 === 0).length));

    expect(key(p(10), 'en')).toBe(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][100 % 7]);
    const chord = 2 * 5 * Math.sin((60 * Math.PI) / 360);
    expect(near(chord, 5)).toBe(true);
    expect(key(s(10))).toBe(`${Math.round(chord)} cm`);

    expect(key(p(11))).toBe(String(count(1, 24, (a) => 24 % a === 0 && a * a <= 24)));
    let hits = 0;
    for (let a = 1; a <= 6; a += 1) for (let b = 1; b <= 6; b += 1) if ((a + b) % 4 === 0) hits += 1;
    expect(hits / 36).toBe(1 / 4);
    expect(key(s(11))).toBe('\\dfrac{1}{4}');

    expect(key(p(12))).toBe(String((9 / 3) * 2 * 6));
    let water = 0;
    while (!near((0.3 * 20) / (20 + water), 0.2)) water += 1;
    expect(key(s(12))).toBe(String(water));
  });
});

describe('weekly calendar', () => {
  it('starts on the first Monday, changes on Mondays and stops at the last week', () => {
    expect(new Date(2027, 0, 4).getDay()).toBe(1);
    expect(currentWeek(new Date(2026, 10, 5))).toBe(1);
    expect(currentWeek(new Date(2027, 0, 4))).toBe(1);
    expect(currentWeek(new Date(2027, 0, 10))).toBe(1);
    expect(currentWeek(new Date(2027, 0, 11))).toBe(2);
    expect(currentWeek(new Date(2030, 0, 1))).toBe(WEEK_COUNT);
    expect(weeklyTo(3, 'primaria')).toBe('/semana/3/primaria');
  });
});

const renderAt = (path, element, route) => render(
  <LanguageProvider initial="es">
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path={route} element={element} />
        <Route path="/semana" element={<p>Índice de semanas</p>} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);
const THIRD_WEEK = new Date(2027, 0, 20);

describe('weekly pages', () => {
  it('previews the first pair and announces the next distinct challenge', () => {
    renderAt('/s', <WeeklyIndex now={new Date(2026, 11, 19)} />, '/s');
    expect(screen.getByRole('heading', { name: 'Adelanto: Semana 1' })).toBeInTheDocument();
    expect(screen.getByText(/11 de enero de 2027/)).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('marks the final pair without promising an unpublished challenge', () => {
    renderAt('/s', <WeeklyIndex now={new Date(2027, 2, 28, 23, 59)} />, '/s');
    expect(screen.getByText(/último reto/)).toBeInTheDocument();
    expect(screen.queryByText(/próximo reto/)).toBeNull();
    expect(screen.getByRole('link', { name: 'Primaria' })).toHaveAttribute('href', '/semana/12/primaria');
  });

  it('archives both levels without changing any links on the next local Monday', () => {
    renderAt('/s', <WeeklyIndex now={new Date(2027, 2, 29)} />, '/s');
    expect(screen.getByRole('heading', { name: 'Archivo de retos semanales' })).toBeInTheDocument();
    expect(screen.queryByText(/Esta semana/)).toBeNull();
    const links = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(new Set(links).size).toBe(24);
    expect(links[0]).toBe('/semana/12/primaria');
    expect(links.at(-1)).toBe('/semana/1/secundaria');
  });

  it('does not promise a review or change progress after a missed weekly problem', async () => {
    const user = userEvent.setup();
    renderAt('/semana/1/primaria', <WeeklyProblem now={THIRD_WEEK} />, '/semana/:week/:level');
    expect(screen.getByText(/no cuentan para tu racha/)).toBeInTheDocument();
    const before = JSON.stringify(localStorage);
    await user.click(screen.getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Comprobar' }));
    expect(screen.queryByText(/vuelve mañana/)).toBeNull();
    expect(screen.getByText(/Reportar un problema/)).toBeInTheDocument();
    expect(JSON.stringify(localStorage)).toBe(before);
  });

  it('shows this week at both levels and the past ones', () => {
    renderAt('/s', <WeeklyIndex now={THIRD_WEEK} />, '/s');
    expect(screen.getByRole('heading', { level: 2, name: 'Esta semana: Semana 3' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Primaria' })).toHaveAttribute('href', '/semana/3/primaria');
    expect(screen.getByRole('link', { name: 'Secundaria' })).toHaveAttribute('href', '/semana/3/secundaria');
    expect(screen.getByRole('link', { name: /Primaria, semana 2/ })).toHaveAttribute('href', '/semana/2/primaria');
    expect(screen.queryByRole('link', { name: /semana 4/ })).toBeNull();
    expect(screen.getAllByRole('link')).toHaveLength(2 + 4);
  });

  it('solves a problem, with the solution available without answering', async () => {
    const user = userEvent.setup();
    renderAt('/semana/2/primaria', <WeeklyProblem now={THIRD_WEEK} />, '/semana/:week/:level');
    expect(screen.getByText(/Eva, Flor y Gala/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ver la solución' }));
    expect(screen.getByText('La respuesta es la B.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Volver al problema de la semana' }));
    expect(await screen.findByText('Índice de semanas')).toBeInTheDocument();
  });

  it.each(['/semana/4/primaria', '/semana/0/primaria', '/semana/x/primaria', '/semana/2/nope'])('does not open %s', (path) => {
    renderAt(path, <WeeklyProblem now={THIRD_WEEK} />, '/semana/:week/:level');
    expect(screen.getByRole('heading', { name: 'Esta página no existe' })).toBeInTheDocument();
  });
});
