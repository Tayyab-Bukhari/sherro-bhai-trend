/**
 * Pure game rules: no React, no timers, no storage.
 * Every function takes a state and returns a new one.
 */
import { randomInt, shuffle, type Rng } from '@/services/mock/random';

import type { GameState, Lifeline, Question } from '../types';
import { guaranteedPrize, walkAwayPrize } from './ladder';

export const initialState: GameState = {
  status: 'idle',
  questions: [],
  stageIndex: 0,
  selected: null,
  usedLifelines: [],
  hidden: [],
  poll: null,
  hint: null,
  trap: null,
  revived: false,
  winnings: 0,
};

export const startGame = (questions: Question[]): GameState => ({
  ...initialState,
  status: questions.length ? 'playing' : 'idle',
  questions,
});

export const currentQuestion = (s: GameState): Question | undefined =>
  s.questions[s.stageIndex];

export function selectOption(s: GameState, index: number): GameState {
  if (s.status !== 'playing' || s.hidden.includes(index)) {
    return s;
  }
  return { ...s, selected: index };
}

export function lockAnswer(s: GameState): GameState {
  return s.status === 'playing' && s.selected !== null
    ? { ...s, status: 'locked' }
    : s;
}

export function reveal(s: GameState): GameState {
  const question = currentQuestion(s);
  if (s.status !== 'locked' || !question) {
    return s;
  }
  if (s.selected !== question.answerIndex) {
    return { ...s, status: 'wrong', winnings: guaranteedPrize(s.stageIndex) };
  }
  const isLast = s.stageIndex === s.questions.length - 1;
  return {
    ...s,
    status: isLast ? 'won' : 'correct',
    winnings: walkAwayPrize(s.stageIndex + 1),
  };
}

const freshStage = {
  selected: null,
  hidden: [],
  poll: null,
  hint: null,
  trap: null,
};

export function nextStage(s: GameState): GameState {
  if (s.status !== 'correct') {
    return s;
  }
  return {
    ...s,
    ...freshStage,
    status: 'playing',
    stageIndex: s.stageIndex + 1,
  };
}

export function timeUp(s: GameState): GameState {
  return s.status === 'playing'
    ? { ...s, status: 'timeout', winnings: guaranteedPrize(s.stageIndex) }
    : s;
}

/** Stages answered correctly so far. */
export const clearedStages = (s: GameState) =>
  s.status === 'correct' || s.status === 'won'
    ? s.stageIndex + 1
    : s.stageIndex;

export function walkAway(s: GameState): GameState {
  return s.status === 'playing' || s.status === 'correct'
    ? { ...s, status: 'walked', winnings: walkAwayPrize(clearedStages(s)) }
    : s;
}

/**
 * Second chance on the same stage, once per game. The question is swapped,
 * because the old answer has already been shown.
 */
export function revive(s: GameState, replacement: Question): GameState {
  if (s.revived || (s.status !== 'wrong' && s.status !== 'timeout')) {
    return s;
  }
  const questions = [...s.questions];
  questions[s.stageIndex] = replacement;
  return {
    ...s,
    ...freshStage,
    questions,
    status: 'playing',
    revived: true,
    winnings: 0,
  };
}

/** Makes the most recently used lifeline available again. */
export function rechargeLifeline(s: GameState): GameState {
  return s.status === 'playing' && s.usedLifelines.length
    ? { ...s, usedLifelines: s.usedLifelines.slice(0, -1) }
    : s;
}

/** True once a lifeline has already helped with the question on screen. */
export const helpedOnQuestion = (s: GameState) =>
  s.hidden.length > 0 || s.poll !== null || s.hint !== null || s.trap !== null;

export function applyLifeline(
  s: GameState,
  lifeline: Lifeline,
  rng: Rng = Math.random,
): GameState {
  const question = currentQuestion(s);
  if (
    s.status !== 'playing' ||
    !question ||
    s.usedLifelines.includes(lifeline)
  ) {
    return s;
  }
  const next = { ...s, usedLifelines: [...s.usedLifelines, lifeline] };
  const { answerIndex } = question;

  switch (lifeline) {
    case 'fiftyFifty': {
      const wrong = [0, 1, 2, 3].filter(i => i !== answerIndex);
      const hidden = shuffle(wrong, rng).slice(0, 2);
      const selected =
        s.selected !== null && hidden.includes(s.selected) ? null : s.selected;
      return {
        ...next,
        hidden,
        selected,
        poll: s.poll && redistribute(s.poll, hidden, answerIndex),
      };
    }
    case 'advice': {
      const poll = confidencePoll(answerIndex, rng);
      return {
        ...next,
        poll: s.hidden.length
          ? redistribute(poll, s.hidden, answerIndex)
          : poll,
      };
    }
    case 'call':
      return { ...next, hint: question.hint };
    case 'radar': {
      const wrong = [0, 1, 2, 3].filter(
        i => i !== answerIndex && !s.hidden.includes(i),
      );
      // Agree with the AI advice if it has already named a favourite.
      const trap = s.poll
        ? wrong.reduce((a, b) => (s.poll![b] > s.poll![a] ? b : a))
        : shuffle(wrong, rng)[0];
      return { ...next, trap };
    }
  }
}

/** Dummy AI confidence: the right answer gets 45-70%, the rest is split. Sums to 100. */
function confidencePoll(answerIndex: number, rng: Rng): number[] {
  const correct = randomInt(rng, 45, 70);
  let left = 100 - correct;
  const rest = [0, 1].map(() => {
    const share = randomInt(rng, 0, left);
    left -= share;
    return share;
  });
  rest.push(left);
  return [0, 1, 2, 3].map(i => (i === answerIndex ? correct : rest.pop()!));
}

/** Moves the votes of removed options onto the right answer. */
function redistribute(
  poll: number[],
  hidden: number[],
  answerIndex: number,
): number[] {
  const moved = hidden.reduce((sum, i) => sum + poll[i], 0);
  return poll.map((v, i) => {
    if (hidden.includes(i)) {
      return 0;
    }
    return i === answerIndex ? v + moved : v;
  });
}
