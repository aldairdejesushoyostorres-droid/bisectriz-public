import { expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageProvider } from '../../i18n';
import { CONTACT_EMAIL } from '../../legal/content';
import ReportProblem from '../ReportProblem';

it.each([
  ['es', 'Reportar un problema', 'Abrir borrador de correo', '¿Qué habría que revisar en este ejercicio?'],
  ['en', 'Report a problem', 'Open email draft', 'What should we check in this exercise?'],
])('only includes the exercise reference and a prompt in the %s draft', async (lang, title, action, prompt) => {
  const user = userEvent.setup();
  render(<LanguageProvider initial={lang}><ReportProblem id="ch19-02" lang={lang} /></LanguageProvider>);
  await user.click(screen.getByText(title));
  const url = new URL(screen.getByRole('link', { name: action }).href);
  expect(url.protocol).toBe('mailto:');
  expect(url.pathname).toBe(CONTACT_EMAIL);
  expect([...url.searchParams]).toEqual([
    ['subject', 'Bisectriz · ch19-02 · ' + lang.toUpperCase()],
    ['body', prompt + '\r\n'],
  ]);
  expect(screen.getByText(new RegExp(CONTACT_EMAIL))).toBeVisible();
});
