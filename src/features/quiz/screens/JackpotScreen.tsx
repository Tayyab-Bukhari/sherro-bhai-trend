import { StackActions, useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  LoadState,
  Pill,
  Screen,
  TopCroppedImage,
} from '@/components/ui';
import type { AssetId } from '@/features/assets/data/assets';
import { assetImages } from '@/features/assets/data/images';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { quizApi } from '@/services/api/quizApi';
import { useApi } from '@/services/api/useApi';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { JACKPOT_NAME, TOTAL_STAGES } from '../engine/ladder';

/** The order the choices are shown in the design. */
const ORDER: AssetId[] = ['car', 'chopper', 'jet', 'villa'];

export function JackpotScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { data, failed, retry } = useApi(
    useCallback(() => quizApi.getLuxuryAssets(), []),
  );
  const { jackpotKeys, unlocked, unlock } = usePlayerStore();
  const [picked, setPicked] = useState<AssetId>('car');

  const assets =
    data &&
    ORDER.map(id => data.find(a => a.id === id)).filter(a => a !== undefined);
  const choice = assets?.find(a => a.id === picked);
  const owned = unlocked.includes(picked);

  return (
    <Screen testID="jackpot-screen">
      <View style={styles.header}>
        <Pill label={`STAGE ${TOTAL_STAGES}/${TOTAL_STAGES}`} />
        <Pill
          label={jackpotKeys > 0 ? 'JACKPOT KEY EARNED' : 'KEY USED'}
          icon="tab-quiz"
          variant="caption"
          background="successContainer"
          color="onSuccessContainer"
        />
      </View>

      <View style={styles.body}>
        <View
          style={[
            cardEdge(colors),
            styles.hero,
            {
              backgroundColor: colors.surfaceContainer,
              borderColor: colors.secondary,
            },
          ]}
        >
          <TopCroppedImage
            source={assetImages.villa.source}
            aspectRatio={assetImages.villa.aspectRatio}
            style={styles.heroImage}
          />
          <View style={styles.heroText}>
            <AppText variant="caption" color="secondary" center>
              {JACKPOT_NAME.toUpperCase()}
            </AppText>
            <AppText variant="heading" color="secondary" center>
              PICK YOUR LUXURY ASSET
            </AppText>
            <AppText variant="bodySm" color="onSurfaceMuted" center>
              Choose any ONE Sherro Bhai luxury asset to unlock permanently in
              your Assets Vault.
            </AppText>
          </View>
        </View>

        {assets ? (
          <View style={styles.grid}>
            {assets.map(asset => (
              <Pressable
                key={asset.id}
                testID={`pick-${asset.id}`}
                accessibilityRole="radio"
                accessibilityState={{ selected: asset.id === picked }}
                onPress={() => setPicked(asset.id)}
                style={[
                  cardEdge(colors),
                  styles.option,
                  {
                    backgroundColor: colors.surfaceContainer,
                    borderColor:
                      asset.id === picked
                        ? colors.secondary
                        : colors.outlineVariant,
                  },
                ]}
              >
                <Image
                  source={assetImages[asset.id].source}
                  style={styles.thumb}
                />
                <AppText variant="labelSm" numberOfLines={1}>
                  {asset.shortName}
                </AppText>
                <AppText
                  variant="caption"
                  color={asset.id === picked ? 'secondary' : 'onSurfaceMuted'}
                >
                  {unlocked.includes(asset.id) ? 'Unlocked' : asset.kind}
                </AppText>
              </Pressable>
            ))}
          </View>
        ) : (
          <LoadState failed={failed} onRetry={retry} />
        )}
      </View>

      <View style={styles.actions}>
        <AppButton
          testID="unlock-button"
          label={
            owned
              ? 'Already Unlocked'
              : `Unlock ${choice?.shortName ?? 'Asset'}`
          }
          variant="cta"
          icon="tab-assets"
          iconPosition="left"
          disabled={!choice || owned || jackpotKeys < 1}
          onPress={() => unlock(picked)}
        />
        <AppButton
          testID="vault-button"
          label="Open Luxury Assets Vault"
          onPress={() =>
            navigation.dispatch(
              StackActions.popTo('Main', { screen: 'Assets' }),
            )
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  body: { flex: 1, justifyContent: 'center', gap: spacing.lg },
  hero: { borderWidth: 1, borderRadius: radius.md, overflow: 'hidden' },
  heroImage: { height: 144 },
  heroText: { padding: spacing.lg, gap: spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: {
    flexGrow: 1,
    flexBasis: '45%',
    padding: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.md,
  },
  thumb: {
    width: '100%',
    height: 80,
    borderRadius: radius.sm / 2,
    marginBottom: spacing.xs,
  },
  actions: { gap: spacing.sm },
});
