import { StackActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppText, Icon, showDialog } from '@/components/ui';
import { useRewardedAd } from '@/features/ads/components/useRewardedAd';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { ResultLayout } from '../components/ResultLayout';
import { formatMoney } from '../engine/ladder';
import { useQuizStore } from '../store/quizStore';

export function WrongScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { ad, showAd } = useRewardedAd();
  const [busy, setBusy] = useState(false);
  // A snapshot: a revive must not reveal the new answer while fading out.
  const [game] = useState(useQuizStore.getState);
  const { questions, stageIndex, selected, winnings, status } = game;
  const question = questions[stageIndex];
  if (!question) {
    return null;
  }

  const stage = String(stageIndex + 1).padStart(2, '0');
  const option = (i: number) => `${'ABCD'[i]}: ${question.options[i]}`;
  const timedOut = status === 'timeout';

  const revive = async () => {
    setBusy(true);
    if (await game.revive()) {
      navigation.goBack();
    } else {
      setBusy(false);
      showDialog('Network problem', 'Could not revive. Please try again.');
    }
  };

  return (
    <ResultLayout
      testID="wrong-screen"
      tone={{
        badge: timedOut ? 'TIME KHATAM' : 'GALAT JAWAB',
        icon: 'cancel-circle',
        ring: 'error',
        fill: 'errorContainer',
        onFill: 'onErrorContainer',
      }}
      stageText={`STAGE ${stage} LOST`}
      chip={{
        label: `SAFE HAVEN: ${formatMoney(winnings)}`,
        bg: 'errorContainer',
        fg: 'onSurfaceMuted',
      }}
      title={timedOut ? "OHO! TIME'S UP!" : 'OHO! WRONG BID!'}
      line={
        winnings > 0
          ? `"Chashma utar gaya bhai! Par tension mat lo, Safe Haven ${formatMoney(
              winnings,
            )} abhi bhi aapka hai."`
          : '"Chashma utar gaya bhai! Koi nahi, agli baar pakka."'
      }
      actions={
        <>
          {!game.revived && (
            <AppButton
              testID="revive-button"
              label={`Watch Ad: Revive at Stage ${stage}`}
              variant="cta"
              icon="play-circle"
              iconPosition="left"
              disabled={busy}
              onPress={() => showAd(revive)}
            />
          )}
          <AppButton
            testID="claim-button"
            label={
              winnings > 0
                ? `Claim Safe Haven (${formatMoney(winnings)})`
                : 'End Game'
            }
            disabled={busy}
            onPress={() => {
              game.claim();
              navigation.dispatch(StackActions.popTo('Main'));
            }}
          />
          {ad}
        </>
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.card,
          { backgroundColor: colors.surfaceContainer },
        ]}
      >
        {selected !== null && (
          <View
            style={[styles.row, { backgroundColor: colors.errorContainer }]}
          >
            <AppText
              variant="bodySm"
              color="onErrorContainer"
              style={styles.fill}
            >
              Your Pick: {option(selected)}
            </AppText>
            <Icon name="cross" size={9} color="onErrorContainer" />
          </View>
        )}
        <View
          style={[styles.row, { backgroundColor: colors.successContainer }]}
        >
          <AppText
            variant="bodySm"
            color="onSuccessContainer"
            style={styles.fill}
          >
            Right Answer: {option(question.answerIndex)}
          </AppText>
          <Icon name="check" size={11} color="onSuccessContainer" />
        </View>
      </View>
    </ResultLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.sm,
    padding: spacing.md,
    gap: spacing.sm,
    borderRadius: radius.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.sm / 2,
  },
  fill: { flex: 1 },
});
