import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { RootStackParamList } from '@/app/navigation/types';
import {
  AppButton,
  AppText,
  Icon,
  Screen,
  TopCroppedImage,
} from '@/components/ui';
import { useSessionStore } from '@/features/auth/store/sessionStore';
import { TOTAL_STAGES } from '@/features/quiz/engine/ladder';
import { useSettingsStore } from '@/features/settings/store/settingsStore';
import { radius, spacing, useTheme } from '@/theme';

const host = require('../../../../assets/images/app/sherro-host.png');

const STEP_MS = 120;
const STEP_PERCENT = 10;

function useIntroProgress() {
  const [percent, setPercent] = useState(0);
  const done = percent >= 100;
  useEffect(() => {
    if (done) {
      return;
    }
    const timer = setInterval(
      () => setPercent(p => Math.min(p + STEP_PERCENT, 100)),
      STEP_MS,
    );
    return () => clearInterval(timer);
  }, [done]);
  return { percent, done };
}

export function SplashScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Splash'>) {
  const { colors } = useTheme();
  const { percent, done } = useIntroProgress();
  const hasOnboarded = useSettingsStore(s => s.hasOnboarded);

  const signedIn = useSessionStore(s => s.mode !== 'none');

  const enter = () => {
    if (signedIn) {
      navigation.replace('Main');
    } else if (hasOnboarded) {
      navigation.replace('SignIn');
    } else {
      navigation.replace('Onboarding', { page: 0 });
    }
  };

  return (
    <Screen testID="splash-screen" background="surfaceContainerLowest">
      <View style={styles.header}>
        <View
          style={[styles.season, { backgroundColor: colors.surfaceContainer }]}
        >
          <Icon name="sparkle" size={13} color="secondary" />
          <AppText variant="caption" color="secondary">
            SEASON 1 • LIVE STUDIO
          </AppText>
        </View>
        <AppText variant="monoSm" color="primary">
          {TOTAL_STAGES} STAGES
        </AppText>
      </View>

      <View style={styles.hero}>
        <View
          style={[styles.halo, { backgroundColor: colors.primaryContainer }]}
        >
          <View style={[styles.ring, { borderColor: colors.secondary }]}>
            <TopCroppedImage
              source={host}
              aspectRatio={225 / 400}
              style={styles.portrait}
            />
          </View>
        </View>
        <View style={[styles.badge, { backgroundColor: colors.secondary }]}>
          <AppText variant="monoSm" color="onSecondary">
            HOST: SHERRO BHAI
          </AppText>
        </View>
        <AppText
          variant="displayMd"
          color="secondary"
          center
          style={styles.title}
        >
          GOP GOP MILINARE
        </AppText>
        <AppText variant="cardTitle" center>
          "Sher shor nahi karta, bas aata hai."
        </AppText>
        <AppText
          variant="bodySm"
          color="onSurfaceMuted"
          center
          style={styles.blurb}
        >
          Answer 20 high-stakes questions to win the{'\n'}Gop Gop Million
          Billion Trillion Dollar crown.
        </AppText>
      </View>

      <View style={styles.footer}>
        <View style={styles.progressLabels}>
          <AppText variant="caption" color="onSurfaceMuted">
            PREPARING HOT SEAT...
          </AppText>
          <AppText variant="monoSm" color="secondary">
            {percent}%
          </AppText>
        </View>
        <View
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: percent }}
          style={[
            styles.track,
            { backgroundColor: colors.surfaceContainerHigh },
          ]}
        >
          <View
            style={[
              styles.bar,
              { width: `${percent}%`, backgroundColor: colors.secondary },
            ]}
          />
        </View>
        <AppButton
          testID="enter-button"
          label="Enter Studio"
          variant="cta"
          icon="arrow-right"
          disabled={!done}
          onPress={enter}
          style={styles.enter}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  season: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  halo: {
    width: 224,
    height: 224,
    borderRadius: radius.pill,
    padding: spacing.xs,
  },
  ring: {
    width: 216,
    height: 216,
    borderWidth: 4,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  portrait: { width: 208, height: 208 },
  badge: {
    marginTop: -spacing.lg,
    height: 24,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    justifyContent: 'center',
  },
  title: { marginTop: spacing.xl, marginBottom: spacing.xs },
  blurb: { marginTop: spacing.sm },
  footer: { gap: spacing.sm, paddingBottom: spacing.sm },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { height: 8, borderRadius: radius.pill, overflow: 'hidden' },
  bar: { height: 8, borderRadius: radius.pill },
  enter: { marginTop: spacing.sm },
});
