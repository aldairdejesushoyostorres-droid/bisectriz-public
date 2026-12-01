import { describe, expect, it } from 'vitest';
import en from '../en';
import es from '../es';
import { browserLanguage, translate } from '..';
import { SAT_DOMAINS, SAT_SKILLS } from '../../data/satSkills';

const keys = (dict, prefix = '') => Object.entries(dict).flatMap(([k, v]) => (
  v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]
));
const placeholders = (s) => (s.match(/\{\w+\}/g) ?? []).sort();
const get = (dict, key) => key.split('.').reduce((n, p) => n[p], dict);

describe('interface dictionaries', () => {
  it('have the same keys in English and Spanish', () => {
    expect(keys(es).sort()).toEqual(keys(en).sort());
  });

  it('use the same placeholders in both languages', () => {
    for (const key of keys(en)) {
      expect([key, placeholders(get(es, key))]).toEqual([key, placeholders(get(en, key))]);
    }
  });

  it('name every Digital SAT domain and skill', () => {
    for (const { id } of SAT_DOMAINS) expect(en.satDomains[id], id).toBeTruthy();
    for (const { id } of SAT_SKILLS) expect(en.satSkills[id], id).toBeTruthy();
    expect(Object.keys(en.satSkills)).toHaveLength(SAT_SKILLS.length);
  });

  it('has no empty strings', () => {
    for (const key of [...keys(en)]) {
      expect(get(en, key).trim(), key).not.toBe('');
      expect(get(es, key).trim(), key).not.toBe('');
    }
  });
});

describe('translate', () => {
  it('fills placeholders', () => {
    expect(translate('es', 'progress.exercise', { current: 4, total: 10 })).toBe('Ejercicio 4 de 10');
  });

  it('falls back to English, then to the key', () => {
    expect(translate('fr', 'common.back')).toBe('Back');
    expect(translate('es', 'nope.missing')).toBe('nope.missing');
  });

  it('leaves unknown placeholders visible', () => {
    expect(translate('en', 'progress.score', {})).toBe('{correct} of {total} correct');
  });
});

describe('browserLanguage', () => {
  it('takes the first supported language of the browser', () => {
    expect(browserLanguage({ languages: ['es-VE', 'en'] })).toBe('es');
    expect(browserLanguage({ languages: ['fr-FR', 'en-US', 'es'] })).toBe('en');
    expect(browserLanguage({ language: 'EN-us' })).toBe('en');
  });

  it('falls back to Spanish', () => {
    expect(browserLanguage({ languages: ['pt-BR'] })).toBe('es');
    expect(browserLanguage({})).toBe('es');
  });
});
