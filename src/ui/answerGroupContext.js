import { createContext, useContext } from 'react';

// Shared by AnswerGroup and its choices: the radio name, whether the answer is checked,
// and the layout (ruled list rows, or boxed choices side by side).
export const GroupContext = createContext({ name: undefined, locked: false, layout: 'list' });

export function useAnswerGroup() {
  return useContext(GroupContext);
}
