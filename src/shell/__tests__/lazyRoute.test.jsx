import { Suspense } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { LanguageProvider } from '../../i18n';
import { captureError } from '../../utils/errorReporting';
import lazyRoute from '../lazyRoute';

vi.mock('../../utils/errorReporting', () => ({ captureError: vi.fn() }));

it('lets the visitor recover from an unavailable route module', async () => {
  const failure = new TypeError('Failed to fetch dynamically imported module');
  const Practice = lazyRoute(() => Promise.reject(failure), 'practice');
  render(
    <LanguageProvider initial="es">
      <MemoryRouter initialEntries={['/repaso']}>
        <Routes>
          <Route index element={<p>Inicio</p>} />
          <Route path="repaso" element={<Suspense fallback={null}><Practice /></Suspense>} />
        </Routes>
      </MemoryRouter>
    </LanguageProvider>,
  );
  expect(await screen.findByRole('status')).toHaveTextContent('No se pudo cargar esta página');
  expect(screen.getByRole('button', { name: 'Recargar página' })).toBeInTheDocument();
  expect(captureError).toHaveBeenCalledExactlyOnceWith(failure, { failure: 'route-load', module: 'practice' });
  await userEvent.click(screen.getByRole('link', { name: 'Volver al inicio' }));
  expect(screen.getByText('Inicio')).toBeInTheDocument();
});
