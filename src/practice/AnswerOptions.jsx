import MathText from '../components/MathText';
import { AnswerChoice, AnswerGroup, AnswerTile } from '../ui';
import OptionBody from './OptionBody';
import { answerLayout, choiceState, plainMath } from './question';

// Keep the layout and the matching control together, including in timed exams
// and their results. Five short Olympiad options need tiles on narrow screens.
export default function AnswerOptions({ question, wide, selected, checked = false, onSelect }) {
  const layout = answerLayout(question, wide, checked);
  return (
    <AnswerGroup name={`answer-${question.id}`} labelledBy={`statement-${question.id}`} locked={checked} layout={layout}>
      {question.options.map((o) => {
        const state = choiceState(o.letter, { selected, checked, answer: question.answer });
        return layout === 'tiles' ? (
          <AnswerTile
            key={o.letter}
            letter={o.letter}
            value={<MathText text={o.text} />}
            label={plainMath(o.text)}
            state={state}
            size={question.kids ? 'lg' : 'md'}
            onSelect={onSelect}
          />
        ) : (
          <AnswerChoice key={o.letter} letter={o.letter} state={state} onSelect={onSelect}>
            <OptionBody option={o} />
          </AnswerChoice>
        );
      })}
    </AnswerGroup>
  );
}
