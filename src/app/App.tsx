import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DialogHost } from '@/components/ui';
import { ThemeProvider } from '@/theme';

import { RootNavigator } from './navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootNavigator />
        <DialogHost />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
