import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { useAccount } from '../account/accountContext';
import { BRAND_NAME, LanguageSwitch, Logo, ThemeSwitch } from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { PATHS } from '../content/catalog';
import LinkPrompt from '../account/LinkPrompt';
import { GUTTER } from './layout';

// The frame of every page: skip link, a ruled header (logo, the three paths,
// language and theme), the page, and a quiet footer. On phones the paths drop to
// a second row instead of hiding behind a menu: three short words always fit.
export { GUTTER };

export default function AppShell() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const { signedIn, sync } = useAccount();
  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink">
      <a
        href="#main"
        className={cx('sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-10 focus:rounded-control focus:bg-paper focus:px-3 focus:py-2 font-ui text-sm text-ink', FOCUS)}
      >
        {t('shell.skip')}
      </a>

      <header className="border-b border-line">
        <div className={cx(GUTTER, 'flex flex-wrap items-center gap-x-10 py-2 sm:py-3')}>
          <Link to="/" aria-label={t('shell.home', { brand: BRAND_NAME })} className={cx('rounded-control no-underline', FOCUS)}>
            <Logo />
          </Link>
          <nav aria-label={t('shell.nav')} className="order-last w-full sm:order-none sm:w-auto">
            <ul className="m-0 flex list-none gap-6 p-0">
              {PATHS.map((p) => (
                <li key={p.id}>
                  <NavLink
                    to={p.to}
                    className={({ isActive }) => cx(
                      'inline-flex h-11 items-center rounded-control font-ui text-[15px] no-underline transition-colors duration-150 ease-cuaderno',
                      isActive ? 'font-semibold text-ink underline decoration-accent decoration-2 underline-offset-8' : 'text-muted hover:text-ink',
                      FOCUS,
                    )}
                  >
                    {t(`paths.${p.id}.short`)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center">
            <Link
              to="/cuenta"
              className={cx('mr-2 inline-flex h-11 items-center whitespace-nowrap rounded-control font-ui text-[15px] text-muted no-underline transition-colors duration-150 ease-cuaderno hover:text-ink', FOCUS)}
            >
              {t(signedIn ? 'account.nav' : 'account.signIn')}
            </Link>
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
        </div>
      </header>

      <LinkPrompt />
      {signedIn && pathname !== '/cuenta' && sync?.status === 'updateRequired' ? (
        <p role="alert" className={cx(GUTTER, 'font-ui text-sm font-medium text-ink')}>
          {t('account.sync.updateRequired')}
        </p>
      ) : null}

      <main id="main" tabIndex={-1} className="min-h-dvh flex-1 outline-none">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className={cx(GUTTER, 'flex flex-wrap items-baseline gap-x-3 py-6')}>
          <span className="font-serif italic text-ink">{BRAND_NAME}</span>
          <span className="type-small text-muted">{t('shell.footer')}</span>
          <nav aria-label={t('shell.legal')} className="flex gap-4 sm:ml-auto">
            <Link to="/acerca" className={cx('type-small rounded-control text-muted underline-offset-4 hover:text-ink hover:underline', FOCUS)}>{t('shell.about')}</Link>
            <Link to="/privacidad" className={cx('type-small rounded-control text-muted underline-offset-4 hover:text-ink hover:underline', FOCUS)}>{t('shell.privacy')}</Link>
            <Link to="/terminos" className={cx('type-small rounded-control text-muted underline-offset-4 hover:text-ink hover:underline', FOCUS)}>{t('shell.terms')}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
