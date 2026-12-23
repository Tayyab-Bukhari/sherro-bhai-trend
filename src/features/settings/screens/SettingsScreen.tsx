// PLACEHOLDER: wiring only. Replace the markup with the supplied design.
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';

import type { RootStackParamList } from '@/app/navigation/types';
import { AppButton, Screen } from '@/components/ui';
import { themes, type ThemeId } from '@/theme';

import { useSettingsStore } from '../store/settingsStore';

export function SettingsScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Settings'>) {
  const themeId = useSettingsStore(s => s.themeId);
  const setTheme = useSettingsStore(s => s.setTheme);

  return (
    <Screen testID="settings-screen">
      {(Object.keys(themes) as ThemeId[]).map(id => (
        <AppButton
          key={id}
          testID={`theme-${id}`}
          label={themes[id].name}
          variant={id === themeId ? 'primary' : 'outline'}
          onPress={() => setTheme(id)}
        />
      ))}
      <AppButton
        testID="back-button"
        label="Back"
        variant="ghost"
        onPress={() => navigation.goBack()}
      />
    </Screen>
  );
}
