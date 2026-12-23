import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  Icon,
  LinkRow,
  Pill,
  Screen,
  StatCard,
  TopBar,
} from '@/components/ui';
import {
  useIsGuest,
  useProfileEdits,
} from '@/features/auth/store/sessionStore';
import { CharacterAvatar } from '@/features/dialogue/components/CharacterAvatar';
import { PlayerAvatar } from '@/features/player/components/PlayerAvatar';
import { guestProfile } from '@/features/player/data/profile';
import { today, usePlayerStore } from '@/features/player/store/playerStore';
import {
  formatMoney,
  formatPrize,
  PRIZE_LADDER,
  TOTAL_STAGES,
  walkAwayPrize,
} from '@/features/quiz/engine/ladder';
import { clearedStages } from '@/features/quiz/engine/quizEngine';
import { useQuizStore } from '@/features/quiz/store/quizStore';
import { FREE_SPINS_PER_DAY } from '@/features/rewards/engine/spin';
import { quizApi } from '@/services/api/quizApi';
import { useApi } from '@/services/api/useApi';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { ACHIEVEMENTS } from '../data/achievements';

const OVER = ['wrong', 'timeout', 'walked', 'won'];

/**
 * The dashboard: what you have won from Sherro Bhai, and the way into his
 * questions.
 */
export function HomeScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const guest = useIsGuest();
  const { data: member } = useApi(useCallback(() => quizApi.getProfile(), []));
  const saved = useProfileEdits();
  const player = usePlayerStore();
  const game = useQuizStore();

  const name = guest ? guestProfile.name : saved?.name || member?.name;
  const title = guest ? guestProfile.title : saved?.title || member?.title;

  const inGame =
    game.questions.length > 0 &&
    ['playing', 'locked', 'correct'].includes(game.status);
  const cleared = inGame ? clearedStages(game) : 0;
  const stage = inGame ? game.stageIndex + 1 : 1;
  const banked = walkAwayPrize(cleared);
  const spins =
    player.spinDay === today() ? player.spinsLeft : FREE_SPINS_PER_DAY;

  const play = () => {
    // A finished game makes way for a new one.
    if (OVER.includes(game.status)) {
      game.start();
    }
    navigation.navigate('Quiz');
  };

  const card = {
    ...cardEdge(colors),
    backgroundColor: colors.surfaceContainer,
    borderColor: colors.outlineVariant,
  };

  return (
    <Screen
      testID="home-screen"
      edges={['top', 'left', 'right']}
      header={
        <TopBar
          title="GOP GOP MILINARE"
          subtitle="YOUR DASHBOARD"
          right={<Pill label={`${player.streak} WIN STREAK`} />}
        />
      }
    >
      <View style={[styles.card, styles.row, card]}>
        <PlayerAvatar avatar={guest ? undefined : saved?.avatar} size={56} />
        <View style={styles.fill}>
          <AppText variant="cardTitle">{name ?? ' '}</AppText>
          <AppText variant="bodySm" color="secondary">
            {title}
          </AppText>
        </View>
      </View>

      <View style={[styles.card, card, { borderColor: colors.secondary }]}>
        <View style={styles.row}>
          <CharacterAvatar speaker="sherro" size={64} borderWidth={2} />
          <View style={styles.fill}>
            <AppText variant="headingSm" color="secondary">
              SHERRO BHAI
            </AppText>
            <AppText variant="bodySm">
              "Mere sawalon ke jawab do, aur mera paisa le jao!"
            </AppText>
          </View>
        </View>
        <AppText variant="caption" color="secondary">
          {inGame ? 'CURRENT WINNING PRIZE' : 'NEXT PRIZE TO WIN'}
        </AppText>
        <AppText variant="heading" color="secondary">
          {inGame ? formatMoney(banked) : formatPrize(PRIZE_LADDER[0])}
        </AppText>
        <AppText variant="bodySm" color="onSurfaceMuted">
          Stage {stage} of {TOTAL_STAGES} • Playing for{' '}
          {formatPrize(PRIZE_LADDER[stage - 1])} • Streak {player.streak} wins
        </AppText>
        <AppButton
          testID="start-quiz"
          label={inGame ? 'Resume Quiz' : 'Start Quiz'}
          variant="cta"
          icon="arrow-right"
          onPress={play}
        />
      </View>

      <View style={styles.grid}>
        <StatCard
          label="WON FROM SHERRO"
          value={formatMoney(player.totalWinnings)}
          color="secondary"
        />
        <StatCard
          label="HIGHEST STAGE"
          value={`STAGE ${player.highestStage}/${TOTAL_STAGES}`}
          color="primary"
        />
        <StatCard
          label="AURA POINTS"
          value={formatMoney(player.aura).slice(1)}
          color="success"
        />
        <StatCard label="JACKPOT KEYS" value={String(player.jackpotKeys)} />
      </View>

      <AppText variant="headingSm" accessibilityRole="header">
        ACHIEVEMENTS
      </AppText>
      <View style={[styles.card, card]}>
        {ACHIEVEMENTS.map(({ id, title: label, icon, goal, progress }) => {
          const value = Math.min(progress(player), goal);
          const done = value >= goal;
          return (
            <View key={id} style={styles.row}>
              <Icon
                name={done ? 'check-circle' : icon}
                size={16}
                color={done ? 'success' : 'onSurfaceMuted'}
              />
              <View style={styles.fill}>
                <AppText variant="bodySm">{label}</AppText>
                <View
                  style={[
                    styles.track,
                    { backgroundColor: colors.surfaceContainerHighest },
                  ]}
                >
                  <View
                    style={[
                      styles.bar,
                      {
                        width: `${(value / goal) * 100}%`,
                        backgroundColor: done
                          ? colors.success
                          : colors.secondary,
                      },
                    ]}
                  />
                </View>
              </View>
              <AppText variant="monoSm" color="onSurfaceMuted">
                {done ? 'DONE' : `${value}/${goal}`}
              </AppText>
            </View>
          );
        })}
      </View>

      <AppText variant="headingSm" accessibilityRole="header">
        REWARDS
      </AppText>
      <View style={[styles.card, card]}>
        <View style={styles.row}>
          <Icon name="gift" size={20} color="secondary" />
          <View style={styles.fill}>
            <AppText variant="caption" color="secondary">
              LAST REWARD WON
            </AppText>
            <AppText variant="labelSm">{player.lastReward}</AppText>
          </View>
        </View>
        <AppText variant="bodySm" color="onSurfaceMuted">
          Lifeline recharges: {player.recharges} • Ad skips: {player.adSkips}
        </AppText>
      </View>
      <LinkRow
        testID="home-spin"
        icon="dice"
        iconColor="primary"
        title="Daily Spin Wheel"
        detail={`${spins} free spin${spins === 1 ? '' : 's'} ready`}
        onPress={() => navigation.navigate('SpinWheel')}
      />
      <LinkRow
        testID="home-tree"
        icon="tree"
        iconColor="secondary"
        title="Prize Tree"
        detail={`Track all ${TOTAL_STAGES} stages and claim winnings`}
        onPress={() => navigation.navigate('PrizeTree')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, gap: spacing.xs },
  card: {
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  track: { height: 4, borderRadius: radius.pill, overflow: 'hidden' },
  bar: { height: 4 },
});
