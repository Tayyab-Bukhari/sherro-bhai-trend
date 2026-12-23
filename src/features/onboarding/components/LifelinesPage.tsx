import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText, Icon } from '@/components/ui';
import { lifelineGuide, type Badge } from '@/features/quiz/data/lifelines';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { PageCopy } from './PageCopy';

function LifelineBadge({ badge }: { badge: Badge }) {
  const { colors } = useTheme();
  if ('image' in badge) {
    return (
      <Image
        source={badge.image}
        style={[
          styles.badge,
          styles.portrait,
          { borderColor: colors[badge.border] },
        ]}
      />
    );
  }
  return (
    <View style={[styles.badge, { backgroundColor: colors[badge.bg] }]}>
      <Icon name={badge.icon} size={17} color={badge.fg} />
    </View>
  );
}

export function LifelinesPage() {
  const { colors } = useTheme();
  return (
    <>
      <PageCopy
        title="4 SHERRO FAMILY LIFELINES"
        body="Each lifeline is usable once per game — backed by AI and Sherro Bhai's crew."
      />
      <View style={styles.list}>
        {lifelineGuide.map(({ name, detail, badge }) => (
          <View
            key={name}
            style={[
              cardEdge(colors),
              styles.card,
              { backgroundColor: colors.surfaceContainer },
            ]}
          >
            <LifelineBadge badge={badge} />
            <View style={styles.text}>
              <AppText variant="cardTitle" color="secondary">
                {name}
              </AppText>
              <AppText variant="bodySm" color="onSurfaceMuted">
                {detail}
              </AppText>
            </View>
          </View>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.md,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  portrait: { borderWidth: 1 },
  text: { flex: 1 },
});
