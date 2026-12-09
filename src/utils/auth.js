// Accounts against Supabase: Google or a magic link, no passwords. Everything here
// loads on demand (src/account/AccountContext.jsx): a visitor without an account
// never downloads the client. The app never stores a role or copies data from Google.
import { AuthClient } from '@supabase/supabase-js';
import { env } from './env';
import { supabase } from './supabase';

const check = ({ data, error }) => {
  if (error) throw error;
  return data;
};

export const signInWithGoogle = async (redirectTo) => check(
  await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } }),
);

export const sendMagicLink = async (email, emailRedirectTo) => check(
  await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo, shouldCreateUser: true } }),
);

// Even an invalid link must be checked without touching the current account.
async function withLinkVerifier(operation) {
  const verifier = new AuthClient({
    url: `${env.supabaseUrl}/auth/v1`,
    headers: { apikey: env.supabaseAnonKey },
    storageKey: 'bisectriz-link-verification',
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  });
  try {
    return await operation(verifier);
  } finally {
    await verifier.dispose();
  }
}

export const peekUser = (accessToken) => withLinkVerifier(async (verifier) =>
  check(await verifier.getUser(accessToken)).user);

// Install only a server-issued pair belonging to the account shown to the student.
export function acceptSession({ refreshToken, user }) {
  return withLinkVerifier(async (verifier) => {
    const { session } = check(await verifier.refreshSession({ refresh_token: refreshToken }));
    if (!session?.user?.id || session.user.id !== user.id || session.user.email !== user.email) {
      throw new Error('Account identity did not match');
    }
    check(await supabase.auth.setSession({
      access_token: session.access_token,
      refresh_token: session.refresh_token,
    }));
  });
}

// Only this device: signing out here must not end the session on the student's phone.
export const signOut = async () => {
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) throw error;
};

// Removes the auth user, profile and progress in the cloud (delete_my_account RPC).
// What stays on the device is up to the caller.
export const deleteMyAccount = async () => {
  check(await supabase.rpc('delete_my_account'));
  await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
};

export const confirmAge = async () => check(await supabase.rpc('confirm_age'));

export const getProfile = async (userId) => check(
  await supabase.from('profiles').select('display_name, age_confirmed_at').eq('id', userId).single(),
);

export const renameProfile = async (userId, displayName) => check(
  await supabase.from('profiles').update({ display_name: displayName }).eq('id', userId)
    .select('display_name, age_confirmed_at').single(),
);

export const pullProgress = async (userId, modules) => check(
  await supabase.from('progress').select('module, data, updated_at').eq('user_id', userId).in('module', modules),
);

// Return false if another device wrote since our read. Keep the server timestamp
// verbatim, including microseconds, for the conditional update.
export async function pushProgress(userId, module, data, expectedUpdatedAt) {
  const table = supabase.from('progress');
  if (expectedUpdatedAt === null) {
    const result = await table.insert({ user_id: userId, module, data });
    if (result.error?.code === '23505') return false;
    check(result);
    return true;
  }
  const updated = check(await table.update({ data })
    .eq('user_id', userId).eq('module', module).eq('updated_at', expectedUpdatedAt)
    .select('module'));
  return updated.length === 1;
}

export const onAuthChange = (callback) => supabase.auth.onAuthStateChange(callback);
