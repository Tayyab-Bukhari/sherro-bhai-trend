import React, { createContext, useContext } from 'react';

import { useSettingsStore } from '@/features/settings/store/settingsStore';

import { DEFAULT_THEME_ID, themes } from './themes';
import type { Theme } from './types';

const ThemeContext = createContext<Theme>(themes[DEFAULT_THEME_ID]);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeId = useSettingsStore(s => s.themeId);
  const theme = themes[themeId] ?? themes[DEFAULT_THEME_ID];
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
