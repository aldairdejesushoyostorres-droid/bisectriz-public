import { createClient } from '@supabase/supabase-js';
import { env } from './env';

// A session in the URL is not read here: AccountProvider decides whether to accept it,
// because anyone can craft such a link with their own account.
export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey, {
  auth: { detectSessionInUrl: false },
});
