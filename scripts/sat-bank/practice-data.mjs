import { ALL_SAT_QUESTIONS } from '../../src/data/SATQuestions.js';
import { SAT_SKILLS } from '../../src/data/satSkills.js';
import { guideForSkill, guideTo } from '../../src/guides/sat.js';
import { OLIMPIADA_STRATEGIES, strategyTo } from '../../src/guides/olimpiada.js';

const CATALOG = 'virtual:sat-practice-catalog';
const GROUP_PREFIX = 'virtual:sat-practice-group-';
const GROUP_SIZE = 10;
const LESSON_PREVIEWS = 'virtual:practice-lesson-previews';

// Generate the practice index and its question groups from the same bilingual
// bank used by the mock and diagnostic. Only the selected groups reach practice.
export function practiceData() {
  const groups = [];
  for (let start = 0; start < ALL_SAT_QUESTIONS.length; start += GROUP_SIZE) {
    groups.push(ALL_SAT_QUESTIONS.slice(start, start + GROUP_SIZE));
  }

  return {
    name: 'bisectriz-practice-data',
    resolveId(id) {
      if (id === CATALOG || id === LESSON_PREVIEWS || id.startsWith(GROUP_PREFIX)) return '\0' + id;
    },
    load(id) {
      if (id === '\0' + LESSON_PREVIEWS) {
        const sat = Object.fromEntries(SAT_SKILLS.flatMap(({ id }) => {
          const guide = guideForSkill(id);
          return guide ? [[id, { title: guide.title, summary: guide.summary, to: guideTo(guide.id) }]] : [];
        }));
        const olympiad = Object.fromEntries(OLIMPIADA_STRATEGIES.map(({ id, title, summary }) => [
          id,
          { title, summary, to: strategyTo(id), primaryTo: strategyTo(id, '/primaria') },
        ]));
        return `export const sat = ${JSON.stringify(sat)};
          export const olympiad = ${JSON.stringify(olympiad)};`;
      }
      if (id === '\0' + CATALOG) {
        const entries = groups.map((group, index) => {
          // Selection and draft validation run before any question text is fetched.
          const metadata = group.map(({ id, satSkill, difficulty, type, choiceOrder }) =>
            [id, satSkill, difficulty, type, choiceOrder]);
          return `[${JSON.stringify(metadata)}, () => import('${GROUP_PREFIX}${index}')]`;
        });
        return `export default [${entries.join(',')}].flatMap(([questions, load]) =>
          questions.map(([id, satSkill, difficulty, type, choiceOrder], index) => ({
            id, satSkill, difficulty, type, choiceOrder: choiceOrder ?? undefined,
            loadQuestion: async () => (await load()).default[index],
          })),
        );`;
      }
      if (id.startsWith('\0' + GROUP_PREFIX)) {
        const index = Number(id.slice(GROUP_PREFIX.length + 1));
        return `export default ${JSON.stringify(groups[index])};`;
      }
    },
  };
}
