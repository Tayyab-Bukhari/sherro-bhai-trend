import { useEffect } from 'react';

import { useDialogue } from '@/features/dialogue/useDialogue';
import type { DialogueTrigger } from '@/features/dialogue/data/lines';

import { formatPrize, PRIZE_LADDER, secondsForStage } from '../engine/ladder';
import { currentQuestion } from '../engine/quizEngine';
import { useQuizStore } from '../store/quizStore';
import { useCountdown } from './useCountdown';

/** Suspense between locking and revealing. */
export const REVEAL_DELAY_MS = 1500;

/** Everything a quiz screen needs. The screen only renders it. */
export function useQuizGame() {
  const game = useQuizStore();
  const { status, stageIndex, hint, start, reveal, timeUp } = game;

  useEffect(() => {
    start();
  }, [start]);

  useEffect(() => {
    if (status !== 'locked') {
      return;
    }
    const id = setTimeout(reveal, REVEAL_DELAY_MS);
    return () => clearTimeout(id);
  }, [status, reveal]);

  const secondsLeft = useCountdown(
    secondsForStage(stageIndex),
    stageIndex,
    status === 'playing',
    timeUp,
  );

  const prize = PRIZE_LADDER[stageIndex];
  const trigger: DialogueTrigger = hint
    ? 'lifeline'
    : status === 'playing' || status === 'idle'
    ? 'question'
    : status;
  const line = useDialogue(trigger, {
    stage: stageIndex + 1,
    prize: formatPrize(status === 'playing' ? prize : game.winnings),
  });

  return {
    ...game,
    question: currentQuestion(game),
    prize,
    secondsLeft,
    dialogue: hint ? { ...line, text: hint } : line,
    isOver:
      status === 'wrong' ||
      status === 'timeout' ||
      status === 'walked' ||
      status === 'won',
  };
}
