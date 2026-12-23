import { create } from 'zustand';

import { useSettingsStore } from '@/features/settings/store/settingsStore';
import { quizApi } from '@/services/api/quizApi';

import * as engine from '../engine/quizEngine';
import type { GameState, Lifeline } from '../types';

type QuizStore = GameState & {
  loading: boolean;
  error: string | null;
  start: () => Promise<void>;
  select: (index: number) => void;
  lock: () => void;
  reveal: () => void;
  next: () => void;
  timeUp: () => void;
  walkAway: () => void;
  applyLifeline: (lifeline: Lifeline) => void;
};

export const useQuizStore = create<QuizStore>((set, get) => {
  /** Applies an engine step and records the best prize when a game ends. */
  const apply = (step: (s: GameState) => GameState) => {
    set(step(get()));
    useSettingsStore.getState().recordPrize(get().winnings);
  };

  return {
    ...engine.initialState,
    loading: false,
    error: null,
    start: async () => {
      if (get().loading) {
        return;
      }
      set({ ...engine.initialState, loading: true, error: null });
      try {
        set({
          ...engine.startGame(await quizApi.getGameQuestions()),
          loading: false,
        });
      } catch {
        set({ loading: false, error: 'Network problem. Please try again.' });
      }
    },
    select: index => apply(s => engine.selectOption(s, index)),
    lock: () => apply(engine.lockAnswer),
    reveal: () => apply(engine.reveal),
    next: () => apply(engine.nextStage),
    timeUp: () => apply(engine.timeUp),
    walkAway: () => apply(engine.walkAway),
    applyLifeline: lifeline => apply(s => engine.applyLifeline(s, lifeline)),
  };
});
