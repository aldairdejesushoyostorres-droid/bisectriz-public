import { expect, it } from 'vitest';
import { ALL_SAT_QUESTIONS } from '../SATQuestions';

it('loads the same bilingual exercises from the practice index and groups', async () => {
  const { default: catalog } = await import('virtual:sat-practice-catalog');
  const metadata = catalog.map(({ id, satSkill }) => [id, satSkill]);
  expect(metadata).toEqual(ALL_SAT_QUESTIONS.map(({ id, satSkill }) => [id, satSkill]));

  const questions = await Promise.all(catalog.map((entry) => entry.loadQuestion()));
  expect(questions).toEqual(ALL_SAT_QUESTIONS);
}, 15_000);
