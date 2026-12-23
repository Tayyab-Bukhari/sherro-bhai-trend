import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui';
import { radius, spacing, useTheme, type ThemeColors } from '@/theme';

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'hidden';

const looks: Record<
  OptionState,
  { bg: keyof ThemeColors; border: keyof ThemeColors }
> = {
  idle: { bg: 'surfaceContainerHigh', border: 'outlineVariant' },
  selected: { bg: 'surfaceContainerHighest', border: 'secondary' },
  correct: { bg: 'successContainer', border: 'success' },
  wrong: { bg: 'errorContainer', border: 'error' },
  hidden: { bg: 'surfaceContainerLow', border: 'surfaceContainerHigh' },
};

type Props = {
  letter: string;
  label: string;
  state: OptionState;
  percent?: number;
  trap?: boolean;
  disabled: boolean;
  onPress: () => void;
  testID: string;
};

export function OptionButton({
  letter,
  label,
  state,
  percent,
  trap,
  disabled,
  onPress,
  testID,
}: Props) {
  const { colors } = useTheme();
  const { bg, border } = looks[state];
  const hidden = state === 'hidden';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{
        disabled: disabled || hidden,
        selected: state === 'selected',
      }}
      disabled={disabled || hidden}
      onPress={onPress}
      style={[
        styles.row,
        {
          backgroundColor: colors[bg],
          borderColor: colors[trap ? 'error' : border],
        },
        hidden && styles.hidden,
      ]}
    >
      <AppText variant="monoSm" color="secondary">
        {letter}:
      </AppText>
      <AppText variant="bodySm" style={styles.label}>
        {hidden ? '' : label}
      </AppText>
      {trap && (
        <AppText variant="caption" color="error">
          TRAP
        </AppText>
      )}
      {percent !== undefined && !hidden && (
        <AppText variant="monoSm" color="primary">
          {percent}%
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.pill,
  },
  label: { flex: 1 },
  hidden: { opacity: 0.4 },
});
