import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { ALL_SAT_QUESTIONS } from '../../data/SATQuestions';
import { domainOf } from '../../data/satSkills';
import {
  HARDER_FROM, MODULE_SIZE, apportion, clock, domainResults, estimateScore, loadMocks, normalizeMocks, pickModule, practiceTargets,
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
    expect(estimateScore(0, 0)).toBe(200);
    expect(estimateScore(22, 22)).toBe(800);
    expect(estimateScore(12, 12)).toBe(530);
    expect(estimateScore(13, 11)).toBe(530);
    const scores = new Map();
    for (let a = 0; a <= MODULE_SIZE; a += 1) {
      for (let b = 0; b <= MODULE_SIZE; b += 1) {
        const score = estimateScore(a, b);
        if (scores.has(a + b)) expect(score).toBe(scores.get(a + b));
        scores.set(a + b, score);
      }
    }
    expect(scores.size).toBe(45);
    for (let n = 1; n <= 44; n += 1) {
      expect([10, 20]).toContain(scores.get(n) - scores.get(n - 1));
    }
  });

  it('suggests up to two skills by missed attempts, excluding blanks and correct answers', () => {
    const questions = ['a', 'b', 'c', 'c', 'd', 'e'].map((skill, id) => ({ id, skill }));
    expect(practiceTargets(questions, {}, {})).toEqual([]);
    expect(practiceTargets(questions, { 0: true }, { 0: 'a', 1: ' ', 2: '0', 3: 'b', 4: 'a', 5: 'c' })).toEqual(['c', 'd']);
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
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('starts the clock after loading and recovers the saved pause after a failed download', async () => {
    const user = userEvent.setup();
    const requested = [];
    let release;
    const ready = new Promise((resolve) => { release = resolve; });
    let offline = false;
    const index = fake.map((q) => ({
      id: q.id, satSkill: q.satSkill, difficulty: q.difficulty, type: q.type,
      loadQuestion: async () => {
        requested.push(q.id);
        if (offline) throw new Error('offline');
        await ready;
        return q;
      },
    }));
    const mount = () => renderAt('/sat/simulacro', <MockPage loadBank={async () => index} />);
    const draft = () => JSON.parse(sessionStorage.getItem('timed-draft:sat'));
    const first = mount();
    const start = await screen.findByRole('button', { name: 'Empezar el módulo 1' });
    await user.click(start);
    expect(requested).toHaveLength(22);
    expect(screen.queryByRole('timer')).toBeNull();
    expect(draft()).toBeNull();
    release();
    await screen.findByRole('timer');
    expect(draft().first).toEqual(requested);
    offline = true;
    await user.click(screen.getAllByRole('button', { name: 'Entregar' })[0]);
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Entregar' }));
    await screen.findByRole('button', { name: 'Recargar página' });
    const saved = draft();
    expect(saved.phase).toBe('pause');
    expect(new Set(requested).size).toBe(44);
    first.unmount();
    offline = false;
    mount();
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 2' }));
    await screen.findByRole('timer');
    expect(draft().second).toEqual(saved.second);
    expect(draft().phase).toBe('module2');
  });

  it('recovers both modules and the pause, without restarting the clock or recording twice', async () => {
    const user = userEvent.setup();
    const mount = () => renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} />);
    const read = () => JSON.parse(sessionStorage.getItem('timed-draft:sat'));
    const submit = async () => {
      await user.click(screen.getAllByRole('button', { name: 'Entregar' })[0]);
      await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Entregar' }));
    };
    const answer = async () => {
      const input = screen.queryByLabelText('Tu respuesta');
      if (input) await user.type(input, '7');
      else await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]);
    };
    const start = mount();
    await user.click(await screen.findByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Empezar el módulo 1' }));
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    await answer();
    await user.click(screen.getByRole('button', { name: 'Marcar para revisar' }));
    const original = read();
    expect(original.active.index).toBe(1);
    expect(original.active.flagged).toEqual([original.first[1]]);
    expect(original.extra).toBe(true);
    start.unmount();
    const first = mount();
    await screen.findByLabelText('Ejercicio 2 de 22');
    expect(read()).toEqual(original);
    await submit();
    const pause = read();
    expect(pause.phase).toBe('pause');
    first.unmount();
    const waiting = mount();
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 2' }));
    await answer();
    expect(read().second).toEqual(pause.second);
    const second = read();
    waiting.unmount();
    const last = mount();
    await screen.findByLabelText('Ejercicio 1 de 22');
    expect(read()).toEqual(second);
    await submit();
    expect(await screen.findByRole('img', { name: '2 de 44 correctas' })).toBeInTheDocument();
    expect(read()).toBeNull();
    expect(loadMocks()).toHaveLength(1);
    expect(loadMocks()[0].extra).toBe(true);
    expect(Object.values(loadProgress('sat').answers).map((a) => a.tries)).toEqual([1, 1]);
    last.unmount();
    mount();
    await screen.findByRole('button', { name: 'Empezar el módulo 1' });
  });

  it('hands in expired work on reload instead of granting another module', async () => {
    const user = userEvent.setup();
    const mount = () => renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} />);
    const first = mount();
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 1' }));
    first.unmount();
    const saved = JSON.parse(sessionStorage.getItem('timed-draft:sat'));
    saved.active.deadline = Date.now() - 10000;
    sessionStorage.setItem('timed-draft:sat', JSON.stringify(saved));
    mount();
    await screen.findByText(/Se acabó el tiempo/);
    expect(screen.queryByRole('timer')).toBeNull();
    expect(JSON.parse(sessionStorage.getItem('timed-draft:sat')).phase).toBe('pause');
    await user.click(screen.getByRole('button', { name: 'Salir del simulacro' }));
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Salir del simulacro' }));
    expect(sessionStorage.getItem('timed-draft:sat')).toBeNull();
    expect(loadMocks()).toHaveLength(0);
  });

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
    const score = estimateScore(1, 0);
    expect(await screen.findByRole('img', { name: '1 de 44 correctas' })).toBeInTheDocument();
    expect(screen.getByText(`${score}/800`)).toBeInTheDocument();
    expect(screen.getByText(/no predice tu puntaje SAT/)).toBeInTheDocument();
    expect(screen.getByText('Respuestas incorrectas 0 · En blanco 43')).toBeInTheDocument();
    expect(screen.queryByText('Qué practicar ahora')).toBeNull();
    expect(screen.getByText('Módulo 2, más fácil')).toBeInTheDocument();
    expect(loadMocks()[0]).toMatchObject({ score, route: 'easier', right1: 1, right2: 0 });
    expect(Object.keys(loadProgress('sat').answers)).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Revisar ejercicio por ejercicio' }));
    expect(await screen.findByText('Correcto.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(await screen.findByText(/Lo dejaste en blanco\. La respuesta es/)).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: 'Volver a los resultados' })[0]);
    expect(await screen.findByRole('img', { name: '1 de 44 correctas' })).toBeInTheDocument();
  });

  it('links only attempted errors to their review and targeted practice', async () => {
    const user = userEvent.setup();
    renderAt('/sat/simulacro', <MockPage loadBank={() => Promise.resolve(fake)} />);
    await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 1' }));
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    const typed = screen.queryByLabelText('Tu respuesta');
    if (typed) await user.type(typed, '0,5');
    else await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[1]);
    for (const n of [1, 2]) {
      if (n === 2) await user.click(await screen.findByRole('button', { name: 'Empezar el módulo 2' }));
      await user.click(screen.getAllByRole('button', { name: 'Entregar' })[0]);
      await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Entregar' }));
    }
    expect(await screen.findByText('Respuestas incorrectas 1 · En blanco 43')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /practicar/i })).toHaveAttribute('href', expect.stringMatching(/^\/sat\/practicar\?habilidad=.+/));
    await user.click(screen.getByRole('button', { name: 'Revisar mi primer error' }));
    expect(await screen.findByLabelText('Ejercicio 2 de 44')).toBeInTheDocument();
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
    expect(sessionStorage.getItem('timed-draft:sat')).toBeNull();
    expect(await screen.findByText('Página del SAT')).toBeInTheDocument();
  });

  it('preserves the extra time flag without changing historical scores', () => {
    const old = { date: '2026-11-03', score: 600, route: 'harder', right1: 13, right2: 11 };
    expect(normalizeMocks({ v: 1, runs: [old, { ...old, extra: true }] })).toEqual([old, { ...old, extra: true }]);
  });

  it('shows the correct count on the SAT page even for a legacy score', () => {
    const first = renderAt('/sat', <PathPage id="sat" />);
    expect(screen.getByRole('link', { name: /^Simulacro/ })).toHaveAttribute('href', '/sat/simulacro');
    first.unmount();
    saveMock({ score: 600, route: 'harder', right1: 13, right2: 11 }, { now: new Date(2026, 10, 3) });
    renderAt('/sat', <PathPage id="sat" />);
    expect(screen.getByText('Último simulacro, 3 de noviembre · Aciertos 24/44')).toBeInTheDocument();
  });
});
