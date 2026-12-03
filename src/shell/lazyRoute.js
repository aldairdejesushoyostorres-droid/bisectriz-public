import { lazy } from 'react';
import { captureError } from '../utils/errorReporting';
import RouteLoadFailure from './RouteLoadFailure';

export default function lazyRoute(load, module) {
  return lazy(() => load().catch((error) => {
    captureError(error, { failure: 'route-load', module });
    // React keeps the failed import in memory. Reloading starts with a fresh page.
    return { default: RouteLoadFailure };
  }));
}
