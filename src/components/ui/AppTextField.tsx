import React from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { spacing, typography, useTheme } from '@/theme';

type Props = TextInputProps & {
  /** Rendered inside the field, on the right. */
  accessory?: React.ReactNode;
};

export function AppTextField({ accessory, style, ...rest }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.box,
        {
          backgroundColor: colors.surfaceContainerLowest,
          borderColor: colors.outlineVariant,
        },
      ]}
    >
      <TextInput
        placeholderTextColor={colors.outline}
        selectionColor={colors.secondary}
        maxFontSizeMultiplier={1.4}
        {...rest}
        style={[styles.input, { color: colors.onSurface }, style]}
      />
      {accessory}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    minHeight: 48,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    paddingVertical: 0,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
  },
});
