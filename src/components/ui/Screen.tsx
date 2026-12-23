import React from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { spacing, useTheme, type ThemeColors } from '@/theme';

type Props = {
  children: React.ReactNode;
  testID?: string;
  background?: keyof ThemeColors;
  /** Stays fixed above the scrolling content. */
  header?: React.ReactNode;
  /** Tab screens leave out `bottom`; the tab bar covers it. */
  edges?: Edge[];
  /** false = fixed to the screen height; the content has to fit. */
  scroll?: boolean;
};

/** Safe area, themed background and status bar. No layout opinions. */
export function Screen({
  children,
  testID,
  background = 'background',
  header,
  edges,
  scroll = true,
}: Props) {
  const { colors, isDark } = useTheme();
  return (
    <SafeAreaView
      testID={testID}
      edges={edges}
      style={[styles.fill, { backgroundColor: colors[background] }]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {header}
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, styles.fill]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.md },
});
