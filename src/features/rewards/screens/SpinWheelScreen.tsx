import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  Icon,
  Pill,
  Screen,
  showDialog,
  TopBar,
} from '@/components/ui';
import { useRewardedAd } from '@/features/ads/components/useRewardedAd';
import { CharacterAvatar } from '@/features/dialogue/components/CharacterAvatar';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { pickSegment, REWARD_LINES, spinRotation, WHEEL } from '../engine/spin';

const wheel = require('../../../../assets/images/app/wheel.png');
const sherro = require('../../../../assets/images/app/sherro-crown.png');

export const SPIN_MS = 3200;

export function SpinWheelScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { ad, showAd } = useRewardedAd();
  const spinsLeft = usePlayerStore(s => s.spinsLeft);
  const lastReward = usePlayerStore(s => s.lastReward);
  const { refreshSpins, takeSpin, addSpin, grant } = usePlayerStore.getState();
  const [spinning, setSpinning] = useState(false);
  const degrees = useRef(0);
  const turn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    refreshSpins();
  }, [refreshSpins]);

  const spin = () => {
    if (spinning || !takeSpin()) {
      return;
    }
    setSpinning(true);
    const index = pickSegment();
    degrees.current = spinRotation(degrees.current, index);
    Animated.timing(turn, {
      toValue: degrees.current,
      duration: SPIN_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => setSpinning(false));
    // The spin is already used up, so the reward does not wait for the wheel.
    setTimeout(() => {
      const reward = WHEEL[index];
      grant(reward);
      showDialog(
        'YOU WON!',
        `${reward.label}\n\n"${REWARD_LINES[reward.kind]}"`,
        [{ text: 'Collect' }],
        sherro,
      );
    }, SPIN_MS);
  };

  const rotate = turn.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Screen
      testID="spin-screen"
      header={
        <TopBar
          title="SHERRO SPIN WHEEL"
          subtitle="DAILY BONUS REWARDS"
          onBack={() => navigation.goBack()}
          right={
            <Pill
              label={`${spinsLeft} SPIN${spinsLeft === 1 ? '' : 'S'} LEFT`}
            />
          }
        />
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.quote,
          { backgroundColor: colors.surfaceContainerLow },
        ]}
      >
        <CharacterAvatar speaker="sherro" size={48} borderWidth={2} />
        <AppText variant="bodySm" style={styles.fill}>
          "Ghumao chakka! Win extra lifelines, bonus cash, or double Aura!"
        </AppText>
      </View>

      <View style={styles.stage}>
        <View
          style={[
            styles.rim,
            {
              borderColor: colors.secondary,
              backgroundColor: colors.surfaceContainerLowest,
            },
          ]}
        >
          <Animated.Image
            source={wheel}
            style={[styles.wheel, { transform: [{ rotate }] }]}
          />
          <View
            style={[
              styles.hub,
              {
                backgroundColor: colors.surfaceContainerLowest,
                borderColor: colors.secondary,
              },
            ]}
          >
            <AppText variant="labelSm" color="secondary">
              GOP
            </AppText>
          </View>
        </View>
        <View style={[styles.pointer, { borderTopColor: colors.secondary }]} />
      </View>

      <View
        style={[
          cardEdge(colors),
          styles.reward,
          {
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.outlineVariant,
          },
        ]}
      >
        <View style={styles.fill}>
          <AppText variant="caption" color="secondary">
            LAST REWARD WON
          </AppText>
          <AppText testID="last-reward" variant="question">
            {lastReward}
          </AppText>
        </View>
        <Icon name="gift" size={20} color="secondary" />
      </View>

      <AppButton
        testID="spin-button"
        label={spinning ? 'Spinning...' : 'Spin the Wheel'}
        variant="cta"
        icon="dice"
        iconPosition="left"
        disabled={spinning || spinsLeft < 1}
        onPress={spin}
      />
      <AppButton
        testID="extra-spin"
        label="Watch Ad: +1 Extra Spin"
        variant="quiet"
        icon="play-circle"
        iconPosition="left"
        iconColor="secondary"
        disabled={spinning}
        onPress={() => showAd(addSpin)}
      />
      {ad}
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  quote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  stage: {
    flexGrow: 1,
    minHeight: 304,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rim: {
    width: 288,
    height: 288,
    borderWidth: 4,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wheel: { width: 280, height: 280 },
  hub: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderWidth: 4,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // A downward triangle, centred over the rim.
  pointer: {
    position: 'absolute',
    top: '50%',
    marginTop: -156,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  reward: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.md,
  },
});
