import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { radius, spacing, useTheme } from '@/theme';

type Props<T extends string> = {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
};

export function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: Props<T>) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      {options.map(({ id, label }) => {
        const active = id === value;
        return (
          <Pressable
            key={id}
            testID={`filter-${id}`}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(id)}
            style={[
              styles.chip,
              {
                backgroundColor: active
                  ? colors.secondary
                  : colors.surfaceContainerHigh,
              },
            ]}
          >
            <AppText
              variant="labelSm"
              color={active ? 'onSecondary' : 'onSurface'}
            >
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.xs },
  chip: {
    height: 32,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
  },
});
