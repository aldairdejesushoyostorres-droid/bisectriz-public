export const loadSAT = () => import('virtual:sat-practice-catalog').then((m) => m.default);

// Catalog entries resolve in selection order. Other banks already have full rows.
export function loadSelected(rows) {
  return Promise.all(rows.map((q) => q.loadQuestion ? q.loadQuestion() : q));
}
