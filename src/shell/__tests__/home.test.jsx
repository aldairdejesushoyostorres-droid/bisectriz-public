import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageProvider } from '../../i18n';
import { emptyProgress, recordAttempt } from '../../practice/progress';
import { saveProgress } from '../../practice/storage';
import Home from '../Home';

const renderHome = (now, lang = 'es') => render(<MemoryRouter><LanguageProvider initial={lang}><Home now={now} /></LanguageProvider></MemoryRouter>);

describe('weekly challenges on the home page', () => {
  it('announces the next local Monday in English', () => {
    renderHome(new Date(2027, 0, 24, 23, 59), 'en');
    expect(screen.getByText(/January 25, 2027/)).toBeInTheDocument();
  });

  it('links to the archive after the last week', () => {
    renderHome(new Date(2027, 2, 29));
    expect(screen.getByRole('link', { name: /Archivo de retos semanales/ })).toHaveAttribute('href', '/semana');
    expect(screen.queryByText(/próximo reto/)).toBeNull();
  });
});

describe('home button', () => {
  beforeEach(() => localStorage.clear());

  it('starts a new student on the SAT', () => {
    renderHome();
    expect(screen.getByRole('link', { name: 'Empezar a practicar' })).toHaveAttribute('href', '/sat/practicar');
  });

  it('sends a returning student back to their last path', () => {
    saveProgress('olympiad', { ...emptyProgress(), answers: { 'ol-p5-001': { best: 1, tries: 1, last: '2026-11-06' } } });
    renderHome();
    expect(screen.getByRole('link', { name: 'Seguir practicando' })).toHaveAttribute('href', '/primaria/practicar');
  });
});

describe('review on the home page', () => {
  beforeEach(() => localStorage.clear());

  it('explains the purpose and lets a new student open the schedule details', async () => {
    renderHome(new Date(2026, 10, 22, 12), 'en');
    expect(screen.getByRole('heading', { name: 'Review your mistakes' })).toBeInTheDocument();
    expect(screen.getByText(/When you miss a practice exercise/)).toBeInTheDocument();
    const help = screen.getByText('How review works');
    const details = help.closest('details');
    expect(details.open).toBe(false);
    await userEvent.click(help);
    expect(details.open).toBe(true);
    expect(details).toHaveTextContent('3, 7, and 14 days');
  });

  it('separates attempts, unassisted answers and scheduled reviews across paths', () => {
    const now = new Date(2026, 10, 22, 12);
    const earlier = new Date(2026, 10, 22, 10);
    const yesterday = new Date(2026, 10, 21, 12);
    const first = recordAttempt(emptyProgress(), { questionId: 'ol-s1-001', correct: false, now: yesterday });
    saveProgress('olympiad', recordAttempt(first, { questionId: 'ol-p5-002', correct: false, now: earlier }));
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q3', correct: true, now }));
    renderHome(now);
    expect(screen.getByText('ejercicios intentados').parentElement).toHaveTextContent('3');
    expect(screen.getByText('acierto sin pista').parentElement).toHaveTextContent('1');
    expect(screen.getByRole('link', { name: 'Repasar 1 ejercicio' })).toBeInTheDocument();
    expect(screen.getByText('El 23 de noviembre tendrás otro repaso programado.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Seguir practicando' })).toHaveAttribute('href', '/sat/practicar');
  });

  it('shows the number of exercises scheduled for tomorrow and offers to review them when due', () => {
    const now = new Date(2026, 10, 22, 12);
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: false, now }));
    saveProgress('olympiad', recordAttempt(emptyProgress(), { questionId: 'q2', correct: false, now }));
    const { unmount } = renderHome(now);
    expect(screen.getByText('Hoy estás al día. Mañana tendrás 2 ejercicios para repasar.')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Repasar 2 ejercicios' })).not.toBeInTheDocument();
    unmount();
    renderHome(new Date(2026, 10, 23, 12));
    expect(screen.getByRole('link', { name: 'Repasar 2 ejercicios' })).toHaveAttribute('href', '/repaso');
  });
});
