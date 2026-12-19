import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import SearchHead from './SearchHead';
// Self-hosted fonts (no request to Google): Newsreader for headings, statements and
// numerals; Instrument Sans for the interface. The Latin subset covers ES and EN.
import '@fontsource/newsreader/latin-400.css';
import '@fontsource/newsreader/latin-500.css';
import '@fontsource/newsreader/latin-400-italic.css';
import '@fontsource/newsreader/latin-500-italic.css';
import '@fontsource/instrument-sans/latin-400.css';
import '@fontsource/instrument-sans/latin-500.css';
import '@fontsource/instrument-sans/latin-600.css';
import './shell.css';
import ErrorBoundary from '../ErrorBoundary';
import { ThemeProvider } from '../app/theme';
import { LanguageProvider } from '../i18n';
import { AccountProvider } from '../account/AccountProvider';
import { initAnalytics } from '../app/analytics';
import { initErrorReporting } from '../utils/errorReporting';
import AppRoutes from './AppRoutes';

// The new app (PLAN F2-3 on): `npm run dev` and preview builds (VITE_FULL_APP=true).
// Production still shows the closed notice until launch (see vite.config.js).
initErrorReporting();
initAnalytics();

export function mount(root) {
  root.render(
    <StrictMode>
      <ErrorBoundary>
        <ThemeProvider>
          <LanguageProvider>
            <AccountProvider>
              <BrowserRouter>
                <SearchHead />
                <AppRoutes />
              </BrowserRouter>
            </AccountProvider>
          </LanguageProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </StrictMode>
  );
}
