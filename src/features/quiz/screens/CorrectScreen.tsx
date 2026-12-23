import { StackActions, useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppText } from '@/components/ui';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { ResultLayout } from '../components/ResultLayout';
import { formatPrize, PRIZE_LADDER } from '../engine/ladder';
import { useQuizStore } from '../store/quizStore';

export function CorrectScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  // A snapshot: the store moves on while this screen is still fading out.
  const [{ questions, stageIndex, next }] = useState(useQuizStore.getState);
  const question = questions[stageIndex];
  if (!question) {
    return null;
  }

  const won = PRIZE_LADDER[stageIndex];
  const nextPrize = formatPrize(PRIZE_LADDER[stageIndex + 1]);
  const answer = `${'ABCD'[question.answerIndex]}: ${
    question.options[question.answerIndex]
  }`;
  const stage = (n: number) => String(n).padStart(2, '0');

  return (
    <ResultLayout
      testID="correct-screen"
      tone={{
        badge: 'SAHI JAWAB!',
        icon: 'check-circle',
        ring: 'success',
        fill: 'successContainer',
        onFill: 'onSuccessContainer',
      }}
      stageText={`STAGE ${stage(stageIndex + 1)} CLEARED`}
      chip={{
        label: `+${formatPrize(won)} WON`,
        bg: 'successContainer',
        fg: 'secondary',
      }}
      title="TADBAN TADBAN! RIGHT ANSWER!"
      line={`"${
        question.options[question.answerIndex]
      }" Sherro Bhai salutes your genius.`}
      actions={
        <>
          <AppButton
            testID="next-button"
            label={`Continue to Stage ${stage(stageIndex + 2)} (${nextPrize})`}
            variant="cta"
            icon="arrow-right"
            onPress={() => {
              next();
              navigation.goBack();
            }}
          />
          <AppButton
            testID="prize-tree-button"
            label="View Prize Tree & Claim"
            icon="wallet"
            iconPosition="left"
            onPress={() =>
              navigation.dispatch(StackActions.replace('PrizeTree'))
            }
          />
        </>
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.card,
          {
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.success,
          },
        ]}
      >
        <View style={styles.row}>
          <AppText variant="caption" color="success">
            LOCKED CORRECTLY
          </AppText>
          <AppText variant="monoSm" color="secondary">
            NEXT: {nextPrize}
          </AppText>
        </View>
        <AppText variant="cardTitle">{answer}</AppText>
        <View
          style={[styles.rule, { backgroundColor: colors.outlineVariant }]}
        />
        <View style={styles.row}>
          <AppText variant="bodySm" color="onSurfaceMuted">
            Current Vault Total
          </AppText>
          <AppText variant="monoLg" color="secondary">
            {formatPrize(won)}
          </AppText>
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
    borderWidth: 1,
    borderRadius: radius.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rule: { height: 1 },
});
