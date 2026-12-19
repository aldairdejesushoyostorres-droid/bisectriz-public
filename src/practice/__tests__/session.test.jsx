import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { ALL_SAT_QUESTIONS } from '../../data/SATQuestions';
import { calculate, formatResult } from '../calculate';
import PracticePage from '../PracticePage';
import OptionBody from '../OptionBody';
import { answerLayout, fromSAT, isCorrect, pickSession, plainMath } from '../question';
import { loadProgress } from '../storage';

const sat = (id) => ALL_SAT_QUESTIONS.find((q) => q.id === id);

describe('question adapters', () => {
  it('reads a SAT multiple-choice question with lettered options and split explanation', () => {
    const q = fromSAT(sat('ch04-02'));
    expect(q.kind).toBe('choice');
    expect(q.options.map((o) => o.letter)).toEqual(['a', 'b', 'c', 'd']);
    expect(q.answer).toBe('d');
    expect(q.explanation).not.toMatch(/Why the other choices/);
    expect(q.others).toMatch(/^A is the speed/);
    expect(isCorrect(q, 'd')).toBe(true);
    expect(isCorrect(q, 'a')).toBe(false);
  });

  it('carries the Digital SAT skill and domain, with the book topic', () => {
    const q = fromSAT(sat('ch04-02'));
    expect(q.skill).toBe('linear-functions');
    expect(q.domain).toBe('algebra');
    expect(q.topic).toBe('Evaluating and solving');
  });

  it('grades typed SAT answers with the Digital SAT rules', () => {
    const q = fromSAT({ id: 'x', type: 'free-response', question: '?', correctAnswer: '2/3' });
    expect(isCorrect(q, '.6667')).toBe(true);
    expect(isCorrect(q, '4/6')).toBe(true);
    expect(isCorrect(q, '.67')).toBe(false);
  });

  it('every SAT multiple-choice answer maps to one of its letters', () => {
    for (const raw of ALL_SAT_QUESTIONS) {
      const q = fromSAT(raw);
      if (q.kind === 'choice') expect(q.options.map((o) => o.letter), raw.id).toContain(q.answer);
    }
  });

  it('turns short LaTeX answers into words', () => {
    expect(plainMath('$\\frac{3}{4}$')).toBe('3/4');
    expect(plainMath('\\$2,340')).toBe('$2,340');
    expect(plainMath('$12 \\text{ cm}$')).toBe('12 cm');
  });
});

describe('session choice', () => {
  const pool = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }));
  it('puts review first, then unseen, then missed, then the rest', () => {
    const answers = { b: { best: 0 }, c: { best: 1 }, d: { best: 0 } };
    const ids = pickSession(pool, { answers, dueIds: ['d'], size: 5, random: () => 0 }).map((q) => q.id);
    expect(ids[0]).toBe('d');
    expect(ids.slice(1, 3).sort()).toEqual(['a', 'e']);
    expect(ids[3]).toBe('b');
    expect(ids[4]).toBe('c');
  });
  it('never repeats and respects the size', () => {
    const ids = pickSession(pool, { dueIds: ['a', 'a', 'zz'], size: 3 }).map((q) => q.id);
    expect(new Set(ids).size).toBe(3);
  });
});

describe('calculator', () => {
  it('computes with the practice keys and hides float noise', () => {
    expect(calculate('0.1+0.2', false)).toBe('0.3');
    expect(calculate('2×(3−1)÷4', false)).toBe('1');
    expect(calculate('√(16)+2^3', false)).toBe('12');
    expect(calculate('sin(30)', false)).toBe('0.5');
    expect(calculate('3E-16', false)).toBe('3e-16');
  });
  it('refuses anything outside its grammar', () => {
    expect(calculate('alert(1)', false)).toBeNull();
    expect(calculate('2+', false)).toBeNull();
    expect(formatResult(1 / 0)).toBeNull();
  });
});

describe('practice page', () => {
  beforeEach(() => localStorage.clear());

  // Three fixed SAT questions: a multiple choice with a hint, a typed one, and one more.
  const bank = [sat('ch04-02'), sat('ch04-01'), sat('ch04-03')];
  const renderPage = () => render(
    <LanguageProvider initial="es">
      <MemoryRouter>
        <PracticePage id="sat" loadBank={() => Promise.resolve(bank)} />
      </MemoryRouter>
    </LanguageProvider>,
  );

  it('previews commas before grading a written answer and keeps its result', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider initial="es">
        <MemoryRouter>
          <PracticePage id="sat" loadBank={() => Promise.resolve([sat('ch03-06')])} />
        </MemoryRouter>
      </LanguageProvider>,
    );
    const input = await screen.findByLabelText('Tu respuesta');
    await user.type(input, '1,234');
    expect(input).toHaveAccessibleDescription(/Se leerá como 1234\./);
    await user.clear(input);
    await user.type(input, '0,5');
    expect(input).toHaveAccessibleDescription(/Se leerá como 0\.5\./);
    await user.click(screen.getByRole('button', { name: 'Comprobar' }));
    expect(screen.getByRole('status')).toHaveTextContent('Correcto.');
    expect(loadProgress('sat').answers['ch03-06'].best).toBe(1);
  });

  it('runs a session to the results and saves every answer on the device', async () => {
    const user = userEvent.setup();
    renderPage();
    for (let n = 1; n <= 3; n += 1) {
      await screen.findByLabelText(`Ejercicio ${n} de 3`);
      const typed = screen.queryByLabelText('Tu respuesta');
      if (typed) {
        await user.type(typed, '23');
      } else {
        const group = screen.getByRole('radiogroup');
        await user.click(within(group).getAllByRole('radio')[0]); // (a): wrong for both MC questions
      }
      await user.click(screen.getByRole('button', { name: 'Comprobar' }));
      expect(screen.getByRole('status')).toHaveTextContent(typed ? 'Correcto.' : 'Esta no.');
      if (!typed) expect(screen.getByText(/vuelve mañana/)).toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: n === 3 ? 'Ver resultados' : 'Siguiente ejercicio' }));
    }
    expect(screen.getByRole('img', { name: '1 de 3 correctas' })).toBeInTheDocument();

    const saved = loadProgress('sat');
    expect(saved.answers['ch04-01'].best).toBe(1);
    expect(saved.answers['ch04-02'].best).toBe(0);
    expect(saved.answers['ch04-02'].review.step).toBe(0);

    expect(screen.getByText(/También aparecerán mañana en el repaso del inicio/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Volver a intentar ahora' }));
    await screen.findByLabelText('Ejercicio 1 de 2');
  });

  it('keeps a reordered selection through a language switch and grades the displayed answer', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider initial="es">
        <MemoryRouter>
          <PracticePage id="sat" loadBank={() => Promise.resolve([sat('ch03-n01')])} />
        </MemoryRouter>
      </LanguageProvider>,
    );
    await screen.findByLabelText('Ejercicio 1 de 1');
    const options = () => within(screen.getByRole('radiogroup')).getAllByRole('radio');
    // 4(x - 3) = 2x + 10 gives x = 11, now in position D instead of A.
    expect(options()[3].closest('label')).toHaveTextContent('11');
    await user.click(options()[3]);
    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(options()[3]).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Check' }));
    expect(loadProgress('sat').answers['ch03-n01'].best).toBe(1);
  });

  it('records a hinted right answer as half credit', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider initial="es">
        <MemoryRouter>
          <PracticePage id="sat" loadBank={() => Promise.resolve([sat('ch04-02')])} />
        </MemoryRouter>
      </LanguageProvider>,
    );
    await screen.findByLabelText('Ejercicio 1 de 1');
    await user.click(screen.getByRole('button', { name: 'Pista' }));
    const hint = screen.getByRole('complementary', { name: 'Pista' });
    expect(hint.querySelector('[lang="es"]')).toHaveTextContent(/t\s*=\s*6/);
    await user.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[3]);
    await user.click(screen.getByRole('button', { name: 'Comprobar' }));
    expect(loadProgress('sat').answers['ch04-02'].best).toBe(0.5);
  });

  it('opens the calculator for the SAT and closes it with Escape', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByLabelText('Ejercicio 1 de 3');
    await user.click(screen.getByRole('button', { name: 'Calculadora' }));
    const dialog = screen.getByRole('dialog', { name: 'Calculadora' });
    await user.type(within(dialog).getByLabelText('Expresión'), '6*5+22{Enter}');
    expect(within(dialog).getByRole('status')).toHaveTextContent('= 52');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('exposes scientific operations on the bilingual keypad and reuses the last answer', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByLabelText('Ejercicio 1 de 3');
    await user.click(screen.getByRole('button', { name: 'Calculadora' }));
    const dialog = within(screen.getByRole('dialog', { name: 'Calculadora' }));
    for (const name of ['Científica', 'cos', '6', '0', ')', '=']) {
      await user.click(dialog.getByRole('button', { name, exact: true }));
    }
    expect(dialog.getByRole('status')).toHaveTextContent('= 0.5');
    for (const name of ['AC', 'Ans', '×', '4', '=']) {
      await user.click(dialog.getByRole('button', { name, exact: true }));
    }
    expect(dialog.getByRole('status')).toHaveTextContent('= 2');
  });

  it('calculates a square root from the keypad without parentheses', async () => {
    const user = userEvent.setup();
    renderPage();
    await screen.findByLabelText('Ejercicio 1 de 3');
    await user.click(screen.getByRole('button', { name: 'Calculadora' }));
    const dialog = within(screen.getByRole('dialog', { name: 'Calculadora' }));
    for (const name of ['√', '9', '=']) {
      await user.click(dialog.getByRole('button', { name, exact: true }));
    }
    expect(dialog.getByLabelText('Expresión')).toHaveValue('√9');
    expect(dialog.getByRole('status')).toHaveTextContent('= 3');
  });

  it('shows graphs as choices, with their descriptions, in a list', () => {
    const raw = { id: 'g', type: 'multiple-choice', question: 'Which graph?', options: ['Choice A', 'Choice B'], optionImages: ['/a.svg', '/b.svg'], optionAlts: ['A line.', 'A curve.'], correctAnswer: 'Choice A' };
    const q = fromSAT(raw);
    expect(q.options[1]).toMatchObject({ letter: 'b', image: '/b.svg', alt: 'A curve.' });
    expect(answerLayout(q, true, false)).toBe('list');
    render(<OptionBody option={q.options[1]} />);
    expect(screen.getByRole('img', { name: 'A curve.' })).toHaveAttribute('src', '/b.svg');
  });

  it('says so when the bank fails to load', async () => {
    render(
      <LanguageProvider initial="es">
        <MemoryRouter>
          <PracticePage id="secondary" loadBank={() => Promise.reject(new Error('offline'))} />
        </MemoryRouter>
      </LanguageProvider>,
    );
    expect(await screen.findByText('No se pudieron cargar los ejercicios')).toBeInTheDocument();
  });
});
