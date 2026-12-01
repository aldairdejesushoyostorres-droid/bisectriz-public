import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { SAT_SKILLS } from '../../data/satSkills';
import { SAT_GUIDES, guideById, guideForSkill, guideTo } from '../sat';
import GuidePage from '../GuidePage';
import GuidesIndex from '../GuidesIndex';

const LANGS = ['es', 'en'];
// Every $ opens or closes math, except an escaped \$ (a dollar sign in prose).
const balanced = (text) => (text.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2 === 0;
const texts = (g) => {
  const out = [];
  for (const lang of LANGS) {
    out.push(g.title[lang], g.summary[lang]);
    for (const s of g.sections) out.push(s.heading[lang], ...s.body[lang]);
    if (g.example) out.push(g.example[lang].statement, ...g.example[lang].steps, g.example[lang].answer);
  }
  return out;
};

describe('SAT guides content', () => {
  // The index does not load KaTeX (F6-2), so what it shows cannot contain math.
  it('keeps the titles, and the summary of the strategies, free of math', () => {
    for (const lang of LANGS) {
      for (const g of SAT_GUIDES) expect(g.title[lang], g.id).not.toContain('$');
      expect(guideById('estrategias').summary[lang]).not.toContain('$');
    }
  });

  it('has unique ids, real skills, and every text in both languages', () => {
    expect(new Set(SAT_GUIDES.map((g) => g.id)).size).toBe(SAT_GUIDES.length);
    const skills = new Set(SAT_SKILLS.map((s) => s.id));
    for (const g of SAT_GUIDES) {
      if (g.skill) {
        expect(skills.has(g.skill), g.id).toBe(true);
        expect(g.example, g.id).not.toBeNull();
        expect(g.example.es.steps.length, g.id).toBe(g.example.en.steps.length);
      }
      expect(g.sections.length, g.id).toBeGreaterThan(0);
      for (const s of g.sections) expect(s.body.es.length, `${g.id}: ${s.heading.en}`).toBe(s.body.en.length);
      for (const text of texts(g)) {
        expect(typeof text === 'string' && text.trim().length > 0, g.id).toBe(true);
        expect(balanced(text), `${g.id}: ${text}`).toBe(true);
      }
    }
  });

  it('finds guides by id and by skill', () => {
    expect(guideById('estrategias').skill).toBeNull();
    expect(guideById('nope')).toBeNull();
    expect(guideForSkill('linear-systems').id).toBe('linear-systems');
    expect(guideTo('linear-systems')).toBe('/sat/guias/linear-systems');
  });
});

const renderAt = (path, lang = 'es') => render(
  <LanguageProvider initial={lang}>
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/sat/guias" element={<GuidesIndex />} />
        <Route path="/sat/guias/:id" element={<GuidePage />} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);

describe('SAT guide pages', () => {
  it('lists the strategies and every skill, linking the ones with a guide', () => {
    renderAt('/sat/guias');
    expect(screen.getByRole('heading', { name: 'Guías del SAT' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Estrategias para el examen/ })).toHaveAttribute('href', '/sat/guias/estrategias');
    expect(screen.getByRole('link', { name: /Sistemas de ecuaciones lineales/ })).toHaveAttribute('href', '/sat/guias/linear-systems');
    // Every one of the 19 skills has a guide; study design is taught in the inference guide.
    expect(SAT_SKILLS.filter((s) => !guideForSkill(s.id))).toEqual([]);
    expect(guideForSkill('study-design').id).toBe('inference');
    expect(screen.queryAllByText('pronto')).toHaveLength(0);
    expect(screen.getAllByRole('link')).toHaveLength(SAT_SKILLS.length);
  });

  it('shows a skill guide with its example and a link to practise it', () => {
    renderAt('/sat/guias/linear-inequalities', 'en');
    expect(screen.getByRole('heading', { level: 1, name: 'Linear inequalities' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Worked example' })).toBeInTheDocument();
    // In the margin column and at the end of the guide.
    for (const link of screen.getAllByRole('link', { name: 'Practice this skill' })) expect(link).toHaveAttribute('href', '/sat/practicar?habilidad=linear-inequalities');
  });

  it('says so for an unknown guide', () => {
    renderAt('/sat/guias/nope');
    expect(screen.queryByRole('link', { name: 'Practicar esta habilidad' })).toBeNull();
  });
});
