// The Digital SAT Math blueprint: its 4 domains and 19 skills. Every SAT question
// carries one skill id in `satSkill` (its book `skill` stays as the finer topic).
// Names shown to students live in src/i18n (satDomains.*, satSkills.*).
//
// `share` is the domain's approximate share of the real test's math questions;
// the coverage plan (PLAN F3-2) aims the ~1,000-question bank at these proportions.

export const SAT_DOMAINS = [
  { id: 'algebra', category: 'Algebra', share: 0.35 },
  { id: 'advanced', category: 'Advanced Math', share: 0.35 },
  { id: 'data', category: 'Problem-Solving & Data Analysis', share: 0.15 },
  { id: 'geometry', category: 'Geometry & Trigonometry', share: 0.15 },
];

export const SAT_SKILLS = [
  { id: 'linear-one-var', domain: 'algebra' },
  { id: 'linear-functions', domain: 'algebra' },
  { id: 'linear-two-var', domain: 'algebra' },
  { id: 'linear-systems', domain: 'algebra' },
  { id: 'linear-inequalities', domain: 'algebra' },
  { id: 'equivalent-expressions', domain: 'advanced' },
  { id: 'nonlinear-equations', domain: 'advanced' },
  { id: 'nonlinear-functions', domain: 'advanced' },
  { id: 'ratios-rates', domain: 'data' },
  { id: 'percentages', domain: 'data' },
  { id: 'one-var-data', domain: 'data' },
  { id: 'two-var-data', domain: 'data' },
  { id: 'probability', domain: 'data' },
  { id: 'inference', domain: 'data' },
  { id: 'study-design', domain: 'data' },
  { id: 'area-volume', domain: 'geometry' },
  { id: 'lines-angles-triangles', domain: 'geometry' },
  { id: 'right-triangles-trig', domain: 'geometry' },
  { id: 'circles', domain: 'geometry' },
];

const SKILL_BY_ID = new Map(SAT_SKILLS.map((s) => [s.id, s]));
const DOMAIN_BY_ID = new Map(SAT_DOMAINS.map((d) => [d.id, d]));

/** The domain id of a skill id ('linear-functions' -> 'algebra'), or null. */
export const domainOf = (skillId) => SKILL_BY_ID.get(skillId)?.domain ?? null;

/** The bank category of a domain id ('data' -> 'Problem-Solving & Data Analysis'), or null. */
export const categoryOf = (domainId) => DOMAIN_BY_ID.get(domainId)?.category ?? null;
