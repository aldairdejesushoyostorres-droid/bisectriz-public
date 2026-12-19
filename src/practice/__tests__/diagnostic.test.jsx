import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { ALL_SAT_QUESTIONS } from '../../data/SATQuestions';
import { SAT_SKILLS } from '../../data/satSkills';
import {
  loadDiagnostic, normalizeDiagnostic, pickDiagnostic, saveDiagnostic, skillPracticeTo, skillWeight, studyPlan,
} from '../diagnostic';
import DiagnosticPage from '../DiagnosticPage';
import PlanPage from '../PlanPage';
import StudyPlan from '../StudyPlan';
import PracticePage from '../PracticePage';
import PathPage from '../../shell/PathPage';
import { loadProgress } from '../storage';

const sat = (id) => ALL_SAT_QUESTIONS.find((q) => q.id === id);
const renderAt = (path, element, route = path) => render(
  <LanguageProvider initial="es">
    <MemoryRouter initialEntries={[path]}>
      <Routes><Route path={route} element={element} /></Routes>
    </MemoryRouter>
  </LanguageProvider>,
);

describe('diagnostic logic', () => {
  it('picks one Normal exercise per skill, in blueprint order', () => {
    const picked = pickDiagnostic(ALL_SAT_QUESTIONS);
    expect(picked.map((q) => q.satSkill)).toEqual(SAT_SKILLS.map((s) => s.id));
    for (const q of picked) expect(q.difficulty, q.id).toBe('Normal');
  });

  it('prefers new questions on retakes, then the oldest among available peers', () => {
    const bank = ['a', 'b', 'c'].map((id) => ({ id, satSkill: 'circles', difficulty: 'Normal' }));
    const answers = { a: { answeredAt: 10 }, b: { answeredAt: 2 } };
    expect(pickDiagnostic(bank, { answers })[0].id).toBe('c');
    answers.c = { answeredAt: 11 };
    expect(pickDiagnostic(bank, { answers })[0].id).toBe('b');
  });

  it('falls back to any level when a skill has no Normal exercise', () => {
    const bank = [{ id: 'a', satSkill: 'circles', difficulty: 'Hard' }];
    expect(pickDiagnostic(bank).map((q) => q.id)).toEqual(['a']);
  });

  it('weighs a skill by its domain share split across the domain', () => {
    expect(skillWeight('equivalent-expressions')).toBeCloseTo(0.35 / 3);
    expect(skillWeight('linear-systems')).toBeCloseTo(0.35 / 5);
    expect(skillWeight('circles')).toBeCloseTo(0.15 / 4);
    expect(skillWeight('probability')).toBeCloseTo(0.15 / 7);
    expect(skillWeight('nope')).toBe(0);
  });

  it('puts the missed skills that weigh most first', () => {
    const plan = studyPlan({ probability: false, circles: false, 'linear-systems': false, 'equivalent-expressions': false, percentages: true });
    expect(plan.focus).toEqual(['equivalent-expressions', 'linear-systems', 'circles', 'probability']);
    expect(plan.solid).toEqual(['percentages']);
    expect(plan).toMatchObject({ right: 1, total: 5 });
  });

  it('keeps only valid saved data and round-trips through the device', () => {
    expect(normalizeDiagnostic(null)).toBeNull();
    expect(normalizeDiagnostic({ v: 1, date: 'ayer', skills: { circles: true } })).toBeNull();
    expect(normalizeDiagnostic({ v: 1, date: '2026-11-02', skills: { nope: true, circles: 'yes' } })).toBeNull();
    expect(normalizeDiagnostic({ v: 1, date: '2026-11-02', skills: { circles: true, nope: false } }).skills).toEqual({ circles: true });
    localStorage.clear();
    expect(saveDiagnostic({ circles: false }, { now: new Date(2026, 10, 2) })).toBe(true);
    expect(loadDiagnostic()).toEqual({ v: 1, completedAt: expect.any(Number), attemptId: expect.any(String), date: '2026-11-02', skills: { circles: false } });
  });

  it('links each skill to its practice', () => {
    expect(skillPracticeTo('one-var-data')).toBe('/sat/practicar?habilidad=one-var-data');
  });
});

describe('diagnostic page', () => {
  beforeEach(() => localStorage.clear());

  it('fetches just the selected exercise for each skill', async () => {
    const requested = [];
    const index = ALL_SAT_QUESTIONS.map((q) => ({
      id: q.id, satSkill: q.satSkill, difficulty: q.difficulty,
      loadQuestion: async () => { requested.push(q.satSkill); return q; },
    }));
    renderAt('/sat/diagnostico', <DiagnosticPage loadBank={async () => index} />);
    await screen.findByRole('button', { name: 'Comprobar' });
    expect(requested).toEqual(SAT_SKILLS.map((s) => s.id));
  });

  // Two skills, both multiple choice with a hint: linear functions (key d) and
  // equivalent expressions (key c).
  const bank = [sat('ch04-02'), sat('ch08-01')];

  it('runs without hints, then shows and saves the study plan', async () => {
    const user = userEvent.setup();
    renderAt('/sat/diagnostico', <DiagnosticPage loadBank={() => Promise.resolve(bank)} />);
    await screen.findByLabelText('Ejercicio 1 de 2');
    expect(screen.queryByRole('button', { name: 'Pista' })).toBeNull();

    // Exercise 1 (linear-functions): (d) is right. Exercise 2 (equivalent-expressions): (b) is wrong.
    await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[3]);
    await user.click(screen.getByRole('button', { name: 'Comprobar' }));
    await user.click(screen.getByRole('button', { name: 'Siguiente ejercicio' }));
    await screen.findByLabelText('Ejercicio 2 de 2');
    await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[1]);
    await user.click(screen.getByRole('button', { name: 'Comprobar' }));
    await user.click(screen.getByRole('button', { name: 'Ver resultados' }));

    expect(screen.getByRole('img', { name: '1 de 2 habilidades bien' })).toBeInTheDocument();
    const focus = screen.getByRole('heading', { name: 'Empieza por' }).parentElement;
    expect(within(focus).getByRole('link', { name: /Expresiones equivalentes/ })).toHaveAttribute('href', '/sat/practicar?habilidad=equivalent-expressions');
    expect(screen.getByRole('link', { name: 'Empezar por la primera' })).toHaveAttribute('href', '/sat/practicar?habilidad=equivalent-expressions');

    expect(loadDiagnostic().skills).toEqual({ 'linear-functions': true, 'equivalent-expressions': false });
    const progress = loadProgress('sat');
    expect(progress.answers['ch04-02'].best).toBe(1);
    expect(progress.answers['ch08-01'].review).toBeDefined();

    await user.click(screen.getByRole('button', { name: 'Repetir el diagnóstico' }));
    await screen.findByLabelText('Ejercicio 1 de 2');
  });

  it('says it in the singular when only one skill was missed', () => {
    renderAt('/sat/plan', <StudyPlan skills={{ circles: false, percentages: true }} date="2026-11-05" onRedo={() => {}} />);
    expect(screen.getByText(/^Empieza por la habilidad que fallaste./)).toBeInTheDocument();
  });

  it('shows the saved plan at /sat/plan, or an invitation without one', () => {
    const first = renderAt('/sat/plan', <PlanPage />);
    expect(screen.getByText('Todavía no tienes un plan de estudio')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Hacer el diagnóstico' })).toHaveAttribute('href', '/sat/diagnostico');
    first.unmount();
    saveDiagnostic({ circles: false, percentages: true });
    renderAt('/sat/plan', <PlanPage />);
    expect(screen.getByRole('img', { name: '1 de 2 habilidades bien' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Acertaste en este diagnóstico' })).toBeInTheDocument();
  });

  it('offers the diagnostic on the SAT page, and the plan once it exists', () => {
    const first = renderAt('/sat', <PathPage id="sat" />);
    expect(screen.getByRole('link', { name: /^Diagnóstico/ })).toHaveAttribute('href', '/sat/diagnostico');
    first.unmount();
    saveDiagnostic({ circles: true });
    const second = renderAt('/sat', <PathPage id="sat" />);
    expect(screen.getByRole('link', { name: /Ver tu plan/ })).toHaveAttribute('href', '/sat/plan');
    second.unmount();
    renderAt('/olimpiada', <PathPage id="secondary" />);
    expect(screen.queryByText('Diagnóstico')).toBeNull();
  });
});

describe('practice on one skill', () => {
  beforeEach(() => localStorage.clear());

  it('takes only that skill’s exercises and names the session after it', async () => {
    const bank = [sat('ch04-02'), sat('ch08-01'), sat('ch08-02')];
    renderAt('/sat/practicar?habilidad=equivalent-expressions', <PracticePage id="sat" loadBank={() => Promise.resolve(bank)} />, '/sat/practicar');
    await screen.findByLabelText('Ejercicio 1 de 2');
    expect(screen.getAllByText('Expresiones equivalentes').length).toBeGreaterThan(0);
  });

  it('ignores an unknown skill', async () => {
    const bank = [sat('ch04-02'), sat('ch08-01')];
    renderAt('/sat/practicar?habilidad=nope', <PracticePage id="sat" loadBank={() => Promise.resolve(bank)} />, '/sat/practicar');
    await screen.findByLabelText('Ejercicio 1 de 2');
  });
});
