import React from 'react';
import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { radius, spacing, useTheme, type ThemeColors } from '@/theme';

import { AppText } from './AppText';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost';

const palette: Record<
  Variant,
  { bg?: keyof ThemeColors; fg: keyof ThemeColors; border?: keyof ThemeColors }
> = {
  primary: { bg: 'primaryContainer', fg: 'onPrimaryContainer' },
  gold: { bg: 'secondaryContainer', fg: 'onSecondaryContainer' },
  outline: { fg: 'onSurface', border: 'outline' },
  ghost: { fg: 'primary' },
};

export type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled,
  style,
  testID,
}: AppButtonProps) {
  const { colors } = useTheme();
  const { bg, fg, border } = palette[variant];
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        bg && { backgroundColor: colors[bg] },
        border && { borderWidth: 1, borderColor: colors[border] },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <AppText variant="label" color={fg} center>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.4 },
});
