import { clearExamDrafts, retainDraftOwner } from '../practice/examDraft';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { setUser as setErrorUser } from '../utils/errorReporting';
import { ANONYMOUS, AccountContext } from './accountContext';
import {
  authLinkError, claimDevice, clearLocalProgress, hasStoredSession, isAuthCallback, linkTokens,
} from './device';
import { createSync } from './sync';

// Who is signed in, for the whole app. Accounts are optional, so this stays light:
// the Supabase client loads only when there is a session on the device, on the way
// back from signing in, or when someone starts to sign in.

const SIGNED_IN = new Set(['needsAge', 'ready', 'unavailable']);

const loadAuth = () => import('../utils/auth');
const returnUrl = () => `${window.location.origin}/cuenta`;

export function AccountProvider({ children, loadClient = loadAuth }) {
  const [state, setState] = useState(() => ({
    ...ANONYMOUS,
    status: hasStoredSession() || isAuthCallback() ? 'loading' : 'anonymous',
    linkError: authLinkError(),
  }));
  const client = useRef(null);
  const starting = useRef(null);
  const userId = useRef(null);
  const sync = useRef(null);
  const enterRef = useRef(null);
  const link = useRef(null);
  const arriving = useRef(false);

  const stopSync = useCallback(() => {
    sync.current?.stop();
    sync.current = null;
  }, []);

  const beginSync = useCallback((auth, id) => {
    stopSync();
    claimDevice(id);
    sync.current = createSync({
      api: { pull: auth.pullProgress, push: auth.pushProgress },
      userId: id,
      onState: (next) => setState((s) => ({ ...s, sync: next })),
    });
    sync.current.start();
  }, [stopSync]);

  const enter = useCallback(async (auth, user) => {
    if (userId.current !== user.id) stopSync();
    retainDraftOwner(user.id);
    userId.current = user.id;
    setErrorUser({ id: user.id });
    setState((s) => ({ ...s, status: 'loading', user, profile: null, linkError: null }));
    try {
      const profile = await auth.getProfile(user.id);
      if (userId.current !== user.id) return;
      const confirmed = Boolean(profile.age_confirmed_at);
      setState((s) => ({ ...s, profile, status: confirmed ? 'ready' : 'needsAge' }));
      if (confirmed) beginSync(auth, user.id);
    } catch {
      if (userId.current !== user.id) return;
      setState((s) => ({ ...s, status: 'unavailable' }));
      // Practice goes on, on the device; the account comes back with the connection.
      window.addEventListener('online', () => {
        if (userId.current === user.id) enterRef.current(auth, user);
      }, { once: true });
    }
  }, [beginSync, stopSync]);

  useEffect(() => {
    enterRef.current = enter;
  }, [enter]);

  const leave = useCallback(() => {
    if (userId.current) clearExamDrafts();
    stopSync();
    userId.current = null;
    setErrorUser(null);
    setState((s) => ({ ...ANONYMOUS, linkError: s.linkError, pendingLink: s.pendingLink }));
  }, [stopSync]);

  const linkFailed = useCallback(() => {
    link.current = null;
    setState((s) => ({
      ...s,
      linkError: 'failed',
      pendingLink: null,
      status: s.status === 'loading' && !hasStoredSession() ? 'anonymous' : s.status,
    }));
  }, []);

  // Every return needs a decision about the verified account, including same-browser returns.
  const arrive = useCallback(async (auth, tokens) => {
    const user = await auth.peekUser(tokens.accessToken);
    if (!user?.id || !user.email) throw new Error('Missing account identity');
    link.current = { refreshToken: tokens.refreshToken, user };
    setState((s) => ({
      ...s,
      pendingLink: { email: user.email ?? '' },
      status: s.status === 'loading' && !hasStoredSession() ? 'anonymous' : s.status,
    }));
  }, []);

  const start = useCallback(() => {
    if (!starting.current) {
      starting.current = loadClient().then((auth) => {
        client.current = auth;
        auth.onAuthChange((_event, session) => {
          // Supabase holds a lock during this callback: calling it from inside would hang.
          setTimeout(() => {
            const user = session?.user;
            if (!user) {
              if (!arriving.current) leave();
            } else if (user.id !== userId.current) enter(auth, user);
          }, 0);
        });
        return auth;
      }).catch((error) => {
        starting.current = null;
        setState((s) => (s.status === 'loading' ? { ...s, status: 'anonymous' } : s));
        throw error;
      });
    }
    return starting.current;
  }, [enter, leave, loadClient]);

  useEffect(() => {
    const tokens = linkTokens();
    if (tokens) arriving.current = true;
    if (hasStoredSession() || isAuthCallback()) {
      start()
        .then((auth) => (tokens ? arrive(auth, tokens) : undefined))
        .catch(() => { if (tokens) linkFailed(); })
        .finally(() => { if (tokens) arriving.current = false; });
    }
    // The way back has been read: tokens leave the address bar, and a reload does not
    // repeat a failed link's message.
    if (tokens || authLinkError()) window.history.replaceState(null, '', window.location.pathname);
    return stopSync;
  }, [arrive, linkFailed, start, stopSync]);

  const acceptLink = useCallback(async () => {
    const pending = link.current;
    if (!pending) return;
    link.current = null;
    setState((s) => ({ ...s, pendingLink: null }));
    try {
      if (sync.current && !await sync.current.flush()) throw new Error('Unsaved progress');
      await client.current.acceptSession(pending);
    } catch {
      linkFailed();
    }
  }, [linkFailed]);

  const declineLink = useCallback(() => {
    link.current = null;
    setState((s) => ({ ...s, pendingLink: null }));
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const auth = await start();
    await auth.signInWithGoogle(returnUrl());
  }, [start]);

  const sendMagicLink = useCallback(async (email) => {
    const auth = await start();
    await auth.sendMagicLink(email, returnUrl());
  }, [start]);

  const confirmAge = useCallback(async () => {
    const auth = client.current;
    const id = userId.current;
    await auth.confirmAge();
    if (userId.current !== id) return;
    const profile = await auth.getProfile(id);
    if (userId.current !== id || !profile.age_confirmed_at) return;
    setState((s) => ({ ...s, profile, status: 'ready' }));
    beginSync(auth, id);
  }, [beginSync]);

  // Under 13: the account goes, and the practice on this device stays.
  const declineAge = useCallback(async () => {
    await client.current.deleteMyAccount();
    leave();
  }, [leave]);

  /** Returns { unsaved: true } when the cloud could not be reached and `force` is off. */
  const signOut = useCallback(async ({ force = false } = {}) => {
    const saved = sync.current ? await sync.current.flush() : true;
    if (!saved && !force) return { unsaved: true };
    stopSync();
    try {
      await client.current.signOut();
    } catch (error) {
      // Offline the session is already gone and the error only says the server did not
      // hear about it: the promise to the next person at this computer still holds.
      if (hasStoredSession()) {
        beginSync(client.current, userId.current);
        throw error;
      }
    }
    clearLocalProgress();
    leave();
    return {};
  }, [beginSync, leave, stopSync]);

  const deleteAccount = useCallback(async () => {
    await client.current.deleteMyAccount();
    stopSync();
    clearLocalProgress();
    leave();
  }, [leave, stopSync]);

  const rename = useCallback(async (name) => {
    const profile = await client.current.renameProfile(userId.current, name || null);
    setState((s) => ({ ...s, profile }));
  }, []);

  const value = useMemo(() => ({
    ...state,
    signedIn: SIGNED_IN.has(state.status),
    signInWithGoogle,
    sendMagicLink,
    confirmAge,
    declineAge,
    acceptLink,
    declineLink,
    signOut,
    deleteAccount,
    rename,
  }), [state, signInWithGoogle, sendMagicLink, confirmAge, declineAge, acceptLink, declineLink, signOut, deleteAccount, rename]);

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}
