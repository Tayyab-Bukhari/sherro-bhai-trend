import React from 'react';
import { StyleSheet, View } from 'react-native';

import { spacing, useTheme } from '@/theme';

import { AppText } from './AppText';
import { IconButton } from './IconButton';

type Props = {
  title: string;
  subtitle?: string;
  /** Adds a round back or close button on the left. */
  onBack?: () => void;
  close?: boolean;
  right?: React.ReactNode;
};

export function TopBar({ title, subtitle, onBack, close, right }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.surfaceContainerLowest,
          borderColor: colors.surfaceContainerHighest,
        },
      ]}
    >
      {onBack && (
        <IconButton
          testID="back-button"
          icon={close ? 'close' : 'arrow-left'}
          label={close ? 'Close' : 'Back'}
          size={40}
          iconSize={13}
          onPress={onBack}
        />
      )}
      <View style={styles.titles}>
        <AppText
          variant="headingSm"
          color="secondary"
          numberOfLines={1}
          accessibilityRole="header"
        >
          {title}
        </AppText>
        {subtitle && (
          <AppText variant="caption" color="onSurfaceMuted">
            {subtitle}
          </AppText>
        )}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  titles: { flex: 1 },
});
