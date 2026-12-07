import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../../app/theme';
import { LanguageProvider } from '../../i18n';
import { emptyProgress, recordAttempt } from '../../practice/progress';
import { loadProgress, saveProgress } from '../../practice/storage';
import AppRoutes from '../AppRoutes';
import { AccountProvider } from '../../account/AccountProvider';

const setBrowserLanguages = (languages) => {
  Object.defineProperty(window.navigator, 'languages', { value: languages, configurable: true });
};

function renderApp(path = '/') {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </LanguageProvider>
    </ThemeProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  setBrowserLanguages(['es-VE', 'es']);
});

afterEach(() => setBrowserLanguages(['en-US']));

describe('app shell', () => {
  it.each([
    ['/', /estudiamos/i],
    ['/repaso', /Repasa tus errores/],
    ['/olimpiada/elegir', /Elegir/],
  ])('renders %s when the browser denies the storage getter', async (path, heading) => {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('Storage unavailable', 'SecurityError'); },
    });
    try {
      render(
        <ThemeProvider><LanguageProvider><AccountProvider>
          <MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>
        </AccountProvider></LanguageProvider></ThemeProvider>,
      );
      expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument();
      expect(saveProgress('sat', emptyProgress())).toBe(false);
    } finally {
      Object.defineProperty(globalThis, 'localStorage', descriptor);
    }
  });

  it('offers signing in from every page, without asking for it', () => {
    renderApp();
    expect(screen.getByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/cuenta');
  });

  it('opens in the browser language with the three paths in the index', () => {
    renderApp();
    expect(document.documentElement.lang).toBe('es');
    const index = screen.getByRole('region', { name: 'Índice' });
    const entries = within(index).getAllByRole('link');
    expect(entries.map((a) => a.getAttribute('href'))).toEqual(['/sat', '/primaria', '/olimpiada']);
    const nav = screen.getByRole('navigation', { name: 'Caminos' });
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual(['SAT', 'Primaria', 'Secundaria']);
    expect(within(index).getByText('1020 ejercicios')).toBeInTheDocument();
    expect(within(index).getByText('300 problemas')).toBeInTheDocument();
    expect(within(index).getByText('100 problemas')).toBeInTheDocument();
    expect(document.title).toBe('Bisectriz: práctica de matemática');
  });

  it('opens in English for an English browser', () => {
    setBrowserLanguages(['en-GB']);
    renderApp();
    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('region', { name: 'Index' })).toBeInTheDocument();
  });

  it('opens only the exercises due for review and saves them to the corresponding path', async () => {
    const past = new Date(2025, 0, 1);
    const sat = recordAttempt(emptyProgress(), { questionId: 'ch04-02', correct: false, now: past });
    saveProgress('sat', recordAttempt(sat, { questionId: 'ch04-01', correct: false }));
    saveProgress('olympiad', recordAttempt(emptyProgress(), { questionId: 'ol-s4-053', correct: false, now: past }));
    renderApp();
    await userEvent.click(screen.getByRole('link', { name: 'Repasar 2 ejercicios' }));
    await screen.findByLabelText('Ejercicio 1 de 2');
    await userEvent.click(screen.getByRole('button', { name: 'Calculadora' }));
    await userEvent.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[3]);
    await userEvent.click(screen.getByRole('button', { name: 'Comprobar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente ejercicio' }));
    await screen.findByText('Ejercicio 2 de 2');
    expect(screen.queryByRole('dialog', { name: 'Calculadora' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Calculadora' })).not.toBeInTheDocument();
    await userEvent.click(within(screen.getByRole('radiogroup')).getAllByRole('radio')[0]);
    await userEvent.click(screen.getByRole('button', { name: 'Comprobar' }));
    expect(loadProgress('olympiad').answers['ol-s4-053'].tries).toBe(2);
    expect(loadProgress('sat').answers['ch04-02'].tries).toBe(2);
    expect(loadProgress('sat').answers['ch04-01'].tries).toBe(1);
  });

  it('switches the language and remembers it', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByText('1020 exercises')).toBeInTheDocument();
    expect(document.title).toBe('Bisectriz: math practice');
    expect(localStorage.getItem('bisectriz-lang')).toBe('en');
  });

  it('cycles the theme: automatic, light, dark', async () => {
    renderApp();
    const button = () => screen.getByRole('button', { name: /^Tema / });
    expect(button()).toHaveAccessibleName('Tema automático. Cambiar a claro');
    await userEvent.click(button());
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    await userEvent.click(button());
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(button()).toHaveAccessibleName('Tema oscuro. Cambiar a automático');
    await userEvent.click(button());
    expect(document.documentElement).not.toHaveAttribute('data-theme');
  });

  it('navigates to a path and marks it as current', async () => {
    renderApp();
    const nav = screen.getByRole('navigation', { name: 'Caminos' });
    await userEvent.click(within(nav).getByRole('link', { name: 'Secundaria' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Olimpiada secundaria' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Secundaria' })).toHaveAttribute('aria-current', 'page');
    expect(document.title).toBe('Olimpiada secundaria | Bisectriz');
    expect(screen.getByRole('link', { name: 'Practicar 10' })).toHaveAttribute('href', '/olimpiada/practicar');
  });

  it('opens primaria with its practice', () => {
    renderApp('/primaria');
    expect(screen.getByRole('heading', { level: 1, name: 'Olimpiada primaria' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Practicar 10' })).toHaveAttribute('href', '/primaria/practicar');
  });

  it('has a skip link to the main content and a home link', () => {
    renderApp('/sat');
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
    expect(screen.getByRole('link', { name: 'Bisectriz, inicio' })).toHaveAttribute('href', '/');
  });

  it('shows a way back for unknown addresses', () => {
    renderApp('/no-existe');
    expect(screen.getByRole('heading', { level: 1, name: 'Esta página no existe' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al índice' })).toBeInTheDocument();
  });
});

describe('legal pages', () => {
  it('links privacy and terms from the footer, in the interface language', async () => {
    renderApp();
    const legal = screen.getByRole('navigation', { name: 'Legal' });
    await userEvent.click(within(legal).getByRole('link', { name: 'Privacidad' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Privacidad' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Sin cuenta' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /a partir de los 13 años/ })).toBeInTheDocument();
    expect(screen.getByText(/Si han pasado 30 días desde que creaste tu cuenta/)).toBeInTheDocument();
    expect(screen.getByText(/puede guardar un enlace a tu foto de perfil/)).toBeInTheDocument();
    expect(screen.getByText(/Última actualización: 6 de diciembre de 2026/)).toBeInTheDocument();
    expect(document.title).toBe('Privacidad | Bisectriz');
  });

  it('names the trademarks it does not own in the terms', () => {
    renderApp('/terminos');
    expect(screen.getByText(/SAT es una marca registrada de College Board/)).toBeInTheDocument();
    expect(screen.getByText(/están disponibles a partir de los 13 años/)).toBeInTheDocument();
    expect(screen.getByText(/Última actualización: 27 de noviembre de 2026/)).toBeInTheDocument();
  });

  it('shows the owner on the About page, linked from the footer', () => {
    renderApp('/acerca');
    expect(screen.getByRole('heading', { level: 1, name: 'Acerca de' })).toBeInTheDocument();
    expect(screen.getByText(/Soy Aldair Hoyos Torres/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Acerca de' })).toHaveAttribute('href', '/acerca');
    expect(screen.getByRole('link', { name: 'Apoyar Bisectriz' })).toHaveAttribute('href', 'https://ko-fi.com/bisectriz');
  });

  it('publishes the contact email on the privacy page', () => {
    renderApp('/privacidad');
    expect(screen.getByText(/escribe a aldairdejesushoyostorres@gmail.com/)).toBeInTheDocument();
  });
});
