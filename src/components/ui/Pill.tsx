import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import {
  radius,
  spacing,
  useTheme,
  type TextVariant,
  type ThemeColors,
} from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';
import type { IconName } from './icons';

type Props = {
  label: string;
  background?: keyof ThemeColors;
  color?: keyof ThemeColors;
  icon?: IconName;
  variant?: TextVariant;
  onPress?: () => void;
  testID?: string;
};

/** Small rounded badge, tappable when `onPress` is given. */
export function Pill({
  label,
  background = 'secondary',
  color = 'onSecondary',
  icon,
  variant = 'monoSm',
  onPress,
  testID,
}: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole={onPress ? 'button' : 'text'}
      disabled={!onPress}
      hitSlop={8}
      onPress={onPress}
      style={[styles.pill, { backgroundColor: colors[background] }]}
    >
      {icon && <Icon name={icon} size={12} color={color} />}
      <AppText variant={variant} color={color}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    minHeight: 24,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
  },
});
