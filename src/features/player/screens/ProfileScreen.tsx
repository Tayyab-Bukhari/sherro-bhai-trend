import { CommonActions, useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import {
  AppButton,
  AppText,
  IconButton,
  LinkRow,
  Pill,
  Screen,
  showDialog,
  TopBar,
} from '@/components/ui';
import {
  useIsGuest,
  useProfileEdits,
  useSessionStore,
} from '@/features/auth/store/sessionStore';
import { LifelineBar } from '@/features/quiz/components/LifelineBar';
import { lifelineGuide } from '@/features/quiz/data/lifelines';
import { formatMoney, walkAwayPrize } from '@/features/quiz/engine/ladder';
import { clearedStages } from '@/features/quiz/engine/quizEngine';
import { useQuizStore } from '@/features/quiz/store/quizStore';
import type { Lifeline } from '@/features/quiz/types';
import { quizApi } from '@/services/api/quizApi';
import { useApi } from '@/services/api/useApi';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { PlayerAvatar } from '../components/PlayerAvatar';
import { guestProfile } from '../data/profile';
import { today, usePlayerStore } from '../store/playerStore';
import { FREE_SPINS_PER_DAY } from '@/features/rewards/engine/spin';

const introduce = (id: Lifeline) => {
  const { name, detail, badge } = lifelineGuide.find(l => l.id === id)!;
  showDialog(
    name,
    `${detail} Use it once per game on the quiz screen.`,
    [{ text: 'Got it' }],
    'image' in badge ? badge.image : undefined,
  );
};

export function ProfileScreen() {
  const guest = useIsGuest();
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { data: member } = useApi(useCallback(() => quizApi.getProfile(), []));
  const profile = guest ? guestProfile : member;
  const player = usePlayerStore();
  const saved = useProfileEdits();
  const accountId = useSessionStore(s => s.accountId);
  const logout = useSessionStore(s => s.logout);

  const askLogout = () =>
    showDialog(
      'Log out?',
      'Your progress is saved on this phone. A game in progress will end.',
      [
        { text: 'Stay', style: 'cancel' },
        {
          text: 'Log Out',
          onPress: () => {
            logout();
            navigation.dispatch(
              CommonActions.reset({ index: 0, routes: [{ name: 'SignIn' }] }),
            );
          },
        },
      ],
    );
  const claimable = useQuizStore(s =>
    s.questions.length && (s.status === 'playing' || s.status === 'correct')
      ? walkAwayPrize(clearedStages(s))
      : 0,
  );
  const spins =
    player.spinDay === today() ? player.spinsLeft : FREE_SPINS_PER_DAY;

  const switches = [
    { key: 'voiceSfx', label: 'Sherro Bhai Voice SFX' },
    { key: 'crowdAudio', label: 'Studio Crowd Audio' },
  ] as const;

  return (
    <Screen
      testID="profile-screen"
      edges={['top', 'left', 'right']}
      header={
        <TopBar
          title={guest ? 'GUEST PROFILE' : 'CHALLENGER PROFILE'}
          right={<Pill label="VIP LVL 12" />}
        />
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.id,
          {
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.outlineVariant,
          },
        ]}
      >
        <PlayerAvatar avatar={guest ? undefined : saved?.avatar} size={64} />
        <View style={styles.fill}>
          <AppText variant="cardTitle">
            {saved?.name && !guest ? saved.name : profile?.name ?? ' '}
          </AppText>
          <AppText variant="bodySm" color="secondary">
            {saved?.title && !guest ? saved.title : profile?.title} • Streak:{' '}
            {player.streak} Wins
          </AppText>
          <AppText variant="mono" color="onSurfaceMuted">
            ID: {profile?.id}
          </AppText>
          <AppText variant="bodySm" color="onSurfaceMuted" numberOfLines={1}>
            {guest ? 'Guest mode' : accountId}
          </AppText>
        </View>
        {!guest && (
          <IconButton
            testID="edit-profile"
            icon="pencil"
            label="Edit profile"
            size={36}
            color="secondary"
            onPress={() => navigation.navigate('EditProfile')}
          />
        )}
      </View>

      <AppText variant="labelSm" accessibilityRole="header">
        SHERRO FAMILY LIFELINES
      </AppText>
      <LifelineBar used={[]} disabled={false} onUse={introduce} />

      <View style={styles.tiles}>
        <LinkRow
          tile
          testID="profile-tree"
          icon="tree"
          iconColor="secondary"
          title="Prize Tree"
          detail={`Claim ${formatMoney(claimable)}`}
          onPress={() => navigation.navigate('PrizeTree')}
        />
        <LinkRow
          tile
          testID="profile-spin"
          icon="dice"
          iconColor="primary"
          title="Daily Spin Wheel"
          detail={`${spins} free spin${spins === 1 ? '' : 's'}`}
          onPress={() => navigation.navigate('SpinWheel')}
        />
      </View>

      <View
        style={[
          cardEdge(colors),
          styles.switches,
          { backgroundColor: colors.surfaceContainerLow },
        ]}
      >
        {switches.map(({ key, label }) => (
          <View key={key} style={styles.switchRow}>
            <AppText variant="bodySm">{label}</AppText>
            <Switch
              accessibilityLabel={label}
              value={player[key]}
              onValueChange={() => player.toggle(key)}
              trackColor={{
                true: colors.secondary,
                false: colors.surfaceContainerHighest,
              }}
              thumbColor={player[key] ? colors.onSecondary : colors.outline}
            />
          </View>
        ))}
      </View>

      <LinkRow
        testID="themes-button"
        icon="stages"
        iconColor="primary"
        title="App Theme"
        detail="Change the colours"
        onPress={() => navigation.navigate('Settings')}
      />
      {guest ? (
        <AppButton
          testID="guest-signin"
          label="Log In"
          variant="cta"
          onPress={() => navigation.navigate('SignIn')}
        />
      ) : (
        <AppButton
          testID="logout-button"
          label="Log Out"
          variant="tonal"
          onPress={askLogout}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, gap: 2 },
  id: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  tiles: { flexDirection: 'row', gap: spacing.sm },
  switches: { padding: spacing.lg, gap: spacing.sm, borderRadius: radius.md },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
