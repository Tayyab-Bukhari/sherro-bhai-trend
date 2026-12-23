import React from 'react';
import { StyleSheet, View } from 'react-native';

import { radius, spacing, useTheme } from '@/theme';

export function PageDots({ count, index }: { count: number; index: number }) {
  const { colors } = useTheme();
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`Page ${index + 1} of ${count}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === index && styles.active,
            {
              backgroundColor:
                i === index ? colors.secondary : colors.surfaceContainerHighest,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.xs },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
  active: { width: 24 },
});
