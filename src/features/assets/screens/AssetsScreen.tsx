import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  LoadState,
  Pill,
  Screen,
  TopBar,
  showDialog,
} from '@/components/ui';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { quizApi } from '@/services/api/quizApi';
import { useApi } from '@/services/api/useApi';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { FilterChips } from '@/features/dialogue/components/FilterChips';
import { AssetPicture } from '../components/AssetPicture';
import type { AssetCategory, LuxuryAsset } from '../data/assets';
import { assetImages } from '../data/images';

const FILTERS: { id: AssetCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cars', label: 'Cars' },
  { id: 'choppers', label: 'Choppers' },
  { id: 'jets', label: 'Jets' },
  { id: 'villas', label: 'Villas' },
];

export function AssetsScreen() {
  const { colors } = useTheme();
  const { data, failed, retry } = useApi(
    useCallback(() => quizApi.getLuxuryAssets(), []),
  );
  const { jackpotKeys, unlocked, unlock } = usePlayerStore();
  const [filter, setFilter] = useState<AssetCategory | 'all'>('all');

  const askUnlock = (asset: LuxuryAsset) => {
    if (jackpotKeys < 1) {
      showDialog(
        'No Jackpot Key',
        'Clear all 20 stages of the quiz to earn a key.',
      );
      return;
    }
    showDialog(`Unlock ${asset.shortName}?`, 'This uses 1 Jackpot Key.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Unlock', onPress: () => unlock(asset.id) },
    ]);
  };

  return (
    <Screen
      testID="assets-screen"
      edges={['top', 'left', 'right']}
      header={
        <TopBar
          title="SHERRO LUXURY ASSETS"
          subtitle="CARS • CHOPPERS • JETS • VILLAS"
          right={
            <Pill
              label={`${jackpotKeys} JACKPOT KEY${
                jackpotKeys === 1 ? '' : 'S'
              }`}
            />
          }
        />
      }
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
      >
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScrollView>

      {!data && <LoadState failed={failed} onRetry={retry} />}
      {data
        ?.filter(a => filter === 'all' || a.category === filter)
        .map(asset => {
          const open = unlocked.includes(asset.id);
          return (
            <View
              key={asset.id}
              style={[
                cardEdge(colors),
                styles.card,
                {
                  backgroundColor: colors.surfaceContainer,
                  borderColor: open ? colors.success : colors.outlineVariant,
                },
              ]}
            >
              <AssetPicture {...assetImages[asset.id]} label={asset.name} />
              <View style={styles.body}>
                <View style={styles.titleRow}>
                  <AppText variant="cardTitle" style={styles.title}>
                    {asset.name}
                  </AppText>
                  <Pill
                    label={open ? 'UNLOCKED' : 'JACKPOT LOCK'}
                    variant="caption"
                    background={
                      open ? 'successContainer' : 'surfaceContainerHigh'
                    }
                    color={open ? 'onSuccessContainer' : 'secondary'}
                  />
                </View>
                <AppText variant="bodySm" color="onSurfaceMuted">
                  {asset.description}
                </AppText>
                {!open && (
                  <AppButton
                    testID={`unlock-${asset.id}`}
                    label="Unlock with Jackpot Key"
                    variant="cta"
                    icon="lock"
                    iconPosition="left"
                    onPress={() => askUnlock(asset)}
                    style={styles.button}
                  />
                )}
              </View>
            </View>
          );
        })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexGrow: 0 },
  card: { borderWidth: 1, borderRadius: radius.md, overflow: 'hidden' },
  body: { padding: spacing.lg, gap: spacing.sm },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1 },
  button: { minHeight: 44 },
});
