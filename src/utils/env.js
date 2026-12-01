/**
 * Centralized environment validation.
 * Fail-fast on startup if required env vars are missing or malformed.
 */

const required = [
  'VITE_SUPABASE_URL',
  'VITE_SUPABASE_ANON_KEY',
];

const errors = [];

for (const key of required) {
  if (!import.meta.env[key]) {
    errors.push(`Missing required environment variable: ${key}`);
  }
}

// Validate URL format
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
if (supabaseUrl && !/^https:\/\//.test(supabaseUrl)) {
  errors.push(`VITE_SUPABASE_URL must use HTTPS. Got: ${supabaseUrl.slice(0, 30)}...`);
}

if (errors.length > 0) {
  throw new Error(
    `Environment validation failed:\n${errors.map(e => `  - ${e}`).join('\n')}\n\nSee .env.example for required variables.`
  );
}

/** Validated environment variables */
export const env = Object.freeze({
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  sentryDsn: import.meta.env.VITE_SENTRY_DSN || '',
  appVersion: import.meta.env.VITE_APP_VERSION || '0.0.0',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  mode: import.meta.env.MODE,
});
