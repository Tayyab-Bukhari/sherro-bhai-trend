import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DEFAULT_THEME_ID, type ThemeId } from '@/theme/themes';

type SettingsStore = {
  themeId: ThemeId;
  bestPrize: number;
  hasOnboarded: boolean;
  completeOnboarding: () => void;
  setTheme: (themeId: ThemeId) => void;
  recordPrize: (prize: number) => void;
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    set => ({
      themeId: DEFAULT_THEME_ID,
      bestPrize: 0,
      hasOnboarded: false,
      completeOnboarding: () => set({ hasOnboarded: true }),
      setTheme: themeId => set({ themeId }),
      recordPrize: prize =>
        set(s => (prize > s.bestPrize ? { bestPrize: prize } : s)),
    }),
    { name: 'sherro-settings', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
