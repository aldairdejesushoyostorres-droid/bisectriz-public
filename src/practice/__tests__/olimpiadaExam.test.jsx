import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { OLIMPIADA_PROBLEMS } from '../../data/olimpiada';
import {
  EXAM_SIZE, PER_LEVEL, examGrades, formatPoints, loadExams, maxScore, normalizeExams, pickExam, saveExam, scoreExam,
} from '../olimpiadaExam';
import OlimpiadaExamPage from '../OlimpiadaExamPage';
import PathPage from '../../shell/PathPage';
import { fromOlimpiada } from '../question';
import { loadProgress } from '../storage';

const renderAt = (path, element) => render(
  <LanguageProvider initial="es">
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path={path} element={element} />
        <Route path="/olimpiada" element={<p>Página de secundaria</p>} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);

const LEVELS = ['easy', 'medium', 'hard'];
// A made-up 1.er año bank: 12 problems per level, the key always A; plus two of 2.º año.
const text = (s) => ({ es: s, en: s });
const problem = (id, grade, difficulty) => ({
  id, stage: 'secondary', grade, topic: 'numbers', difficulty,
  question: text(`Problema ${id}`), options: { es: ['1', '2', '3', '4', '5'], en: ['1', '2', '3', '4', '5'] },
  correctAnswer: 'A', hint: text('Pista.'), explanation: text(`Solución ${id}.`), check: 'x', source: 'original',
});
const fake = [
  ...LEVELS.flatMap((d) => Array.from({ length: 12 }, (_, i) => problem(`ol-s1-${d}-${i}`, 1, d))),
  problem('ol-s2-a', 2, 'easy'), problem('ol-s2-b', 2, 'hard'),
];

describe('Olimpiada exam logic', () => {
  it('offers only the years with enough problems of every level', () => {
    expect(examGrades(fake)).toEqual(['s1']);
    expect(examGrades(OLIMPIADA_PROBLEMS)).toContain('s1');
  });

  it('picks ten per level, easy to hard, unseen first', () => {
    const exam = pickExam(fake, 's1');
    expect(exam).toHaveLength(EXAM_SIZE);
    expect(new Set(exam.map((p) => p.id)).size).toBe(EXAM_SIZE);
    expect(exam.map((p) => p.difficulty)).toEqual(LEVELS.flatMap((d) => Array(PER_LEVEL).fill(d)));
    const seen = Object.fromEntries(fake.filter((p) => p.id.endsWith('-0') || p.id.endsWith('-11')).map((p) => [p.id, { best: 1 }]));
    const fresh = pickExam(fake, 's1', { answers: seen });
    expect(fresh.some((p) => seen[p.id])).toBe(false);
    // The real bank: a full exam for every year.
    expect(EXAM_SIZE).toBe(30);
    expect(examGrades(OLIMPIADA_PROBLEMS)).toEqual(['s1', 's2', 's3', 's4', 's5']);
    for (const g of examGrades(OLIMPIADA_PROBLEMS)) expect(pickExam(OLIMPIADA_PROBLEMS, g)).toHaveLength(EXAM_SIZE);
    expect(examGrades(OLIMPIADA_PROBLEMS, 'primary')).toEqual(['p5', 'p6']);
    expect(pickExam(OLIMPIADA_PROBLEMS, 'p5')).toHaveLength(EXAM_SIZE);
  });

  it('scores olympiad-style: start points, +value right, −¼ value wrong, 0 blank', () => {
    const exam = pickExam(fake, 's1');
    expect(maxScore(exam)).toBe(30 + 10 * (3 + 4 + 5));
    const allRight = Object.fromEntries(exam.map((p) => [p.id, 'A']));
    expect(scoreExam(exam, allRight)).toMatchObject({ score: 150, max: 150, right: 30, wrong: 0, blank: 0 });
    expect(scoreExam(exam, {})).toMatchObject({ score: 30, right: 0, wrong: 0, blank: 30 });
    // Everything wrong: 30 − (10·3 + 10·4 + 10·5)/4 = 0, never below zero.
    const allWrong = Object.fromEntries(exam.map((p) => [p.id, 'B']));
    expect(scoreExam(exam, allWrong)).toMatchObject({ score: 0, wrong: 30, lost: 30 });
    // One easy right, one hard wrong: 30 + 3 − 1.25.
    const hard = exam.find((p) => p.difficulty === 'hard');
    const s = scoreExam(exam, { [exam[0].id]: 'A', [hard.id]: 'C' });
    expect(s).toMatchObject({ score: 31.75, gained: 3, lost: 1.25, right: 1, wrong: 1, blank: 28 });
    expect(s.byLevel).toEqual([
      { level: 'easy', points: 3, right: 1, total: 10 },
      { level: 'medium', points: 4, right: 0, total: 10 },
      { level: 'hard', points: 5, right: 0, total: 10 },
    ]);
    expect(formatPoints(16.75, 'es')).toBe('16,75');
    expect(formatPoints(16.75, 'en')).toBe('16.75');
  });

  it('adapts a bank problem in either language with its points and topic', () => {
    const p = OLIMPIADA_PROBLEMS[0];
    const es = fromOlimpiada(p, 'es');
    expect(es).toMatchObject({ id: p.id, module: 'olympiad', kind: 'choice', answer: p.correctAnswer, lang: 'es', topic: p.topic, level: p.difficulty });
    expect(es.options.map((o) => o.letter)).toEqual(['A', 'B', 'C', 'D', 'E']);
    expect(es.points).toBe({ easy: 3, medium: 4, hard: 5 }[p.difficulty]);
    expect(fromOlimpiada(p, 'en').statement).toBe(p.question.en);
  });

  it('keeps only valid saved runs, newest first', () => {
    expect(normalizeExams(null)).toEqual([]);
    expect(normalizeExams({ v: 1, runs: [{ date: '2026-11-03', grade: 's1', score: 80, max: 75, right: 1, wrong: 0, blank: 0 }] })).toEqual([]);
    expect(normalizeExams({ v: 1, runs: [{ date: '2026-11-03', grade: 's1', score: 10.3, max: 75, right: 1, wrong: 0, blank: 0 }] })).toEqual([]);
    localStorage.clear();
    expect(saveExam({ grade: 's1', score: 16.75, max: 75, right: 1, wrong: 1, blank: 13 }, { now: new Date(2026, 10, 2) })).toBe(true);
    expect(saveExam({ grade: 's1', score: 40, max: 75, right: 7, wrong: 2, blank: 6 }, { now: new Date(2026, 10, 3) })).toBe(true);
    expect(loadExams().map((r) => r.score)).toEqual([40, 16.75]);
    expect(saveExam({ grade: 'x9', score: 1, max: 75, right: 0, wrong: 0, blank: 0 })).toBe(false);
  });
});

describe('Olimpiada exam page', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('restores the selected year, position, answers and flags on reload, then expires once', async () => {
    const user = userEvent.setup();
    const mount = () => renderAt('/olimpiada/examen', <OlimpiadaExamPage loadBank={() => Promise.resolve(fake)} />);
    const first = mount();
    await user.click(await screen.findByRole('button', { name: 'Empezar el examen de 1.er año' }));
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    await user.click(screen.getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Marcar para revisar' }));
    first.unmount();
    const key = 'timed-draft:secondary';
    const draft = JSON.parse(sessionStorage.getItem(key));
    const second = mount();
    await screen.findByText('Problema 2 de 30');
    expect(screen.getAllByRole('radio')[0]).toBeChecked();
    expect(JSON.parse(sessionStorage.getItem(key))).toEqual(draft);
    second.unmount();
    draft.active.deadline = Date.now() - 1000;
    sessionStorage.setItem(key, JSON.stringify(draft));
    mount();
    await screen.findByText(/Se acabó el tiempo/);
    expect(loadExams()).toHaveLength(1);
    expect(loadExams()[0]).toMatchObject({ right: 1, blank: 29 });
    expect(sessionStorage.getItem(key)).toBeNull();
  });

  it('runs an exam, then scores, saves and reviews', async () => {
    const user = userEvent.setup();
    renderAt('/olimpiada/examen', <OlimpiadaExamPage loadBank={() => Promise.resolve(fake)} />);
    expect(await screen.findByRole('heading', { name: 'Examen de Olimpiada', level: 1 })).toBeInTheDocument();
    expect(screen.queryByText('2.º año')).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Empezar el examen de 1.er año' }));

    expect(screen.getByRole('timer')).toHaveTextContent('75:00');
    expect(screen.queryByRole('button', { name: 'Calculadora' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Pista' })).toBeNull();
    expect(screen.getByText('Problema 1, 3 puntos')).toBeInTheDocument();
    // Problem 1 right (key A), problem 2 wrong, the rest blank.
    await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    await screen.findByText('Problema 2 de 30');
    await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[1]);

    await user.click(screen.getAllByRole('button', { name: 'Entregar' })[0]);
    expect(screen.getByText(/En blanco: 28\. Marcados para revisar: 0\./)).toBeInTheDocument();
    await user.click(within(screen.getByText('¿Entregar el examen?').parentElement).getByRole('button', { name: 'Entregar' }));

    // 30 + 3 − 3/4 = 32,25.
    expect(await screen.findByRole('img', { name: '32,25 de 150 puntos' })).toBeInTheDocument();
    expect(screen.getByText('Fáciles, 3 puntos')).toBeInTheDocument();
    expect(loadExams()[0]).toMatchObject({ grade: 's1', score: 32.25, max: 150, right: 1, wrong: 1, blank: 28 });
    expect(Object.keys(loadProgress('olympiad').answers)).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: 'Revisar problema por problema' }));
    expect(await screen.findByText('Correcto.')).toBeInTheDocument();
    expect(screen.getByText('Números')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Siguiente' }));
    expect(await screen.findByText('Esta no. La respuesta es la A.')).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: 'Volver a los resultados' })[0]);
    expect(await screen.findByRole('img', { name: '32,25 de 150 puntos' })).toBeInTheDocument();
  });

  it('hands the exam in when the time runs out', async () => {
    const user = userEvent.setup();
    renderAt('/olimpiada/examen', <OlimpiadaExamPage loadBank={() => Promise.resolve(fake)} minutes={1 / 60} />);
    await user.click(await screen.findByRole('button', { name: 'Empezar el examen de 1.er año' }));
    expect(await screen.findByText(/Se acabó el tiempo/, {}, { timeout: 4000 })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '30 de 150 puntos' })).toBeInTheDocument();
  });

  it('asks before leaving, and leaves', async () => {
    const user = userEvent.setup();
    renderAt('/olimpiada/examen', <OlimpiadaExamPage loadBank={() => Promise.resolve(fake)} />);
    await user.click(await screen.findByRole('button', { name: 'Empezar el examen de 1.er año' }));
    await user.click(screen.getByRole('button', { name: 'Salir del examen' }));
    expect(screen.getByText('¿Salir del examen?')).toBeInTheDocument();
    await user.click(screen.getAllByRole('button', { name: 'Salir del examen' })[1]);
    expect(await screen.findByText('Página de secundaria')).toBeInTheDocument();
  });

  it('offers the exam on the secondary page with the last score', () => {
    const first = renderAt('/secundaria-page', <PathPage id="secondary" />);
    expect(screen.getByRole('link', { name: /^Examen de Olimpiada/ })).toHaveAttribute('href', '/olimpiada/examen');
    expect(screen.getByRole('link', { name: /^Práctica por tema/ })).toHaveAttribute('href', '/olimpiada/elegir');
    const official = screen.getByRole('link', { name: /^Exámenes oficiales/ });
    expect(official).toHaveAttribute('href', 'https://www.acmven.org/pruebas/');
    expect(official).toHaveAttribute('rel', 'noopener noreferrer');
    first.unmount();
    saveExam({ grade: 's1', score: 16.75, max: 75, right: 1, wrong: 1, blank: 13 }, { now: new Date(2026, 10, 3) });
    renderAt('/secundaria-page', <PathPage id="secondary" />);
    expect(screen.getByText('Último examen, 3 de noviembre: 16,75 de 75 puntos (1.er año)')).toBeInTheDocument();
  });
});
