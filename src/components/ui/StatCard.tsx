import React from 'react';
import { StyleSheet, View } from 'react-native';

import { cardEdge, radius, spacing, useTheme, type ThemeColors } from '@/theme';

import { AppText } from './AppText';

type Props = { label: string; value: string; color?: keyof ThemeColors };

/** Half-width number tile; lay several out in a wrapping row. */
export function StatCard({ label, value, color = 'onSurface' }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        cardEdge(colors),
        styles.stat,
        { backgroundColor: colors.surfaceContainerLow },
      ]}
    >
      <AppText variant="caption" color="onSurfaceMuted">
        {label}
      </AppText>
      <AppText variant="monoLg" color={color}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    flexGrow: 1,
    flexBasis: '45%',
    padding: spacing.md,
    gap: spacing.xs,
    borderRadius: radius.md,
  },
});
