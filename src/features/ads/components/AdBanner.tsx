import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, showDialog } from '@/components/ui';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { radius, spacing, useTheme } from '@/theme';

/** Demo banner for a made-up sponsor. No ad network is connected. */
export function AdBanner() {
  const { colors } = useTheme();
  const adFree = usePlayerStore(s => s.adFree);
  if (adFree) {
    return null;
  }
  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: colors.surfaceContainer,
          borderColor: colors.outlineVariant,
        },
      ]}
    >
      <View
        style={[
          styles.tag,
          { backgroundColor: colors.surfaceContainerHighest },
        ]}
      >
        <AppText variant="caption" color="onSurfaceMuted">
          AD
        </AppText>
      </View>
      <AppText variant="bodySm" numberOfLines={1} style={styles.text}>
        Sherro Royal Motors — Win a White Coupe
      </AppText>
      <Pressable
        accessibilityRole="button"
        hitSlop={10}
        onPress={() =>
          showDialog('Demo ad', 'This is a sample advert. Nothing to install.')
        }
      >
        <AppText variant="caption" color="secondary">
          Install
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    height: 34,
    borderTopWidth: 1,
  },
  tag: { paddingHorizontal: spacing.xs, borderRadius: radius.sm / 2 },
  text: { flex: 1 },
});
