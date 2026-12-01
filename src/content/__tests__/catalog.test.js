import { describe, expect, it } from 'vitest';
import { PATHS, STRATEGY_COUNT } from '../catalog';
import en from '../../i18n/en';
import es from '../../i18n/es';
import { ALL_SAT_QUESTIONS } from '../../data/SATQuestions';
import { OLIMPIADA_PROBLEMS } from '../../data/olimpiada';
import { OLIMPIADA_STRATEGIES } from '../../guides/olimpiada';

describe('home catalog', () => {
  it('shows the real size of each bank', () => {
    const count = (id) => PATHS.find((p) => p.id === id).count;
    expect(count('sat')).toBe(ALL_SAT_QUESTIONS.length);
    expect(count('secondary')).toBe(OLIMPIADA_PROBLEMS.filter((p) => p.stage === 'secondary').length);
    expect(count('primary')).toBe(OLIMPIADA_PROBLEMS.filter((p) => p.stage === 'primary').length);
    expect(STRATEGY_COUNT).toBe(OLIMPIADA_STRATEGIES.length);
  });

  it('lists the paths as SAT, elementary, secondary', () => {
    expect(PATHS.map((p) => p.id)).toEqual(['sat', 'primary', 'secondary']);
  });

  it('calls the level Elementary in English and Primaria in Spanish', () => {
    expect(en.paths.primary).toMatchObject({ title: 'Olympiad, elementary', short: 'Elementary' });
    expect(en.weekly.primary).toBe('Elementary');
    expect(es.paths.primary).toMatchObject({ title: 'Olimpiada primaria', short: 'Primaria' });
    expect(es.weekly.primary).toBe('Primaria');
    expect(JSON.stringify(en)).not.toMatch(/\bprimary\b(?!":)/i);
  });
});
