import { shuffle, type Rng } from '@/services/mock/random';

import type { Difficulty, Question } from '../types';

/** How many questions of each difficulty make one 20-stage game. */
export const GAME_MIX: Record<Difficulty, number> = {
  easy: 7,
  medium: 7,
  hard: 6,
};

function shuffleOptions(question: Question, rng: Rng): Question {
  const answer = question.options[question.answerIndex];
  const options = shuffle(question.options, rng) as Question['options'];
  return {
    ...question,
    options,
    answerIndex: options.indexOf(answer) as Question['answerIndex'],
  };
}

export function buildGame(bank: readonly Question[], rng: Rng): Question[] {
  return (['easy', 'medium', 'hard'] as const).flatMap(difficulty =>
    shuffle(
      bank.filter(q => q.difficulty === difficulty),
      rng,
    )
      .slice(0, GAME_MIX[difficulty])
      .map(q => shuffleOptions(q, rng)),
  );
}
