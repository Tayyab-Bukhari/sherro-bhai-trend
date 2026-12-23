import React, { useCallback, useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';

import { AppButton, AppText } from '@/components/ui';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { radius, spacing, useTheme } from '@/theme';

export const AD_SECONDS = 3;

/**
 * Simulated rewarded video. Render `ad` somewhere in the screen and call
 * `showAd(reward)`. Swap the modal for a real ad SDK later.
 */
export function useRewardedAd() {
  const { colors } = useTheme();
  const [reward, setReward] = useState<(() => void) | null>(null);
  const [left, setLeft] = useState(AD_SECONDS);
  const showing = reward !== null;

  useEffect(() => {
    if (!showing || left <= 0) {
      return;
    }
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [showing, left]);

  const showAd = useCallback((onReward: () => void) => {
    const { adFree, adSkips, consumeAdSkip } = usePlayerStore.getState();
    if (adFree) {
      onReward();
    } else if (adSkips > 0) {
      consumeAdSkip();
      onReward();
    } else {
      setLeft(AD_SECONDS);
      setReward(() => onReward);
    }
  }, []);

  const ad = (
    <Modal
      visible={showing}
      animationType="fade"
      onRequestClose={() => setReward(null)}
    >
      <View
        style={[
          styles.root,
          { backgroundColor: colors.surfaceContainerLowest },
        ]}
      >
        <View
          style={[styles.card, { backgroundColor: colors.surfaceContainer }]}
        >
          <AppText variant="caption" color="onSurfaceMuted" center>
            DEMO AD
          </AppText>
          <AppText variant="heading" color="secondary" center>
            SHERRO ROYAL MOTORS
          </AppText>
          <AppText variant="bodySm" center>
            Win a White Coupe.
          </AppText>
        </View>
        <AppButton
          testID="ad-reward"
          label={left > 0 ? `Reward in ${left}s` : 'Collect Reward'}
          variant="cta"
          disabled={left > 0}
          onPress={() => {
            reward?.();
            setReward(null);
          }}
        />
        <AppButton
          label="Close without reward"
          variant="ghost"
          onPress={() => setReward(null)}
        />
      </View>
    </Modal>
  );

  return { ad, showAd, showing };
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  card: {
    padding: spacing.xxl,
    gap: spacing.sm,
    borderRadius: radius.lg,
    marginBottom: spacing.xl,
  },
});
