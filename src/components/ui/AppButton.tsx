import React from 'react';
import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { radius, spacing, useTheme, type ThemeColors } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';
import type { IconName } from './icons';

type Variant =
  | 'primary'
  | 'gold'
  | 'cta'
  | 'tonal'
  | 'quiet'
  | 'outline'
  | 'ghost';

const palette: Record<
  Variant,
  { bg?: keyof ThemeColors; fg: keyof ThemeColors; border?: keyof ThemeColors }
> = {
  primary: { bg: 'primaryContainer', fg: 'onPrimaryContainer' },
  gold: { bg: 'secondaryContainer', fg: 'onSecondaryContainer' },
  cta: { bg: 'secondary', fg: 'onSecondary' },
  tonal: { bg: 'surfaceContainerHigh', fg: 'onSurface' },
  quiet: {
    bg: 'surfaceContainerHigh',
    fg: 'primary',
    border: 'outlineVariant',
  },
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
  /** Drawn after the label, or before it with `iconPosition="left"`. */
  icon?: IconName;
  iconPosition?: 'left' | 'right';
  iconColor?: keyof ThemeColors;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled,
  style,
  testID,
  icon,
  iconPosition = 'right',
  iconColor,
}: AppButtonProps) {
  const { colors } = useTheme();
  const { bg, fg, border } = palette[variant];
  const glyph = icon && <Icon name={icon} size={13} color={iconColor ?? fg} />;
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
      {iconPosition === 'left' && glyph}
      <AppText variant="labelSm" color={fg} center>
        {label}
      </AppText>
      {iconPosition === 'right' && glyph}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.pill,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.4 },
});
