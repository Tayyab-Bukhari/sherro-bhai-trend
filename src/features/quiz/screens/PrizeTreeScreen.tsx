import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  Icon,
  Pill,
  Screen,
  TopBar,
  type IconName,
  showDialog,
} from '@/components/ui';
import { cardEdge, radius, spacing, useTheme, type ThemeColors } from '@/theme';

import {
  formatMoney,
  JACKPOT_NAME,
  MILESTONES,
  PRIZE_LADDER,
  TOTAL_STAGES,
  walkAwayPrize,
} from '../engine/ladder';
import { clearedStages } from '../engine/quizEngine';
import { useQuizStore } from '../store/quizStore';

const sherro = require('../../../../assets/images/app/sherro-crown.png');

type RowLook = {
  icon: IconName;
  bg: keyof ThemeColors;
  fg: keyof ThemeColors;
};

function rowLook(stage: number, cleared: number): RowLook {
  if (stage === cleared) {
    return { icon: 'star', bg: 'secondary', fg: 'onSecondary' };
  }
  if (stage < cleared) {
    return {
      icon: 'check-circle',
      bg: 'successContainer',
      fg: 'onSuccessContainer',
    };
  }
  if (MILESTONES.includes(stage) || stage === TOTAL_STAGES) {
    return { icon: 'shield', bg: 'surfaceContainerHigh', fg: 'primary' };
  }
  return { icon: 'lock-row', bg: 'surfaceContainerLow', fg: 'onSurfaceMuted' };
}

export function PrizeTreeScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const game = useQuizStore();
  const cleared = game.questions.length ? clearedStages(game) : 0;
  const live = game.status === 'playing' || game.status === 'correct';
  const prize = walkAwayPrize(cleared);
  const canClaim = live && cleared > 0;
  const pad = (n: number) => String(n).padStart(2, '0');

  const claim = () =>
    showDialog(`Bank ${formatMoney(prize)}?`, 'This ends the current game.', [
      { text: 'Keep Playing', style: 'cancel' },
      {
        text: 'Claim',
        onPress: () => {
          game.walkAway();
          navigation.goBack();
        },
      },
    ]);

  let pitch = 'Clear a stage to have winnings you can claim.';
  if (canClaim) {
    pitch = `Walk away now to bank ${formatMoney(
      prize,
    )} into your Sherro Vault, or risk it for Stage ${pad(
      cleared + 1,
    )} (${formatMoney(PRIZE_LADDER[cleared])}).`;
  } else if (!live && game.status !== 'idle') {
    pitch = 'This game is over. Start a new one to climb again.';
  }

  return (
    <Screen
      testID="prize-tree-screen"
      header={
        <TopBar
          title="20-STAGE PRIZE TREE"
          subtitle="TRACK & CLAIM WINNINGS"
          onBack={() => navigation.goBack()}
          right={<Pill label={`STAGE ${pad(cleared)}/${TOTAL_STAGES}`} />}
        />
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.card,
          {
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.secondary,
          },
        ]}
      >
        <View style={styles.cardTop}>
          <View>
            <AppText variant="caption" color="secondary">
              LAST WINNING PRIZE READY
            </AppText>
            <AppText variant="monoLg">
              {formatMoney(canClaim ? prize : 0)}
            </AppText>
          </View>
          <Image
            source={sherro}
            accessibilityLabel="Sherro Bhai"
            style={[styles.portrait, { borderColor: colors.secondary }]}
          />
        </View>
        <AppText variant="bodySm" color="onSurfaceMuted">
          {pitch}
        </AppText>
        <AppButton
          testID="claim-last-button"
          label={`Claim Last Winning (${formatMoney(canClaim ? prize : 0)})`}
          variant="cta"
          icon="cash"
          iconPosition="left"
          disabled={!canClaim}
          onPress={claim}
        />
      </View>

      <View style={styles.ladder}>
        {PRIZE_LADDER.map((amount, i) => {
          const stage = i + 1;
          const look = rowLook(stage, cleared);
          return (
            <View
              key={stage}
              style={[
                styles.row,
                { backgroundColor: colors[look.bg] },
                stage === cleared && styles.current,
              ]}
            >
              <Icon name={look.icon} size={13} color={look.fg} />
              <AppText variant="monoSm" color={look.fg}>
                STAGE {pad(stage)}
              </AppText>
              <AppText
                variant="monoSm"
                color={look.fg}
                numberOfLines={1}
                adjustsFontSizeToFit
                style={styles.amount}
              >
                {stage === TOTAL_STAGES ? JACKPOT_NAME : formatMoney(amount)}
              </AppText>
            </View>
          );
        }).reverse()}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  portrait: {
    width: 56,
    height: 56,
    borderWidth: 2,
    borderRadius: radius.pill,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ladder: { gap: spacing.xs },
  row: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  current: { minHeight: 32 },
  amount: { flex: 1, textAlign: 'right' },
});
