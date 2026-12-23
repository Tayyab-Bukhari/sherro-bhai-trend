import React from 'react';
import { ScrollView, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing, useTheme } from '@/theme';

type Props = { children: React.ReactNode; testID?: string };

/** Safe area, themed background and status bar. No layout opinions. */
export function Screen({ children, testID }: Props) {
  const { colors, isDark } = useTheme();
  return (
    <SafeAreaView
      testID={testID}
      style={[styles.fill, { backgroundColor: colors.background }]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.md },
});
