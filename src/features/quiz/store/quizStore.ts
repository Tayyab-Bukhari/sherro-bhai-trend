import { create } from 'zustand';

import { usePlayerStore } from '@/features/player/store/playerStore';
import { useSettingsStore } from '@/features/settings/store/settingsStore';
import { quizApi } from '@/services/api/quizApi';

import * as engine from '../engine/quizEngine';
import type { Clock } from '../hooks/useCountdown';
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
  /** Ends a lost game and moves the safe-haven money into the vault. */
  claim: () => void;
  revive: () => Promise<boolean>;
  rechargeLifeline: () => void;
  /** Money from this game is already in the vault. */
  banked: boolean;
  /** Counts games, so per-question timers can tell them apart. */
  gameNumber: number;
  /** Time left on the current question. */
  clock: Clock | null;
  saveClock: (clock: Clock) => void;
  applyLifeline: (lifeline: Lifeline) => void;
};

export const useQuizStore = create<QuizStore>((set, get) => {
  /** Moves this game's winnings into the vault, at most once. */
  const bank = () => {
    const { banked, winnings, status } = get();
    if (!banked && status !== 'idle' && status !== 'playing') {
      usePlayerStore.getState().bankWinnings(winnings);
      set({ banked: true });
    }
  };

  /** Applies an engine step and records progress. */
  const apply = (step: (s: GameState) => GameState) => {
    const before = get();
    const after = step(before);
    if (after === before) {
      return;
    }
    set(after);
    useSettingsStore.getState().recordPrize(after.winnings);
    usePlayerStore.getState().recordStage(engine.clearedStages(after));
    if (after.status === 'walked' || after.status === 'won') {
      bank();
    }
    if (after.status === 'won' && before.status !== 'won') {
      usePlayerStore.getState().addJackpotKey();
    }
  };

  return {
    ...engine.initialState,
    loading: false,
    error: null,
    banked: false,
    gameNumber: 0,
    clock: null,
    saveClock: clock => set({ clock }),
    start: async () => {
      if (get().loading) {
        return;
      }
      // A lost game keeps its safe-haven money even if it was not claimed.
      if (get().status !== 'correct') {
        bank();
      }
      set({
        ...engine.initialState,
        gameNumber: get().gameNumber + 1,
        loading: true,
        error: null,
        banked: false,
      });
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
    claim: bank,
    rechargeLifeline: () => apply(engine.rechargeLifeline),
    revive: async () => {
      const { questions, stageIndex } = get();
      try {
        const spare = await quizApi.getSpareQuestion(
          questions[stageIndex].difficulty,
          questions.map(q => q.id),
        );
        apply(s => engine.revive(s, spare));
        return true;
      } catch {
        return false;
      }
    },
    applyLifeline: lifeline => apply(s => engine.applyLifeline(s, lifeline)),
  };
});
