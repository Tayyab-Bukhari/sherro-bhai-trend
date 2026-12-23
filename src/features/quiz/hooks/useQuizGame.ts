import { useEffect, useState } from 'react';

import { useDialogue } from '@/features/dialogue/useDialogue';
import type { DialogueTrigger } from '@/features/dialogue/data/lines';

import { formatPrize, PRIZE_LADDER, secondsForStage } from '../engine/ladder';
import { currentQuestion } from '../engine/quizEngine';
import { useQuizStore } from '../store/quizStore';
import type { Lifeline } from '../types';
import { useCountdown } from './useCountdown';

/** Suspense between locking and revealing. */
export const REVEAL_DELAY_MS = 1500;
/** How long each lifeline "works" before its result shows. */
export const LIFELINE_DELAY_MS: Record<Lifeline, number> = {
  fiftyFifty: 5000,
  radar: 3000,
  advice: 12000,
  call: 8000,
};

/** Everything a quiz screen needs. The screen only renders it. */
export function useQuizGame({ paused = false } = {}) {
  const game = useQuizStore();
  const { status, stageIndex, hint, start, reveal, timeUp } = game;

  useEffect(() => {
    if (useQuizStore.getState().status === 'idle') {
      start();
    }
  }, [start]);

  useEffect(() => {
    if (status !== 'locked') {
      return;
    }
    const id = setTimeout(reveal, REVEAL_DELAY_MS);
    return () => clearTimeout(id);
  }, [status, reveal]);

  // The lifeline being worked on. The clock stands still until it answers.
  const [pending, setPending] = useState<Lifeline | null>(null);
  const { applyLifeline } = game;

  useEffect(() => {
    if (!pending) {
      return;
    }
    const id = setTimeout(() => {
      applyLifeline(pending);
      setPending(null);
    }, LIFELINE_DELAY_MS[pending]);
    return () => clearTimeout(id);
  }, [pending, applyLifeline]);

  const askLifeline = (lifeline: Lifeline) => {
    // Read the live game: a warning dialog may answer after time has run out.
    const live = useQuizStore.getState();
    const same =
      live.gameNumber === game.gameNumber && live.stageIndex === stageIndex;
    if (
      same &&
      live.status === 'playing' &&
      !live.usedLifelines.includes(lifeline)
    ) {
      setPending(current => current ?? lifeline);
    }
  };

  const secondsLeft = useCountdown(
    secondsForStage(stageIndex),
    `${game.gameNumber}-${stageIndex}-${game.revived}`,
    status === 'playing' && !paused && !pending,
    timeUp,
    game.clock,
    game.saveClock,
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
    pending,
    applyLifeline: askLifeline,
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
