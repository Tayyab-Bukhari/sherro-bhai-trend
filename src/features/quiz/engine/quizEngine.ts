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

export function nextStage(s: GameState): GameState {
  if (s.status !== 'correct') {
    return s;
  }
  return {
    ...s,
    status: 'playing',
    stageIndex: s.stageIndex + 1,
    selected: null,
    hidden: [],
    poll: null,
    hint: null,
  };
}

export function timeUp(s: GameState): GameState {
  return s.status === 'playing'
    ? { ...s, status: 'timeout', winnings: guaranteedPrize(s.stageIndex) }
    : s;
}

export function walkAway(s: GameState): GameState {
  return s.status === 'playing'
    ? { ...s, status: 'walked', winnings: walkAwayPrize(s.stageIndex) }
    : s;
}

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
    case 'audience': {
      const poll = audiencePoll(answerIndex, rng);
      return {
        ...next,
        poll: s.hidden.length
          ? redistribute(poll, s.hidden, answerIndex)
          : poll,
      };
    }
    case 'sherro':
      return { ...next, hint: question.hint };
  }
}

/** Dummy audience: the right answer gets 45-70%, the rest is split. Sums to 100. */
function audiencePoll(answerIndex: number, rng: Rng): number[] {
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
