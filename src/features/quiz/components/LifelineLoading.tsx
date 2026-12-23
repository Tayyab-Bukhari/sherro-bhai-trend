import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { lifelineGuide } from '../data/lifelines';
import type { Lifeline } from '../types';

const WORKING: Record<Lifeline, string> = {
  fiftyFifty: 'Removing two wrong answers...',
  advice: 'Calculating the odds...',
  call: 'Calling...',
  radar: 'Scanning for the trap...',
};

/** Shown while a lifeline is at work; the bar fills over `duration`. */
export function LifelineLoading({
  lifeline,
  duration,
}: {
  lifeline: Lifeline;
  duration: number;
}) {
  const { colors } = useTheme();
  const progress = useRef(new Animated.Value(0)).current;
  const name = lifelineGuide.find(l => l.id === lifeline)?.name;
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(duration / 1000));

  useEffect(() => {
    const id = setInterval(
      () => setSecondsLeft(left => Math.max(0, left - 1)),
      1000,
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: false, // width cannot run natively
    });
    animation.start();
    return () => animation.stop();
  }, [progress, duration]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      testID="lifeline-loading"
      accessibilityRole="progressbar"
      accessibilityLiveRegion="polite"
      style={[
        cardEdge(colors),
        styles.card,
        {
          backgroundColor: colors.surfaceContainer,
          borderColor: colors.secondary,
        },
      ]}
    >
      <View style={styles.top}>
        <AppText variant="labelSm" color="secondary">
          {name}
        </AppText>
        <AppText variant="monoLg" color="secondary">
          {secondsLeft}s
        </AppText>
      </View>
      <AppText variant="bodySm" color="onSurfaceMuted">
        {WORKING[lifeline]} The clock is paused.
      </AppText>
      <View
        style={[
          styles.track,
          { backgroundColor: colors.surfaceContainerHighest },
        ]}
      >
        <Animated.View
          style={[styles.bar, { width, backgroundColor: colors.secondary }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  track: { height: 8, borderRadius: radius.pill, overflow: 'hidden' },
  bar: { height: 8 },
});
