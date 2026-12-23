import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AssetId } from '@/features/assets/data/assets';
import {
  FREE_SPINS_PER_DAY,
  type Reward,
} from '@/features/rewards/engine/spin';

export const AURA_TAP = 50;

export const today = () => new Date().toDateString();

/** Starting values are dummy history, so the screens have something to show. */
export const initialPlayerData = {
  totalWinnings: 148_200,
  highestStage: 16,
  streak: 7,
  aura: 9_450,
  heard: [] as string[],
  favourites: ['entry'],
  voiceSfx: true,
  crowdAudio: true,
  spinDay: '',
  spinsLeft: FREE_SPINS_PER_DAY,
  lastReward: '+1 Lifeline Recharge',
  recharges: 0,
  adSkips: 0,
  adFree: false,
  jackpotKeys: 1,
  unlocked: ['villa'] as AssetId[],
};

export type PlayerData = typeof initialPlayerData;

/** Just the saved values, without the store's actions. */
export const playerData = (state: PlayerData): PlayerData =>
  Object.fromEntries(
    Object.keys(initialPlayerData).map(key => [
      key,
      state[key as keyof PlayerData],
    ]),
  ) as PlayerData;

type PlayerStore = PlayerData & {
  bankWinnings: (amount: number) => void;
  recordStage: (stage: number) => void;
  boostAura: () => void;
  markHeard: (id: string) => void;
  toggleFavourite: (id: string) => void;
  toggle: (key: 'voiceSfx' | 'crowdAudio') => void;
  refreshSpins: () => void;
  takeSpin: () => boolean;
  addSpin: () => void;
  grant: (reward: Reward) => void;
  consumeRecharge: () => void;
  consumeAdSkip: () => void;
  activateAdFree: () => void;
  addJackpotKey: () => void;
  unlock: (id: AssetId) => void;
};

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      ...initialPlayerData,
      bankWinnings: amount =>
        set(s => ({
          totalWinnings: s.totalWinnings + amount,
          streak: amount > 0 ? s.streak + 1 : 0,
        })),
      recordStage: stage =>
        set(s => (stage > s.highestStage ? { highestStage: stage } : { ...s })),
      boostAura: () => set(s => ({ aura: s.aura + AURA_TAP })),
      markHeard: id =>
        set(s => (s.heard.includes(id) ? s : { heard: [...s.heard, id] })),
      toggleFavourite: id =>
        set(s => ({
          favourites: s.favourites.includes(id)
            ? s.favourites.filter(f => f !== id)
            : [...s.favourites, id],
        })),
      toggle: key => set(s => ({ [key]: !s[key] })),
      refreshSpins: () => {
        if (get().spinDay !== today()) {
          set({ spinDay: today(), spinsLeft: FREE_SPINS_PER_DAY });
        }
      },
      takeSpin: () => {
        if (get().spinsLeft <= 0) {
          return false;
        }
        set(s => ({ spinsLeft: s.spinsLeft - 1 }));
        return true;
      },
      addSpin: () => set(s => ({ spinsLeft: s.spinsLeft + 1 })),
      grant: ({ kind, amount, label }) =>
        set(s => ({
          lastReward: label,
          recharges: s.recharges + (kind === 'recharge' ? amount : 0),
          totalWinnings: s.totalWinnings + (kind === 'cash' ? amount : 0),
          aura: s.aura + (kind === 'aura' ? amount : 0),
          adSkips: s.adSkips + (kind === 'skipAd' ? amount : 0),
        })),
      consumeRecharge: () =>
        set(s => ({ recharges: Math.max(0, s.recharges - 1) })),
      consumeAdSkip: () => set(s => ({ adSkips: Math.max(0, s.adSkips - 1) })),
      activateAdFree: () => set({ adFree: true }),
      addJackpotKey: () => set(s => ({ jackpotKeys: s.jackpotKeys + 1 })),
      unlock: id =>
        set(s =>
          s.jackpotKeys > 0 && !s.unlocked.includes(id)
            ? {
                jackpotKeys: s.jackpotKeys - 1,
                unlocked: [...s.unlocked, id],
              }
            : s,
        ),
    }),
    { name: 'sherro-player', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
