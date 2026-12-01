// The three paths, in the order every list shows them (SAT, elementary, secondary:
// the owner's request of 2026-11-07). Counts are kept here (not computed from the
// banks) so the home page does not load ~3 MB of questions; a test checks them
// against the banks. `count: null` = not available yet ("soon").
export const PATHS = [
  { id: 'sat', to: '/sat', practice: '/sat/practicar', count: 1020 },
  { id: 'primary', to: '/primaria', practice: '/primaria/practicar', count: 100 },
  { id: 'secondary', to: '/olimpiada', practice: '/olimpiada/practicar', count: 300 },
];

// Lessons in src/guides/olimpiada.js, here so a path's page does not load them; a
// test checks the number.
export const STRATEGY_COUNT = 7;
