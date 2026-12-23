import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { demoAccount } from '@/features/auth/data/demoAccount';
import {
  initialPlayerData,
  playerData,
  usePlayerStore,
  type PlayerData,
} from '@/features/player/store/playerStore';
import { initialState } from '@/features/quiz/engine/quizEngine';
import { useQuizStore } from '@/features/quiz/store/quizStore';
import { useSettingsStore } from '@/features/settings/store/settingsStore';

export type AvatarId = 'player' | 'star' | 'bolt' | 'trophy';

/** What the player changed. Anything missing comes from the dummy profile. */
export type ProfileEdits = {
  name?: string;
  title?: string;
  avatar?: AvatarId;
};

type Account = {
  profile: ProfileEdits;
  data: PlayerData;
  bestPrize: number;
};

type SessionStore = {
  mode: 'none' | 'guest' | 'user';
  accountId: string | null;
  /** Each account's saved progress, kept on this device only. */
  accounts: Record<string, Account>;
  /** Dummy sign in: any identifier works and no password is kept. */
  signIn: (identifier: string) => void;
  continueAsGuest: () => void;
  logout: () => void;
  updateProfile: (edits: ProfileEdits) => void;
};

const loadProgress = (data: PlayerData, bestPrize: number) => {
  usePlayerStore.setState(data);
  useSettingsStore.setState({ bestPrize });
};

const clearGame = () =>
  useQuizStore.setState({ ...initialState, loading: false, error: null });

export const useSessionStore = create<SessionStore>()(
  persist(
    (set, get) => {
      /** Writes the signed-in player's progress back to their account. */
      const save = () => {
        const { mode, accountId, accounts } = get();
        if (mode !== 'user' || !accountId) {
          return;
        }
        // Money from a finished game goes into the vault before saving.
        useQuizStore.getState().claim();
        set({
          accounts: {
            ...accounts,
            [accountId]: {
              profile: accounts[accountId]?.profile ?? {},
              data: playerData(usePlayerStore.getState()),
              bestPrize: useSettingsStore.getState().bestPrize,
            },
          },
        });
      };

      return {
        mode: 'none',
        accountId: null,
        accounts: {},
        signIn: identifier => {
          save();
          clearGame();
          const id = identifier.trim().toLowerCase();
          const { accounts, mode } = get();
          const demo = id === demoAccount.email ? demoAccount : undefined;
          const saved = accounts[id] ?? (demo && { profile: {}, ...demo });
          // The first account on a device keeps what is already there.
          const first = mode !== 'guest' && Object.keys(accounts).length === 0;
          if (saved) {
            loadProgress(saved.data, saved.bestPrize);
          } else if (!first) {
            loadProgress(initialPlayerData, 0);
          }
          set({
            mode: 'user',
            accountId: id,
            accounts: {
              ...accounts,
              [id]: accounts[id] ?? {
                profile: {},
                data: playerData(usePlayerStore.getState()),
                bestPrize: useSettingsStore.getState().bestPrize,
              },
            },
          });
        },
        continueAsGuest: () => {
          save();
          clearGame();
          loadProgress(initialPlayerData, 0);
          set({ mode: 'guest', accountId: null });
        },
        logout: () => {
          save();
          clearGame();
          loadProgress(initialPlayerData, 0);
          set({ mode: 'none', accountId: null });
        },
        updateProfile: edits =>
          set(({ accountId, accounts }) =>
            accountId && accounts[accountId]
              ? {
                  accounts: {
                    ...accounts,
                    [accountId]: {
                      ...accounts[accountId],
                      profile: { ...accounts[accountId].profile, ...edits },
                    },
                  },
                }
              : {},
          ),
      };
    },
    { name: 'sherro-session', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

export const useIsGuest = () => useSessionStore(s => s.mode === 'guest');

export const useProfileEdits = () =>
  useSessionStore(s =>
    s.accountId ? s.accounts[s.accountId]?.profile : undefined,
  );
