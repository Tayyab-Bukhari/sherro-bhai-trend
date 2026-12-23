import {
  useIsFocused,
  useNavigation,
  usePreventRemove,
} from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  Icon,
  IconButton,
  LoadState,
  Pill,
  Screen,
  showDialog,
} from '@/components/ui';
import { useRewardedAd } from '@/features/ads/components/useRewardedAd';
import { useIsGuest } from '@/features/auth/store/sessionStore';
import { CharacterAvatar } from '@/features/dialogue/components/CharacterAvatar';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { LifelineBar } from '../components/LifelineBar';
import { LifelineLoading } from '../components/LifelineLoading';
import { OptionButton, type OptionState } from '../components/OptionButton';
import { lifelineGuide } from '../data/lifelines';
import { formatMoney, formatPrize, TOTAL_STAGES } from '../engine/ladder';
import { helpedOnQuestion } from '../engine/quizEngine';
import { LIFELINE_DELAY_MS, useQuizGame } from '../hooks/useQuizGame';
import { useQuizStore } from '../store/quizStore';
import type { GameStatus, Lifeline } from '../types';

const RESULT_ROUTE = {
  correct: 'Correct',
  won: 'Jackpot',
  wrong: 'Wrong',
  timeout: 'Wrong',
} as const;

/** A game is on: leaving now needs a yes from the player. */
const inPlay = (status: GameStatus) =>
  status === 'playing' || status === 'locked' || status === 'correct';

export const stageLabel = (stage: number) =>
  `STAGE ${String(stage).padStart(2, '0')}/${TOTAL_STAGES}`;

export function QuizScreen() {
  const navigation = useNavigation();
  const focused = useIsFocused();
  const { colors } = useTheme();
  const { ad, showAd, showing } = useRewardedAd();
  // Guests see this screen blurred behind a lock, so its clock must not run.
  const guest = useIsGuest();
  const game = useQuizGame({ paused: !focused || showing || guest });
  const recharges = usePlayerStore(s => s.recharges);
  const consumeRecharge = usePlayerStore(s => s.consumeRecharge);
  const { question, status, stageIndex } = game;

  // Covers the close button, Android back and the iOS swipe.
  usePreventRemove(!guest && inPlay(status), ({ data }) =>
    showDialog(
      'Exit the quiz?',
      'Your game is kept, and you can resume it from Home. The clock runs until you leave.',
      [
        { text: 'Keep Playing', style: 'cancel' },
        {
          text: 'Exit',
          onPress: () => {
            // Time may have run out while the warning was open.
            if (inPlay(useQuizStore.getState().status)) {
              navigation.dispatch(data.action);
            }
          },
        },
      ],
    ),
  );

  // Show each result once, even if the player comes back to this screen.
  const shown = useRef('');
  useEffect(() => {
    if (status === 'playing' || status === 'idle') {
      shown.current = '';
      return;
    }
    const key = `${status}-${stageIndex}`;
    if (focused && status in RESULT_ROUTE && shown.current !== key) {
      shown.current = key;
      navigation.navigate(RESULT_ROUTE[status as keyof typeof RESULT_ROUTE]);
    }
  }, [status, stageIndex, focused, navigation]);

  if (game.loading || !question) {
    return (
      <Screen testID="quiz-screen">
        <LoadState failed={!!game.error} onRetry={game.start} />
      </Screen>
    );
  }

  const playing = status === 'playing';
  // Nothing can be answered while a lifeline is at work.
  const busy = game.pending !== null;
  const revealed = !playing && status !== 'locked' && status !== 'walked';

  const optionState = (index: number): OptionState => {
    if (revealed && index === question.answerIndex) {
      return 'correct';
    }
    if (game.hidden.includes(index)) {
      return 'hidden';
    }
    if (game.selected === index) {
      return revealed ? 'wrong' : 'selected';
    }
    return 'idle';
  };

  const recharge = () => {
    if (recharges > 0) {
      consumeRecharge();
      game.rechargeLifeline();
    } else {
      showAd(game.rechargeLifeline);
    }
  };

  // A second lifeline on the same question has to be confirmed.
  const askLifeline = (lifeline: Lifeline) => {
    if (!helpedOnQuestion(game)) {
      game.applyLifeline(lifeline);
      return;
    }
    const { name } = lifelineGuide.find(l => l.id === lifeline)!;
    showDialog(
      'Use another lifeline?',
      `You already used a lifeline on this question. Use ${name} too? The clock is still running.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Use It', onPress: () => game.applyLifeline(lifeline) },
      ],
    );
  };

  const openTree = () => navigation.navigate('PrizeTree');

  const header = (
    <View
      style={[
        styles.header,
        {
          backgroundColor: colors.surfaceContainerLowest,
          borderColor: colors.surfaceContainerHighest,
        },
      ]}
    >
      <IconButton
        testID="quiz-close"
        icon="close"
        label="Close quiz"
        size={40}
        iconSize={13}
        onPress={() => navigation.goBack()}
      />
      <Pill label={stageLabel(stageIndex + 1)} />
      <AppText variant="monoLg" style={styles.prize}>
        {formatPrize(game.prize)}
      </AppText>
      <Pill
        testID="tree-button"
        label={`${TOTAL_STAGES} Stages`}
        icon="stages"
        variant="caption"
        background="surfaceContainerHigh"
        color="primary"
        onPress={openTree}
      />
    </View>
  );

  return (
    <Screen testID="quiz-screen" header={header}>
      <View
        style={[
          cardEdge(colors),
          styles.host,
          { backgroundColor: colors.surfaceContainerLow },
        ]}
      >
        <View>
          <CharacterAvatar speaker="sherro" size={64} borderWidth={2} />
          <View
            style={[styles.timer, { backgroundColor: colors.primaryContainer }]}
          >
            <AppText
              variant="monoSm"
              color="onPrimaryContainer"
              accessibilityLabel={`${game.secondsLeft} seconds left`}
            >
              {game.secondsLeft}s
            </AppText>
          </View>
        </View>
        <View style={styles.fill}>
          <View style={styles.hostTop}>
            <AppText variant="headingSm" color="secondary">
              SHERRO BHAI
            </AppText>
            <AppText variant="mono" color="onSurfaceMuted">
              GOAL: GOP GOP $1T+
            </AppText>
          </View>
          <AppText variant="bodySm">"{game.dialogue.text}"</AppText>
        </View>
      </View>

      <LifelineBar
        used={game.usedLifelines}
        disabled={!playing || busy}
        onUse={askLifeline}
      />

      {game.pending && (
        <LifelineLoading
          lifeline={game.pending}
          duration={LIFELINE_DELAY_MS[game.pending]}
        />
      )}

      <View
        style={[
          cardEdge(colors),
          styles.question,
          {
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.outlineVariant,
          },
        ]}
      >
        <View style={styles.hostTop}>
          <AppText variant="caption" color="secondary" style={styles.fill}>
            SHERRO BHAI ASKS • {question.category ?? 'GENERAL KNOWLEDGE'} •{' '}
            {formatPrize(game.prize)} QUESTION
          </AppText>
          <Icon name="verified" size={14} color="primary" />
        </View>
        <AppText variant="question">{question.text}</AppText>
      </View>

      <View style={styles.options}>
        {question.options.map((option, index) => (
          <OptionButton
            key={`${question.id}-${index}`}
            testID={`option-${index}`}
            letter={'ABCD'[index]}
            label={option}
            state={optionState(index)}
            percent={game.poll?.[index]}
            trap={game.trap === index}
            disabled={!playing || busy}
            onPress={() => game.select(index)}
          />
        ))}
      </View>

      {playing || status === 'locked' ? (
        <>
          <AppButton
            testID="lock-button"
            label="Lock Answer"
            variant="cta"
            icon="lock"
            disabled={!playing || busy || game.selected === null}
            onPress={game.lock}
          />
          <AppButton
            testID="recharge-button"
            label={
              recharges > 0
                ? `Use Lifeline Recharge (${recharges})`
                : 'Watch Ad: Recharge Lifeline'
            }
            variant="quiet"
            icon="play-circle"
            iconPosition="left"
            iconColor="secondary"
            disabled={!playing || busy || game.usedLifelines.length === 0}
            onPress={recharge}
          />
        </>
      ) : null}

      {status === 'correct' && (
        <AppButton
          testID="continue-button"
          label={`Continue to Stage ${stageIndex + 2}`}
          variant="cta"
          icon="arrow-right"
          onPress={game.next}
        />
      )}
      {game.isOver && (
        <View style={styles.options}>
          <AppText variant="cardTitle" center>
            Game over: {formatMoney(game.winnings)}
          </AppText>
          <AppButton
            testID="play-again"
            label="Play Again"
            variant="cta"
            onPress={game.start}
          />
        </View>
      )}
      {ad}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  prize: { flex: 1 },
  fill: { flex: 1 },
  host: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  hostTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  timer: {
    position: 'absolute',
    right: -spacing.xs,
    bottom: -spacing.xs,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.pill,
  },
  question: {
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  options: { gap: spacing.sm },
});
