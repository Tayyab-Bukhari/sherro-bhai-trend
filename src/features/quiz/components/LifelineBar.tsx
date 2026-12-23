import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Icon } from '@/components/ui';
import { CharacterAvatar } from '@/features/dialogue/components/CharacterAvatar';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import type { Lifeline } from '../types';

const LIFELINES: { id: Lifeline; label: string; art: React.ReactNode }[] = [
  {
    id: 'fiftyFifty',
    label: 'Chota 50-50',
    art: <Icon name="fifty" size={17} color="secondary" />,
  },
  {
    id: 'advice',
    label: 'Bhabhi AI',
    art: <CharacterAvatar speaker="bhabhi" size={23} />,
  },
  {
    id: 'call',
    label: 'Bodyguard',
    art: <Icon name="phone" size={15} color="success" />,
  },
  {
    id: 'radar',
    label: 'Kala Radar',
    art: <CharacterAvatar speaker="kala" size={23} />,
  },
];

export function LifelineBar({
  used,
  disabled,
  onUse,
}: {
  used: Lifeline[];
  disabled: boolean;
  onUse: (lifeline: Lifeline) => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      {LIFELINES.map(({ id, label, art }) => {
        const off = disabled || used.includes(id);
        return (
          <Pressable
            key={id}
            testID={`lifeline-${id}`}
            accessibilityRole="button"
            accessibilityState={{ disabled: off }}
            disabled={off}
            onPress={() => onUse(id)}
            style={[
              cardEdge(colors),
              styles.tile,
              { backgroundColor: colors.surfaceContainerHigh },
              used.includes(id) && styles.used,
            ]}
          >
            {art}
            <AppText variant="caption" center>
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
  tile: {
    flex: 1,
    minHeight: 66,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.xs,
    borderRadius: radius.md,
  },
  used: { opacity: 0.35 },
});
