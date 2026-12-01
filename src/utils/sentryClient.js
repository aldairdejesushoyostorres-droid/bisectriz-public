// Only the Sentry functions errorReporting uses. Named imports let the bundler
// drop everything else (replay, feedback, tracing) from the lazy chunk.
export {
  init,
  withScope,
  captureException,
  captureMessage,
  setUser,
  addBreadcrumb,
} from '@sentry/react';
