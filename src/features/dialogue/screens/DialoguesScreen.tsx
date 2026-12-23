import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  Icon,
  IconButton,
  LoadState,
  Pill,
  Screen,
  TopBar,
  showDialog,
} from '@/components/ui';
import { formatMoney } from '@/features/quiz/engine/ladder';
import { AURA_TAP, usePlayerStore } from '@/features/player/store/playerStore';
import { quizApi } from '@/services/api/quizApi';
import { useApi } from '@/services/api/useApi';
import { voice } from '@/services/voice/voice';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { CharacterAvatar, speakerColor } from '../components/CharacterAvatar';
import { FilterChips } from '../components/FilterChips';
import { speakerNames, type Clip, type Speaker } from '../data/clips';

const FILTERS: { id: Speaker | 'all'; label: string }[] = [
  { id: 'all', label: 'All Legends' },
  { id: 'sherro', label: 'Sherro Bhai' },
  { id: 'bhabhi', label: 'Bhabhi Ji' },
  { id: 'kala', label: 'Kala Don' },
  { id: 'sheru', label: 'Chota Sheru' },
];

/** Where the sponsored card sits in the list. */
const AD_AFTER = 2;

const clock = (seconds: number) => `0:${String(seconds).padStart(2, '0')}`;

/** Plays a clip and counts down while it does. */
function useClipPlayer() {
  const markHeard = usePlayerStore(s => s.markHeard);
  const [playing, setPlaying] = useState<{
    id: string;
    left: number;
    /** The sound player says when it is done; otherwise the clock does. */
    audible: boolean;
  } | null>(null);
  // Ignores the "finished" signal of a clip that has since been replaced.
  const turn = useRef(0);

  const stop = useCallback(() => {
    turn.current += 1;
    voice.stop();
    setPlaying(null);
  }, []);

  // Leaving the tab cuts the sound.
  useFocusEffect(useCallback(() => stop, [stop]));

  useEffect(() => {
    if (!playing || (playing.audible && playing.left <= 1)) {
      return;
    }
    const timer = setTimeout(
      () =>
        setPlaying(
          playing.left > 1 ? { ...playing, left: playing.left - 1 } : null,
        ),
      1000,
    );
    return () => clearTimeout(timer);
  }, [playing]);

  const toggle = (clip: Clip) => {
    if (playing?.id === clip.id) {
      stop();
      return;
    }
    if (!usePlayerStore.getState().voiceSfx) {
      showDialog('Voice is off', 'Turn on Sherro Bhai Voice SFX in Profile.');
      return;
    }
    turn.current += 1;
    const mine = turn.current;
    const done = voice.play(clip.id);
    markHeard(clip.id);
    setPlaying({ id: clip.id, left: clip.seconds, audible: done !== null });
    done?.then(
      () => turn.current === mine && setPlaying(null),
      () => {
        if (turn.current === mine) {
          setPlaying(null);
          showDialog('No voice', 'This line could not be played.');
        }
      },
    );
  };

  return { playing, toggle };
}

function ClipCard({
  clip,
  left,
  onPlay,
}: {
  clip: Clip;
  /** Seconds remaining while playing. */
  left?: number;
  onPlay: () => void;
}) {
  const { colors } = useTheme();
  const favourite = usePlayerStore(s => s.favourites.includes(clip.id));
  const toggleFavourite = usePlayerStore(s => s.toggleFavourite);

  return (
    <View
      style={[
        cardEdge(colors),
        styles.card,
        { backgroundColor: colors.surfaceContainerLow },
      ]}
    >
      <View style={styles.row}>
        <CharacterAvatar speaker={clip.speaker} size={36} />
        <View style={styles.fill}>
          <AppText variant="cardTitle" color={speakerColor[clip.speaker]}>
            {speakerNames[clip.speaker]}
          </AppText>
          <AppText variant="caption" color="onSurfaceMuted">
            {clip.title}
          </AppText>
        </View>
        <AppText variant="mono" color="primary">
          {clock(clip.seconds)}
        </AppText>
      </View>
      <AppText variant="body">"{clip.quote}"</AppText>
      <AppText variant="bodySm" color="onSurfaceMuted">
        {clip.meaning}
      </AppText>
      <View style={[styles.row, styles.between]}>
        <Pressable
          testID={`play-${clip.id}`}
          accessibilityRole="button"
          onPress={onPlay}
          hitSlop={8}
          style={[styles.play, { backgroundColor: colors.primaryContainer }]}
        >
          <Icon name="volume" size={12} color="onPrimaryContainer" />
          <AppText variant="labelSm" color="onPrimaryContainer">
            {left === undefined ? 'Play Audio' : `Playing ${clock(left)}`}
          </AppText>
        </Pressable>
        <IconButton
          icon="heart"
          label={favourite ? 'Remove favourite' : 'Add favourite'}
          size={36}
          iconSize={13}
          color={favourite ? 'onSecondary' : 'onSurfaceMuted'}
          background={favourite ? 'secondary' : 'surfaceContainerHigh'}
          onPress={() => toggleFavourite(clip.id)}
        />
      </View>
    </View>
  );
}

function SponsorCard() {
  const { colors } = useTheme();
  const activateAdFree = usePlayerStore(s => s.activateAdFree);
  const offer = () =>
    showDialog(
      'Ad-Free VIP Pass (demo)',
      'Turns off banner ads in this demo. Nothing is charged.',
      [
        { text: 'Not Now', style: 'cancel' },
        { text: 'Turn Off Ads', onPress: activateAdFree },
      ],
    );
  return (
    <View
      style={[
        cardEdge(colors),
        styles.card,
        styles.row,
        styles.sponsor,
        {
          backgroundColor: colors.surfaceContainer,
          borderColor: colors.outlineVariant,
        },
      ]}
    >
      <View style={styles.fill}>
        <Pill
          label="SPONSORED AD"
          variant="caption"
          background="surfaceContainerHighest"
          color="onSurfaceMuted"
        />
        <AppText variant="cardTitle">Ad-Free VIP Pass</AppText>
        <AppText variant="bodySm" color="onSurfaceMuted">
          Double daily lifelines & zero banner ads.
        </AppText>
      </View>
      <AppButton
        label="Try Free"
        variant="tonal"
        onPress={offer}
        style={styles.tryFree}
      />
    </View>
  );
}

export function DialoguesScreen() {
  const { colors } = useTheme();
  const { data, failed, retry } = useApi(
    useCallback(() => quizApi.getClips(), []),
  );
  const aura = usePlayerStore(s => s.aura);
  const boostAura = usePlayerStore(s => s.boostAura);
  const adFree = usePlayerStore(s => s.adFree);
  const [filter, setFilter] = useState<Speaker | 'all'>('all');
  const { playing, toggle } = useClipPlayer();

  const visible = data?.filter(c => filter === 'all' || c.speaker === filter);

  return (
    <Screen
      testID="dialogues-screen"
      edges={['top', 'left', 'right']}
      header={
        <TopBar
          title="FAMOUS DIALOGUES & FUN"
          subtitle="CARTOON SOUNDBOARD"
          right={<Pill label={`${data?.length ?? 0} CLIPS`} />}
        />
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.card,
          styles.row,
          styles.sponsor,
          {
            backgroundColor: colors.surfaceContainer,
            borderColor: colors.outlineVariant,
          },
        ]}
      >
        <View style={styles.fill}>
          <AppText variant="caption" color="secondary">
            DAILY FUN • AURA BOOSTER
          </AppText>
          <View style={styles.row}>
            <AppText testID="aura" variant="monoLg">
              {formatMoney(aura).slice(1)}
            </AppText>
            <AppText variant="caption" color="success">
              GOP GOP LEVEL
            </AppText>
          </View>
        </View>
        <AppButton
          testID="aura-button"
          label={`Tap +${AURA_TAP}`}
          variant="cta"
          icon="bolt"
          iconPosition="left"
          onPress={boostAura}
          style={styles.tryFree}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
      >
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScrollView>

      {!visible && <LoadState failed={failed} onRetry={retry} />}
      {visible?.map((clip, index) => (
        <React.Fragment key={clip.id}>
          {index === AD_AFTER && !adFree && <SponsorCard />}
          <ClipCard
            clip={clip}
            left={playing?.id === clip.id ? playing.left : undefined}
            onPlay={() => toggle(clip)}
          />
        </React.Fragment>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.lg, gap: spacing.sm, borderRadius: radius.md },
  sponsor: { borderWidth: 1, gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  between: { justifyContent: 'space-between' },
  fill: { flex: 1, gap: 2 },
  play: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 28,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
  chips: { flexGrow: 0 },
  tryFree: { minHeight: 42, paddingHorizontal: spacing.lg },
});
