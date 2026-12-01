import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { OLIMPIADA_PROBLEMS } from '../../data/olimpiada';
import { fromOlimpiada } from '../question';
import { MayHelp, SessionProgress } from '../SessionMargin';

const wrap = (ui) => render(<LanguageProvider initial="es"><MemoryRouter>{ui}</MemoryRouter></LanguageProvider>);

describe('practice margin', () => {
  it('shows the session: right, wrong, current and still to come', () => {
    const questions = OLIMPIADA_PROBLEMS.slice(0, 5).map((p) => fromOlimpiada(p, 'es'));
    const results = { [questions[0].id]: true, [questions[1].id]: false };
    wrap(<SessionProgress session={{ questions, results, index: 2 }} />);
    expect(screen.getByText('1 de 2 bien')).toBeInTheDocument();
    expect(screen.getByLabelText('Número 2: mal')).toBeInTheDocument();
    expect(screen.getByLabelText('Número 3: el actual')).toHaveAttribute('aria-current', 'step');
    expect(screen.getByLabelText('Número 5: por resolver')).toBeInTheDocument();
  });

  it('suggests the strategy of the topic, in the student\'s own path', () => {
    const problem = OLIMPIADA_PROBLEMS.find((p) => p.stage === 'primary' && p.topic === 'geometry');
    wrap(<MayHelp question={fromOlimpiada(problem, 'es')} />);
    expect(screen.getByRole('link', { name: /Hacer un dibujo/ })).toHaveAttribute('href', '/primaria/estrategias/dibujar');
  });
});
