import React from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';

import {
  typography,
  useTheme,
  type TextVariant,
  type ThemeColors,
} from '@/theme';

export type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: keyof ThemeColors;
  center?: boolean;
};

export function AppText({
  variant = 'body',
  color = 'onSurface',
  center,
  style,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={1.4}
      {...rest}
      style={[
        typography[variant],
        { color: colors[color] },
        center && styles.center,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({ center: { textAlign: 'center' } });
