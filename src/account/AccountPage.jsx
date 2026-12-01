import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { GUTTER } from '../shell/AppShell';
import usePageTitle from '../shell/usePageTitle';
import { Button, Notice } from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { createRateLimiter } from '../utils/rateLimiter';
import { useAccount } from './accountContext';

// /cuenta: optional accounts, set like a short chapter. Signed out: the 13+ box, then
// Google or a link by email. Signed in: where the progress stands, an optional name,
// signing out and deleting the account.
const FIELD = cx('h-13 w-full rounded-control border border-control bg-surface px-4 font-ui text-base text-ink', FOCUS);
const LINK = cx('rounded-control text-ink underline underline-offset-4', FOCUS);

function Header({ title, lead }) {
  return (
    <header className="flex flex-col gap-4">
      <h1 className="type-display m-0">{title}</h1>
      {lead ? <p className="type-body m-0 max-w-[48ch] text-muted">{lead}</p> : null}
    </header>
  );
}

function SignIn() {
  const { t } = useLanguage();
  const { signInWithGoogle, sendMagicLink, linkError } = useAccount();
  const [adult, setAdult] = useState(false);
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const ageBox = useRef(null);
  const limiter = useMemo(() => createRateLimiter({ maxAttempts: 3, windowMs: 60_000, cooldownMs: 60_000 }), []);

  const ready = () => {
    if (adult) return true;
    setError('account.ageRequired');
    ageBox.current?.focus();
    return false;
  };

  const google = async () => {
    if (!ready()) return;
    setError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch {
      setError('account.failed');
      setBusy(false);
    }
  };

  const sendLink = async (event) => {
    event.preventDefault();
    if (!ready()) return;
    if (!limiter.allow()) {
      setError('account.tooMany');
      return;
    }
    const address = email.trim();
    setError(null);
    setBusy(true);
    try {
      await sendMagicLink(address);
      setSentTo(address);
    } catch (failure) {
      setError(failure?.status === 429 ? 'account.tooMany' : 'account.failed');
    } finally {
      setBusy(false);
    }
  };

  if (sentTo) {
    return (
      <>
        <Header title={t('account.sentTitle')} lead={t('account.sentBody', { email: sentTo })} />
        <div><Button variant="quiet" onClick={() => setSentTo(null)}>{t('account.useOther')}</Button></div>
      </>
    );
  }

  return (
    <>
      <Header title={t('account.title')} lead={t('account.lead')} />
      {linkError ? <Notice tone="error" title={t(`account.link.${linkError}`)}>{t('account.linkBody')}</Notice> : null}
      <section className="flex flex-col gap-6 border-t border-ink pt-6">
        <div className="flex flex-col gap-2">
          <label className="type-ui flex min-h-11 cursor-pointer items-center gap-3 text-ink">
            <input
              ref={ageBox}
              type="checkbox"
              className={cx('size-5 shrink-0 accent-accent', FOCUS)}
              checked={adult}
              onChange={(e) => {
                setAdult(e.target.checked);
                setError(null);
              }}
            />
            {t('account.age')}
          </label>
          <p className="type-small m-0 text-muted">{t('account.ageHelp')}</p>
        </div>
        <div><Button variant="secondary" onClick={google} disabled={busy}>{t('account.google')}</Button></div>
        <form onSubmit={sendLink} className="flex max-w-sm flex-col gap-3 border-t border-line pt-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="account-email" className="type-ui font-medium text-ink">{t('account.email')}</label>
            <input
              id="account-email"
              type="email"
              required
              autoComplete="email"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby="account-email-help"
              className={FIELD}
            />
            <p id="account-email-help" className="type-small m-0 text-muted">{t('account.emailHelp')}</p>
          </div>
          <div><Button type="submit" disabled={busy}>{t('account.send')}</Button></div>
        </form>
        <p role="alert" className="type-ui m-0 min-h-6 text-wrong">{error ? t(error) : null}</p>
        <p className="type-small m-0 text-muted">
          {t('account.terms')} <Link to="/privacidad" className={LINK}>{t('shell.privacy')}</Link>
        </p>
      </section>
    </>
  );
}

function AgeGate() {
  const { t } = useLanguage();
  const { confirmAge, declineAge } = useAccount();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const act = async (action) => {
    setBusy(true);
    setFailed(false);
    try {
      await action();
    } catch {
      setFailed(true);
      setBusy(false);
    }
  };
  return (
    <>
      <Header title={t('account.gateTitle')} lead={t('account.gateBody')} />
      <div className="flex flex-wrap gap-3 border-t border-ink pt-6">
        <Button disabled={busy} onClick={() => act(confirmAge)}>{t('account.gateYes')}</Button>
        <Button variant="quiet" disabled={busy} onClick={() => act(declineAge)}>{t('account.gateNo')}</Button>
      </div>
      <p role="alert" className="type-ui m-0 min-h-6 text-wrong">{failed ? t('account.failed') : null}</p>
    </>
  );
}

function NameField() {
  const { t } = useLanguage();
  const { profile, rename } = useAccount();
  const [name, setName] = useState(profile?.display_name ?? '');
  const [note, setNote] = useState(null);
  const save = async (event) => {
    event.preventDefault();
    try {
      await rename(name.trim());
      setNote('account.nameSaved');
    } catch {
      setNote('account.failed');
    }
  };
  return (
    <form onSubmit={save} className="flex max-w-sm flex-col gap-3">
      <div className="flex flex-col gap-2">
        <label htmlFor="account-name" className="type-ui font-medium text-ink">{t('account.name')}</label>
        <input
          id="account-name"
          value={name}
          maxLength={60}
          autoComplete="off"
          onChange={(e) => {
            setName(e.target.value);
            setNote(null);
          }}
          className={FIELD}
        />
      </div>
      <div className="flex min-h-11 items-center gap-4">
        <Button type="submit" variant="quiet">{t('account.saveName')}</Button>
        <p role="status" className="type-small m-0 text-muted">{note ? t(note) : null}</p>
      </div>
    </form>
  );
}

function Signed() {
  const { t } = useLanguage();
  const { user, sync, signOut, deleteAccount } = useAccount();
  const [unsaved, setUnsaved] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const act = async (action) => {
    setBusy(true);
    setFailed(false);
    try {
      await action();
    } catch {
      setFailed(true);
    }
    setBusy(false);
  };
  const leave = (force) => act(async () => {
    const result = await signOut({ force });
    setUnsaved(Boolean(result.unsaved));
  });
  return (
    <>
      <Header title={t('account.signedTitle')} lead={user.email} />
      <section className="flex flex-col gap-3 border-t border-ink pt-6">
        <h2 className="type-heading m-0">{t('account.progress')}</h2>
        <p role="status" className="type-body m-0 max-w-[48ch] text-muted">{t(`account.sync.${sync.status}`)}</p>
      </section>
      <section className="flex flex-col gap-3 border-t border-line pt-6">
        <NameField />
      </section>
      <section className="flex flex-col gap-3 border-t border-line pt-6">
        <h2 className="type-heading m-0">{t('account.signOut')}</h2>
        <p className="type-body m-0 max-w-[48ch] text-muted">{t('account.signOutBody')}</p>
        {unsaved ? (
          <Notice
            tone="error"
            title={t('account.unsavedTitle')}
            action={<Button variant="quiet" disabled={busy} onClick={() => leave(true)}>{t('account.signOutAnyway')}</Button>}
          >
            {t('account.unsavedBody')}
          </Notice>
        ) : <div><Button variant="quiet" disabled={busy} onClick={() => leave(false)}>{t('account.signOut')}</Button></div>}
      </section>
      <section className="flex flex-col gap-3 border-t border-line pt-6">
        <h2 className="type-heading m-0">{t('account.delete')}</h2>
        <p className="type-body m-0 max-w-[48ch] text-muted">{t('account.deleteBody')}</p>
        {confirming ? (
          <div className="flex flex-wrap gap-3">
            <Button variant="ink" disabled={busy} onClick={() => act(deleteAccount)}>{t('account.deleteConfirm')}</Button>
            <Button variant="quiet" disabled={busy} onClick={() => setConfirming(false)}>{t('account.keep')}</Button>
          </div>
        ) : <div><Button variant="quiet" onClick={() => setConfirming(true)}>{t('account.delete')}</Button></div>}
      </section>
      <p role="alert" className="type-ui m-0 min-h-6 text-wrong">{failed ? t('account.failed') : null}</p>
    </>
  );
}

function Unavailable() {
  const { t } = useLanguage();
  return (
    <>
      <Header title={t('account.signedTitle')} />
      <Notice
        tone="error"
        title={t('account.offlineTitle')}
        action={<Button variant="quiet" onClick={() => window.location.reload()}>{t('common.tryAgainNow')}</Button>}
      >
        {t('account.offlineBody')}
      </Notice>
    </>
  );
}

export default function AccountPage() {
  const { t } = useLanguage();
  const { status } = useAccount();
  usePageTitle(t('account.nav'));
  const view = {
    anonymous: <SignIn />,
    needsAge: <AgeGate />,
    ready: <Signed />,
    unavailable: <Unavailable />,
  }[status];
  return (
    <div className={GUTTER}>
      <div className="flex max-w-3xl flex-col gap-8 py-12 sm:py-20">
        {view ?? <p role="status" className="type-body m-0 text-muted">{t('account.loading')}</p>}
      </div>
    </div>
  );
}
