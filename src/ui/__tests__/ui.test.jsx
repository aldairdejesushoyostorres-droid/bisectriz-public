import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import {
  AnswerChoice, AnswerGroup, AnswerTile, BRAND_NAME, Button, Explanation, Hint, IndexRow, LanguageSwitch,
  Logo, MarginNote, Notice, Score, SessionBar, Sheet, Stat, ToolButton, Verdict,
} from '..';

function renderUI(ui, { lang = 'en' } = {}) {
  return render(
    <LanguageProvider initial={lang}>
      <MemoryRouter>{ui}</MemoryRouter>
    </LanguageProvider>,
  );
}

const LETTERS = ['A', 'B', 'C', 'D'];

function Choices({ onSelect = () => {} }) {
  const [picked, setPicked] = useState(null);
  return (
    <>
      <p id="q">What is 2 + 2?</p>
      <AnswerGroup name="q1" labelledBy="q">
        {LETTERS.map((l, i) => (
          <AnswerChoice key={l} letter={l} state={picked === l ? 'selected' : 'idle'} onSelect={(x) => { setPicked(x); onSelect(x); }}>
            {i + 3}
          </AnswerChoice>
        ))}
      </AnswerGroup>
    </>
  );
}

describe('Button', () => {
  it('is a real button by default and never submits a form by accident', () => {
    renderUI(<Button>Start climbing</Button>);
    expect(screen.getByRole('button', { name: 'Start climbing' })).toHaveAttribute('type', 'button');
  });

  it('renders a router link when given `to`', () => {
    renderUI(<Button to="/sat">Open SAT Math</Button>);
    expect(screen.getByRole('link', { name: 'Open SAT Math' })).toHaveAttribute('href', '/sat');
  });
});

describe('ToolButton', () => {
  it('uses the label as the accessible name when icon-only', () => {
    renderUI(<ToolButton icon="calculator" label="Calculator" iconOnly />);
    expect(screen.getByRole('button', { name: 'Calculator' })).toBeInTheDocument();
  });

  it('exposes a pressed state for toggles', () => {
    renderUI(<ToolButton icon="hint" label="Hint" pressed />);
    expect(screen.getByRole('button', { name: 'Hint' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('LanguageSwitch', () => {
  it('switches the interface language and the page lang attribute', async () => {
    const user = userEvent.setup();
    renderUI(<LanguageSwitch />);
    const group = screen.getByRole('group', { name: 'Language' });
    expect(group).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('group', { name: 'Idioma' })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('es');
  });

  it('can be controlled for one problem without changing the interface', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderUI(<LanguageSwitch value="en" onChange={onChange} label="Problem language" />);
    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(onChange).toHaveBeenCalledWith('es');
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('SessionBar', () => {
  it('shows where you are, a labelled back link and the timer', () => {
    renderUI(
      <SessionBar title="Linear functions" subtitle="Algebra trail, question 12 of 20" backTo="/sat" backLabel="Back to the mountain" timer="12:40" timerLabel="Time left: 12:40">
        <ToolButton icon="hint" label="Hint" />
      </SessionBar>,
    );
    expect(screen.getByRole('link', { name: 'Back to the mountain' })).toHaveAttribute('href', '/sat');
    expect(screen.getByRole('timer', { name: 'Time left: 12:40' })).toHaveTextContent('12:40');
    expect(screen.getByText('Linear functions')).toBeInTheDocument();
  });
});

describe('AnswerChoice in an AnswerGroup', () => {
  it('is a radio group of native radios named by the question', () => {
    renderUI(<Choices />);
    const group = screen.getByRole('radiogroup', { name: 'What is 2 + 2?' });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(4);
  });

  it('selects on click and reports the letter', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderUI(<Choices onSelect={onSelect} />);
    await user.click(screen.getByText('4'));
    expect(onSelect).toHaveBeenCalledWith('B');
    expect(screen.getByRole('radio', { name: /^B\./ })).toBeChecked();
  });

  it('moves with the arrow keys like any radio group', async () => {
    const user = userEvent.setup();
    renderUI(<Choices />);
    await user.click(screen.getByText('3'));
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: /^B\./ })).toBeChecked();
    expect(screen.getByRole('radio', { name: /^B\./ })).toHaveFocus();
  });

  it('becomes a plain list with tags once checked', () => {
    renderUI(
      <AnswerGroup name="q1" locked label="Answers">
        <AnswerChoice letter="A" state="dimmed">3</AnswerChoice>
        <AnswerChoice letter="B" state="incorrect">5</AnswerChoice>
        <AnswerChoice letter="C" state="correct">4</AnswerChoice>
      </AnswerGroup>,
    );
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('Correct')).toBeInTheDocument();
    expect(screen.getByText('Your answer')).toBeInTheDocument();
  });

  it('tags the result in Spanish', () => {
    renderUI(
      <AnswerGroup name="q1" locked label="Respuestas">
        <AnswerChoice letter="C" state="correct">4</AnswerChoice>
      </AnswerGroup>,
      { lang: 'es' },
    );
    expect(screen.getByText('Correcta')).toBeInTheDocument();
  });
});

describe('AnswerTile', () => {
  it('names each tile by letter and value', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    renderUI(
      <AnswerGroup name="k1" layout="tiles" label="Answers">
        {['A', 'B', 'C', 'D', 'E'].map((l, i) => <AnswerTile key={l} letter={l} value={i * 2} onSelect={onSelect} />)}
      </AnswerGroup>,
    );
    await user.click(screen.getByRole('radio', { name: 'C, 4' }));
    expect(onSelect).toHaveBeenCalledWith('C');
  });

  it('reads the result after checking', () => {
    renderUI(
      <AnswerGroup name="k1" layout="tiles" locked label="Answers">
        <AnswerTile letter="C" value={4} state="correct" />
      </AnswerGroup>,
    );
    expect(screen.getByText('C, 4, Correct')).toBeInTheDocument();
  });
});

describe('Verdict, Explanation, Hint, Notice', () => {
  it('announces the verdict as a status', () => {
    renderUI(<Verdict tone="incorrect">Not this one. The answer is C.</Verdict>);
    expect(screen.getByRole('status')).toHaveTextContent('Not this one. The answer is C.');
  });

  it('labels the explanation and adds the default others heading', () => {
    renderUI(<Explanation title="Why C is right" others="A adds instead.">Because 2 + 2 = 4.</Explanation>);
    expect(screen.getByRole('region', { name: 'Why C is right' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Why the others are wrong' })).toBeInTheDocument();
  });

  it('lets the student hide the hint', async () => {
    const user = userEvent.setup();
    const onHide = vi.fn();
    renderUI(<Hint onHide={onHide}>Start by isolating x.</Hint>, { lang: 'es' });
    expect(screen.getByRole('complementary', { name: 'Pista' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ocultar pista' }));
    expect(onHide).toHaveBeenCalled();
  });

  it('marks errors as a status message', () => {
    renderUI(<Notice tone="error" title="Saved on this device only">You are offline.</Notice>);
    expect(screen.getByRole('status')).toHaveTextContent('Saved on this device only');
  });
});

describe('Textbook furniture', () => {
  it('links an index entry and keeps its leader out of the accessible name', () => {
    renderUI(<IndexRow title="SAT Math" page="473" description="Algebra, advanced math" to="/sat" />);
    const link = screen.getByRole('link', { name: /SAT Math/ });
    expect(link).toHaveAttribute('href', '/sat');
    expect(link).toHaveTextContent('473');
  });

  it('renders a plain row without a link', () => {
    renderUI(<IndexRow size="md" title="Resolver sistemas" page="4/5" />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('4/5')).toBeInTheDocument();
  });

  it('puts the caption and its note mark on the sheet', () => {
    renderUI(<Sheet caption="Exercise 4" note="1"><p>What is y?</p></Sheet>);
    expect(screen.getByText('Exercise 4')).toHaveTextContent('Exercise 41');
    expect(screen.getByText('What is y?')).toBeInTheDocument();
  });

  it('leads a margin note with its label', () => {
    renderUI(<MarginNote label="Skill.">Solve linear systems.</MarginNote>);
    expect(screen.getByText('Skill.').parentElement).toHaveTextContent('Skill. Solve linear systems.');
  });

  it('reads the score as one phrase and the stat with its label', () => {
    renderUI(<><Score correct={7} total={10} label="7 of 10 correct" /><Stat value={5} label="days in a row" /></>);
    expect(screen.getByRole('img', { name: '7 of 10 correct' })).toHaveTextContent('7/10');
    expect(screen.getByText('days in a row')).toBeInTheDocument();
  });

  it('shows the brand name as live text with a decorative mark', () => {
    const { container } = renderUI(<Logo />);
    expect(screen.getByText(BRAND_NAME)).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
