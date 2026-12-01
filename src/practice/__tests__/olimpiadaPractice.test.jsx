import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { OLIMPIADA_PROBLEMS } from '../../data/olimpiada';
import { examGrades, saveExam } from '../olimpiadaExam';
import { filtersQuery, hasFilters, matchProblems, readFilters, stageTopics, studyOrder } from '../olimpiadaFilters';
import OlimpiadaExamPage from '../OlimpiadaExamPage';
import OlimpiadaPickPage from '../OlimpiadaPickPage';
import PathPage from '../../shell/PathPage';
import PracticePage, { SESSION_SIZE } from '../PracticePage';
import { loadProgress } from '../storage';

const text = (s) => ({ es: s, en: `${s} (en)` });
const problem = (id, grade, topic, difficulty) => ({
  id, stage: 'secondary', grade, topic, difficulty,
  question: text(`Problema ${id}`), options: { es: ['1', '2', '3', '4', '5'], en: ['1', '2', '3', '4', '5'] },
  correctAnswer: 'A', hint: text('Pista.'), explanation: text(`Solución ${id}.`), check: 'x', source: 'original',
});
// Out of order on purpose: study mode sorts them.
const bank = [
  problem('s2-h', 2, 'numbers', 'hard'),
  problem('s1-h', 1, 'geometry', 'hard'),
  problem('s1-e', 1, 'geometry', 'easy'),
  problem('s1-m', 1, 'logic', 'medium'),
  { ...problem('p5-e', 5, 'geometry', 'easy'), stage: 'primary' },
];

const renderAt = (entry, element, path = '/olimpiada/practicar') => render(
  <LanguageProvider initial="es">
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path={path} element={element} />
        <Route path="/olimpiada/practicar" element={<PracticePage id="secondary" loadBank={() => Promise.resolve(bank)} />} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);
const page = <PracticePage id="secondary" loadBank={() => Promise.resolve(bank)} />;

describe('Olimpiada filters', () => {
  it('reads the address, ignoring what it does not know', () => {
    const filters = readFilters(new URLSearchParams('curso=s3&tema=geometry&nivel=hard&modo=estudio'));
    expect(filters).toEqual({ grade: 's3', topic: 'geometry', level: 'hard', study: true });
    expect(filtersQuery(filters)).toBe('curso=s3&tema=geometry&nivel=hard&modo=estudio');
    const junk = readFilters(new URLSearchParams('curso=s9&tema=trivia&nivel=x&modo=y'));
    expect(junk).toEqual({ grade: null, topic: null, level: null, study: false });
    expect(hasFilters(junk)).toBe(false);
    expect(filtersQuery(junk)).toBe('');
  });

  it('matches by year, topic and level, secondary only', () => {
    expect(matchProblems(bank, {}).map((p) => p.id)).toEqual(['s2-h', 's1-h', 's1-e', 's1-m']);
    expect(matchProblems(bank, { grade: 's1', topic: 'geometry' }).map((p) => p.id)).toEqual(['s1-h', 's1-e']);
    expect(matchProblems(bank, { level: 'hard', topic: 'logic' })).toEqual([]);
    expect(matchProblems(OLIMPIADA_PROBLEMS, {})).toHaveLength(300);
    expect(matchProblems(OLIMPIADA_PROBLEMS, { grade: 's4', topic: 'geometry' })).toHaveLength(18);
  });

  it('studies by year and level, with what is solved last', () => {
    const all = matchProblems(bank, {});
    expect(studyOrder(all).map((p) => p.id)).toEqual(['s1-e', 's1-m', 's1-h', 's2-h']);
    expect(studyOrder(all, { 's1-e': { best: 1 }, 's1-m': { best: 0 } }).map((p) => p.id)).toEqual(['s1-m', 's1-h', 's2-h', 's1-e']);
  });
});

describe('Olimpiada practice', () => {
  beforeEach(() => localStorage.clear());

  it('practices only what was chosen, from the original bank', async () => {
    renderAt('/olimpiada/practicar?curso=s1&tema=logic', page);
    expect(await screen.findByText('Problema s1-m')).toBeInTheDocument();
    expect(screen.getByText('Problema 1 de 1')).toBeInTheDocument();
    expect(document.title).toContain('Olimpiada secundaria: 1.er año · Lógica');
    expect(screen.queryByRole('button', { name: 'Ver la solución' })).toBeNull();
  });

  it('caps a session at 10', async () => {
    const big = Array.from({ length: 14 }, (_, i) => problem(`b${i}`, 3, 'numbers', 'easy'));
    renderAt('/olimpiada/practicar', <PracticePage id="secondary" loadBank={() => Promise.resolve(big)} />);
    expect(await screen.findByText(`Problema 1 de ${SESSION_SIZE}`)).toBeInTheDocument();
  });

  it('says so when nothing matches', async () => {
    renderAt('/olimpiada/practicar?nivel=easy&tema=logic', page);
    expect(await screen.findByText('No hay problemas con esta combinación')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cambiar la elección' })).toHaveAttribute('href', '/olimpiada/elegir');
  });

  it('studies every problem in order, and revealing a solution records nothing', async () => {
    const user = userEvent.setup();
    renderAt('/olimpiada/practicar?modo=estudio', page);
    expect(await screen.findByText('Problema s1-e')).toBeInTheDocument();
    expect(screen.getByText('Problema 1 de 4')).toBeInTheDocument();
    expect(screen.getByText('Geometría')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ver la solución' }));
    expect(screen.getByText('La respuesta es la A.')).toBeInTheDocument();
    expect(screen.getByText('Solución s1-e.')).toBeInTheDocument();
    expect(screen.queryByText(/Esta no/)).toBeNull();
    expect(screen.queryByText(/mañana/)).toBeNull();
    expect(Object.keys(loadProgress('olympiad').answers)).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: 'Siguiente problema' }));
    expect(await screen.findByText('Problema s1-m')).toBeInTheDocument();
    await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Comprobar' }));
    expect(screen.getByText('Correcto.')).toBeInTheDocument();
    expect(Object.keys(loadProgress('olympiad').answers)).toEqual(['s1-m']);
  });
});

describe('Olimpiada primaria', () => {
  beforeEach(() => localStorage.clear());
  const mine = <PracticePage id="primary" loadBank={() => Promise.resolve(bank)} />;

  it('keeps each stage to its own problems, without algebra in primary', () => {
    expect(matchProblems(bank, {}, 'primary').map((p) => p.id)).toEqual(['p5-e']);
    expect(matchProblems(OLIMPIADA_PROBLEMS, { grade: 'p5' }, 'primary').length).toBeGreaterThanOrEqual(25);
    expect(stageTopics('primary')).not.toContain('algebra');
    expect(stageTopics('secondary')).toContain('algebra');
    expect(readFilters(new URLSearchParams('curso=s3&tema=algebra'), 'primary')).toMatchObject({ grade: null, topic: null });
    expect(readFilters(new URLSearchParams('curso=p5'), 'primary').grade).toBe('p5');
  });

  it('practices primary in larger type and tiles', async () => {
    renderAt('/primaria/practicar', mine, '/primaria/practicar');
    const statement = await screen.findByText('Problema p5-e');
    expect(statement.closest('.type-statement-kids')).not.toBeNull();
    expect(document.title).toContain('Olimpiada primaria');
    expect(screen.getByRole('link', { name: 'Volver' })).toHaveAttribute('href', '/primaria');
  });

  it('chooses among the years that have problems, and links under /primaria', async () => {
    renderAt('/primaria/elegir', <OlimpiadaPickPage stage="primary" loadBank={() => Promise.resolve(bank)} />, '/primaria/elegir');
    expect(await screen.findByRole('link', { name: 'Practicar 1' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '5.º grado' })).toBeInTheDocument();
    expect(screen.queryByRole('radio', { name: '6.º grado' })).toBeNull();
    expect(screen.queryByRole('radio', { name: 'Álgebra' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Practicar 1' })).toHaveAttribute('href', '/primaria/practicar');
  });

  it('offers the whole path, and only its own last exam', () => {
    saveExam({ grade: 's1', score: 40, max: 150, right: 7, wrong: 2, blank: 21 }, { now: new Date(2026, 10, 3) });
    const first = renderAt('/primaria', <PathPage id="primary" />, '/primaria');
    expect(screen.getByRole('link', { name: 'Practicar 10' })).toHaveAttribute('href', '/primaria/practicar');
    expect(screen.getByRole('link', { name: /^Práctica por tema/ })).toHaveAttribute('href', '/primaria/elegir');
    expect(screen.getByRole('link', { name: /^Examen de Olimpiada/ })).toHaveAttribute('href', '/primaria/examen');
    expect(screen.queryByText(/Último examen/)).toBeNull();
    first.unmount();
    saveExam({ grade: 'p5', score: 50, max: 150, right: 9, wrong: 2, blank: 19 }, { now: new Date(2026, 10, 4) });
    renderAt('/primaria', <PathPage id="primary" />, '/primaria');
    expect(screen.getByText(/Último examen, 4 de noviembre: 50 de 150 puntos \(5\.º grado\)/)).toBeInTheDocument();
  });

  it('has no exam until a grade has enough problems', async () => {
    expect(examGrades(bank, 'primary')).toEqual([]);
    renderAt('/primaria/examen', <OlimpiadaExamPage stage="primary" loadBank={() => Promise.resolve(bank)} />, '/primaria/examen');
    expect(await screen.findByText('Todavía no hay problemas suficientes para un examen.')).toBeInTheDocument();
  });
});

describe('Olimpiada chooser', () => {
  it('counts as you choose and links to both ways of working', async () => {
    const user = userEvent.setup();
    renderAt('/olimpiada/elegir', <OlimpiadaPickPage loadBank={() => Promise.resolve(bank)} />, '/olimpiada/elegir');
    expect(screen.getByRole('heading', { level: 1, name: 'Elegir qué practicar' })).toBeInTheDocument();
    expect(await screen.findByText('4 problemas')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Practicar 4' })).toHaveAttribute('href', '/olimpiada/practicar');

    await user.click(screen.getByRole('radio', { name: '1.er año' }));
    await user.click(screen.getByRole('radio', { name: 'Lógica' }));
    expect(screen.getByRole('status')).toHaveTextContent('1 problema');
    expect(screen.getByRole('link', { name: 'Practicar 1' })).toHaveAttribute('href', '/olimpiada/practicar?curso=s1&tema=logic');
    expect(screen.getByRole('link', { name: 'Estudiar todos' })).toHaveAttribute('href', '/olimpiada/practicar?curso=s1&tema=logic&modo=estudio');

    await user.click(screen.getByRole('radio', { name: 'Difíciles' }));
    expect(screen.getByRole('status')).toHaveTextContent('No hay problemas con esta combinación');
    expect(screen.queryByRole('link', { name: 'Estudiar todos' })).toBeNull();
  });
});
