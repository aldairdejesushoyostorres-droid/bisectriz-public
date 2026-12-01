import { useEffect, useRef, useState } from 'react';
import MathText from '../components/MathText';
import { useT } from '../i18n';
import {
  AnswerChoice, AnswerGroup, AnswerTile, Button, Explanation, Hint, MarginNote, Verdict,
} from '../ui';
import { cx, FOCUS } from '../ui/cx';
import { answerLayout, choiceState, isCorrect, plainMath } from './question';
import OptionBody from './OptionBody';
import Statement from './Statement';
import { MayHelp, SessionProgress } from './SessionMargin';

// One exercise, from reading to the solution: the statement on graph paper (with its
// figure), the answers, Check, then the verdict, the worked solution and the margin
// notes (hint, skill, level, and the spaced-review note after a mistake).
// The parent remounts it per exercise (key), so all state here is per exercise.

// `session` ({ questions, results, index }) and `help` come from a practice session: the
// margin then shows the session and a lesson that may help.
export default function QuestionStep({ question, number, total, wide, hintOpen, onHintClose, canReveal = false, onChecked, onNext, isLast, nextLabel, session, help = false }) {
  const t = useT();
  const [selected, setSelected] = useState(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const statementRef = useRef(null);
  const nextRef = useRef(null);
  const sat = question.module === 'sat';
  const unit = sat ? 'exercise' : 'problem';
  const given = question.kind === 'choice' ? selected : typed.trim();
  const correct = checked && isCorrect(question, given);
  const layout = answerLayout(question, wide, checked);
  const statementId = `statement-${question.id}`;

  // A new exercise starts at its statement (focused, so in view), for keyboard and
  // screen-reader users.
  useEffect(() => { statementRef.current?.focus(); }, []);
  useEffect(() => { if (checked) nextRef.current?.focus(); }, [checked]);

  const check = (e) => {
    e?.preventDefault();
    if (checked || !given) return;
    setChecked(true);
    onChecked({ questionId: question.id, correct: isCorrect(question, given) });
  };
  // Study mode: see the solution without answering. Nothing is recorded.
  const reveal = () => {
    setSelected(null);
    setRevealed(true);
    setChecked(true);
  };

  const caption = sat
    ? [t('practice.exerciseCaption', { n: number }), question.level ? t(`level.${question.level.toLowerCase()}`) : null].filter(Boolean).join(', ')
    : [t('practice.problemCaption', { n: number }), question.points ? t('practice.points', { count: question.points }) : null].filter(Boolean).join(', ');
  const answerWords = question.kind === 'choice'
    ? question.answer
    : plainMath(question.answer);

  return (
    <div className="grid gap-10 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
      <div className="flex min-w-0 flex-col gap-8">
        <Statement
          ref={statementRef}
          question={question}
          caption={caption}
          note={question.hint && hintOpen ? '1' : undefined}
          label={t(`progress.${unit}`, { current: number, total })}
          number={number}
        />

        <form onSubmit={check} className="flex flex-col gap-6" lang={question.lang}>
          {question.kind === 'choice' ? (
            <AnswerGroup name={`answer-${question.id}`} labelledBy={statementId} locked={checked} layout={layout}>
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
                    onSelect={setSelected}
                  />
                ) : (
                  <AnswerChoice key={o.letter} letter={o.letter} state={state} onSelect={setSelected}>
                    <OptionBody option={o} />
                  </AnswerChoice>
                );
              })}
            </AnswerGroup>
          ) : (
            <div className="flex max-w-sm flex-col gap-2 font-ui">
              <label htmlFor={`typed-${question.id}`} className="text-[15px] font-medium text-ink">{t('practice.yourAnswer')}</label>
              <input
                id={`typed-${question.id}`}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                readOnly={checked}
                autoComplete="off"
                spellCheck={false}
                aria-describedby={`typed-help-${question.id}`}
                className={cx(
                  'h-13 rounded-control border bg-surface px-4 font-serif text-xl text-ink tabular-nums',
                  checked ? (correct ? 'border-2 border-correct' : 'border-2 border-wrong') : 'border-control',
                  FOCUS,
                )}
              />
              <p id={`typed-help-${question.id}`} className="m-0 text-sm text-muted">{t('practice.typedHelp')}</p>
            </div>
          )}

          {checked ? (
            <div className="flex flex-col gap-4">
              {revealed ? (
                <p className="type-body m-0 text-ink">{t('practice.revealedAnswer', { answer: answerWords })}</p>
              ) : (
                <Verdict tone={correct ? 'correct' : 'incorrect'}>
                  {correct ? t('practice.correct') : question.kind === 'choice'
                    ? t('practice.notThisOne', { letter: answerWords })
                    : t('practice.notThisOneTyped', { answer: answerWords })}
                </Verdict>
              )}
              <div>
                <Button ref={nextRef} variant="secondary" onClick={onNext}>
                  {nextLabel ?? (isLast ? t('practice.seeResults') : t(sat ? 'practice.nextQuestion' : 'practice.nextProblem'))}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={!given}>{t('practice.checkAnswer')}</Button>
              {canReveal ? <Button type="button" variant="quiet" onClick={reveal}>{t('practice.reveal')}</Button> : null}
            </div>
          )}
        </form>

        {checked && question.explanation ? (
          <Explanation title={t('practice.solution')} others={question.others ? <MathText text={question.others} /> : null}>
            <p className="m-0" lang={question.lang}><MathText text={question.explanation} /></p>
          </Explanation>
        ) : null}
      </div>

      <aside aria-label={t('practice.notes')} className="flex flex-col gap-5 lg:border-t lg:border-line lg:pt-4">
        {session ? <div className="hidden lg:block"><SessionProgress session={session} /></div> : null}
        {question.hint && hintOpen ? (
          <Hint onHide={onHintClose}>
            <sup className="mr-1 text-[11px] text-accent">1</sup>
            <span lang={question.lang}><MathText text={question.hint} /></span>
          </Hint>
        ) : null}
        {question.skill ? <MarginNote label={t('practice.skill')}>{t(`satSkills.${question.skill}`)}</MarginNote> : null}
        {(canReveal || (help && question.module === 'olympiad')) && question.topic ? <MarginNote label={t('olimpiadaExam.topicLabel')}>{t(`olimpiadaExam.topics.${question.topic}`)}</MarginNote> : null}
        {checked && !correct && !revealed ? (
          <MarginNote label={t('practice.note')} tone="wrong">{t('practice.review')}</MarginNote>
        ) : null}
        {help ? <MayHelp question={question} /> : null}
      </aside>
    </div>
  );
}
