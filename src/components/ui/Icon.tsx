import React from 'react';
import { Image } from 'react-native';

import { useTheme, type ThemeColors } from '@/theme';

import { icons, type IconName } from './icons';

type Props = { name: IconName; size: number; color?: keyof ThemeColors };

export function Icon({ name, size, color = 'onSurface' }: Props) {
  const { colors } = useTheme();
  return (
    <Image
      source={icons[name]}
      style={{ width: size, height: size, tintColor: colors[color] }}
    />
  );
}
