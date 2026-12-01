import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { ALL_SAT_QUESTIONS } from '../../data/SATQuestions';
import { domainOf } from '../../data/satSkills';
import {
  HARDER_FROM, MODULE_SIZE, apportion, clock, domainResults, estimateScore, loadMocks, normalizeMocks, pickModule,
  routeAfter, saveMock,
} from '../mock';
import MockPage from '../MockPage';
import PathPage from '../../shell/PathPage';
import { loadProgress } from '../storage';

const renderAt = (path, element) => render(
  <LanguageProvider initial="es">
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path={path} element={element} />
        <Route path="/sat" element={<p>Página del SAT</p>} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);

const count = (list, fn) => list.reduce((m, q) => ({ ...m, [fn(q)]: (m[fn(q)] ?? 0) + 1 }), {});

describe('mock test logic', () => {
  it('splits a total by shares, largest remainder first', () => {
    expect(apportion(22, { algebra: 0.35, advanced: 0.35, data: 0.15, geometry: 0.15 })).toEqual({ algebra: 8, advanced: 8, data: 3, geometry: 3 });
    expect(apportion(8, { Easy: 1, Normal: 1, Hard: 1 })).toEqual({ Easy: 3, Normal: 3, Hard: 2 });
    expect(apportion(3, { Easy: 0.1, Normal: 0.4, Hard: 0.5 })).toEqual({ Easy: 0, Normal: 1, Hard: 2 });
  });

  it('picks 22 exercises in the real proportions, easy to hard, without repeats', () => {
    const first = pickModule(ALL_SAT_QUESTIONS, 'first');
    expect(first).toHaveLength(MODULE_SIZE);
    expect(new Set(first.map((q) => q.id)).size).toBe(MODULE_SIZE);
    expect(count(first, (q) => domainOf(q.satSkill))).toEqual({ algebra: 8, advanced: 8, data: 3, geometry: 3 });
    const ranks = first.map((q) => ['Easy', 'Normal', 'Hard'].indexOf(q.difficulty));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));

    const harder = pickModule(ALL_SAT_QUESTIONS, 'harder', { exclude: first.map((q) => q.id) });
    const easier = pickModule(ALL_SAT_QUESTIONS, 'easier');
    expect(harder.some((q) => first.includes(q))).toBe(false);
    const levels = (m) => count(m, (q) => q.difficulty);
    expect(levels(harder).Hard).toBeGreaterThan(levels(harder).Easy ?? 0);
    expect(levels(easier).Easy).toBeGreaterThan(levels(easier).Hard ?? 0);
  });

  it('prefers exercises never answered on this device', () => {
    const bank = ALL_SAT_QUESTIONS.filter((q) => domainOf(q.satSkill) === 'geometry');
    const answers = Object.fromEntries(bank.slice(0, bank.length - 10).map((q) => [q.id, { best: 1 }]));
    const fresh = bank.slice(-10).map((q) => q.id);
    const picked = pickModule(bank, 'first', { answers });
    expect(picked).toHaveLength(MODULE_SIZE);
    for (const id of fresh) expect(picked.map((q) => q.id)).toContain(id);
  });

  it('borrows from other levels and domains when the bank is thin', () => {
    const bank = Array.from({ length: 30 }, (_, i) => ({ id: `q${i}`, satSkill: 'linear-one-var', difficulty: 'Hard' }));
    expect(pickModule(bank, 'easier')).toHaveLength(MODULE_SIZE);
  });

  it('routes and scores on the 200–800 scale', () => {
    expect(routeAfter(HARDER_FROM - 1)).toBe('easier');
    expect(routeAfter(HARDER_FROM)).toBe('harder');
    expect(estimateScore(0, 0, 'easier')).toBe(200);
    expect(estimateScore(22, 22, 'harder')).toBe(800);
    expect(estimateScore(12, 22, 'easier')).toBe(510);
    expect(estimateScore(13, 0, 'harder')).toBe(480);
    expect(estimateScore(13, 11, 'harder')).toBe(600);
    for (let a = 0; a <= 22; a += 1) {
      for (let b = 0; b <= 22; b += 1) {
        const s = estimateScore(a, b, routeAfter(a));
        expect(s % 10).toBe(0);
        expect(s).toBeGreaterThanOrEqual(200);
        expect(s).toBeLessThanOrEqual(800);
      }
    }
  });

  it('counts right answers by domain and writes the clock', () => {
    const qs = [{ id: 'a', domain: 'algebra' }, { id: 'b', domain: 'algebra' }, { id: 'c', domain: 'geometry' }];
    expect(domainResults(qs, { a: true, c: false })).toEqual([
      { domain: 'algebra', right: 1, total: 2 },
      { domain: 'geometry', right: 0, total: 1 },
    ]);
    expect(clock(35 * 60 * 1000)).toBe('35:00');
    expect(clock(61_001)).toBe('01:02');
    expect(clock(-5)).toBe('00:00');
  });

  it('keeps only valid saved runs, newest first', () => {
    expect(normalizeMocks(null)).toEqual([]);
    expect(normalizeMocks({ v: 1, runs: [{ date: '2026-11-03', score: 900, route: 'harder', right1: 1, right2: 1 }] })).toEqual([]);
    localStorage.clear();
    expect(saveMock({ score: 510, route: 'easier', right1: 12, right2: 22 }, { now: new Date(2026, 10, 2) })).toBe(true);
    expect(saveMock({ score: 600, route: 'harder', right1: 13, right2: 11 }, { now: new Date(2026, 10, 3) })).toBe(true);
    expect(loadMocks().map((r) => r.score)).toEqual([600, 510]);
    expect(saveMock({ score: 5, route: 'harder', right1: 0, right2: 0 })).toBe(false);
  });
});

// A bank of 60 made-up exercises in the four domains: key "1" is always (a), and the
// first ten are typed (key 7).
const SKILLS = ['linear-one-var', 'equivalent-expressions', 'percentages', 'circles'];
const LEVELS = ['Easy', 'Normal', 'Hard'];
const fake = Array.from({ length: 60 }, (_, i) => (i < 10
  ? { id: `t${i}`, type: 'free-response', question: `Typed ${i}`, correctAnswer: '7', satSkill: SKILLS[i % 4], difficulty: LEVELS[i % 3], explanation: 'Seven.' }
  : { id: `m${i}`, type: 'multiple-choice', question: `Choice ${i}`, options: ['1', '2', '3', '4'], correctAnswer: '1', satSkill: SKILLS[i % 4], difficulty: LEVELS[i % 3], explanation: 'One.' }));

describe('mock test page', () => {
  beforeEach(() => localStorage.clear());

  it('offers 50% extra time, and the module clock follows it', async () => {
    const user = userEvent.setup();
    renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} />);
    const box = await screen.findByRole('checkbox', { name: 'Tiempo extra (+50%)' });
    expect(box).not.toBeChecked();
    await user.click(box);
    expect(screen.getByText(/53 minutos en vez de 35/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Empezar el módulo 1' }));
    expect(screen.getByRole('timer')).toHaveTextContent('53:00');
  });

  it('runs both modules, then scores, saves and reviews', async () => {
    const user = userEvent.setup();
    renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} />);
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 1' }));

    expect(screen.getByRole('timer')).toHaveTextContent('35:00');
    expect(screen.queryByRole('button', { name: 'Comprobar' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Pista' })).toBeNull();
    // Exercise 1: answer it (right if it is a choice), mark it, move on.
    const typed = screen.queryByLabelText('Tu respuesta');
    if (typed) await user.type(typed, '7');
    else await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Marcar para revisar' }));
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    await screen.findByLabelText('Ejercicio 2 de 22');
    const sheet = screen.getByRole('region', { name: 'Hoja de respuestas' });
    expect(within(sheet).getByRole('button', { name: 'Ejercicio 1: respondido, marcado para revisar' })).toBeInTheDocument();
    expect(within(sheet).getByRole('button', { name: 'Ejercicio 2: en blanco' })).toHaveAttribute('aria-current', 'step');

    await user.click(screen.getAllByRole('button', { name: 'Entregar' })[0]);
    expect(screen.getByText(/En blanco: 21\. Marcados para revisar: 1\./)).toBeInTheDocument();
    await user.click(within(screen.getByText('¿Entregar el módulo 1?').parentElement).getByRole('button', { name: 'Entregar' }));

    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 2' }));
    await screen.findByText('Módulo 2, ejercicio 1 de 22');
    await user.click(screen.getAllByRole('button', { name: 'Entregar' })[0]);
    await user.click(within(screen.getByText('¿Entregar el módulo 2?').parentElement).getByRole('button', { name: 'Entregar' }));

    // One right in module 1 → easier route; nothing in module 2.
    const score = estimateScore(1, 0, 'easier');
    expect(await screen.findByRole('img', { name: `Puntaje estimado: ${score} de 800` })).toBeInTheDocument();
    expect(screen.getByText('Módulo 2, más fácil')).toBeInTheDocument();
    expect(loadMocks()[0]).toMatchObject({ score, route: 'easier', right1: 1, right2: 0 });
    expect(Object.keys(loadProgress('sat').answers)).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Revisar ejercicio por ejercicio' }));
    expect(await screen.findByText('Correcto.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(await screen.findByText(/Lo dejaste en blanco\. La respuesta es/)).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: 'Volver a los resultados' })[0]);
    expect(await screen.findByRole('img', { name: `Puntaje estimado: ${score} de 800` })).toBeInTheDocument();
  });

  it('hands the module in when the time runs out', async () => {
    const user = userEvent.setup();
    renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} minutes={1 / 60} />);
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 1' }));
    expect(await screen.findByText(/Se acabó el tiempo/, {}, { timeout: 4000 })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Empezar el módulo 2' })).toBeInTheDocument();
  });

  it('asks before leaving, and leaves', async () => {
    const user = userEvent.setup();
    renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} />);
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 1' }));
    await user.click(screen.getByRole('button', { name: 'Salir del simulacro' }));
    expect(screen.getByText('¿Salir del simulacro?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Seguir trabajando' }));
    expect(screen.queryByText('¿Salir del simulacro?')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Salir del simulacro' }));
    await user.click(screen.getAllByRole('button', { name: 'Salir del simulacro' })[1]);
    expect(await screen.findByText('Página del SAT')).toBeInTheDocument();
  });

  it('offers the mock test on the SAT page with the last score', () => {
    const first = renderAt('/sat', <PathPage id="sat" />);
    expect(screen.getByRole('link', { name: /^Simulacro/ })).toHaveAttribute('href', '/sat/simulacro');
    first.unmount();
    saveMock({ score: 600, route: 'harder', right1: 13, right2: 11 }, { now: new Date(2026, 10, 3) });
    renderAt('/sat', <PathPage id="sat" />);
    expect(screen.getByText('Último simulacro, 3 de noviembre: 600 (estimado)')).toBeInTheDocument();
  });
});
