import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Icon } from '@/components/ui';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { PageCopy } from './PageCopy';
import { ShowcaseCard } from './ShowcaseCard';

const mansion = require('../../../../assets/images/app/family-mansion.png');

export function StagesPage() {
  const { colors } = useTheme();
  return (
    <>
      {/* Centres the crop on the lion family, heads first. */}
      <ShowcaseCard image={mansion} aspectRatio={335 / 597} focusY={0.55} grow>
        <View>
          <AppText variant="caption" color="secondary">
            STAGE 20 GRAND PRIZE
          </AppText>
          <AppText variant="monoLg">GOP GOP $1T+</AppText>
        </View>
        <Icon name="trophy" size={28} color="secondary" />
      </ShowcaseCard>

      <View
        style={[
          cardEdge(colors),
          styles.ladder,
          { backgroundColor: colors.surfaceContainer },
        ]}
      >
        <View style={[styles.row, { backgroundColor: colors.secondary }]}>
          <AppText variant="mono" color="onSecondary">
            20
          </AppText>
          <AppText variant="labelSm" color="onSecondary">
            Gop Gop Million Billion Trillion $
          </AppText>
        </View>
        <View
          style={[styles.row, { backgroundColor: colors.surfaceContainerHigh }]}
        >
          <AppText variant="mono">10</AppText>
          <AppText variant="mono" color="primary">
            $100,000 • Safe Haven
          </AppText>
        </View>
        <View
          style={[styles.row, { backgroundColor: colors.surfaceContainerLow }]}
        >
          <AppText variant="mono" color="onSurfaceMuted">
            01
          </AppText>
          <AppText variant="mono" color="onSurfaceMuted">
            $100 • Warmup
          </AppText>
        </View>
      </View>

      <PageCopy
        title="20 STAGES TO BILLIONAIRE STATUS"
        body="Start at $100 and climb past safe-haven checkpoints to claim the Gop Gop Million Billion Trillion Dollar jackpot."
      />
    </>
  );
}

const styles = StyleSheet.create({
  ladder: { borderRadius: radius.md, padding: spacing.lg, gap: spacing.sm },
  row: {
    minHeight: 24,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
});
