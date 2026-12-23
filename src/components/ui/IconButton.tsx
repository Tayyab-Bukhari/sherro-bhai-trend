import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { radius, useTheme, type ThemeColors } from '@/theme';

import { Icon } from './Icon';
import type { IconName } from './icons';

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
  size?: number;
  iconSize?: number;
  color?: keyof ThemeColors;
  background?: keyof ThemeColors;
  testID?: string;
};

/** Round icon-only button. `label` is read by screen readers. */
export function IconButton({
  icon,
  label,
  onPress,
  size = 48,
  iconSize = 14,
  color = 'onSurface',
  background = 'surfaceContainerHigh',
  testID,
}: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { width: size, height: size, backgroundColor: colors[background] },
        pressed && styles.pressed,
      ]}
    >
      <Icon name={icon} size={iconSize} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8 },
});
