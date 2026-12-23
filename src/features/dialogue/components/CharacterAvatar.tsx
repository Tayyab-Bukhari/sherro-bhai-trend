import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { radius, useTheme, type ThemeColors } from '@/theme';

import type { Speaker } from '../data/clips';

const portraits: Partial<Record<Speaker, number>> = {
  sherro: require('../../../../assets/images/app/sherro-host.png'),
  bhabhi: require('../../../../assets/images/app/bhabhi-ji.jpg'),
  kala: require('../../../../assets/images/app/kala-don.jpg'),
  sheru: require('../../../../assets/images/app/chota-sheru.jpg'),
};

export const speakerColor: Record<Speaker, keyof ThemeColors> = {
  sherro: 'secondary',
  bhabhi: 'secondary',
  kala: 'primary',
  sheru: 'secondary',
};

type Props = {
  speaker: Speaker;
  size: number;
  borderColor?: keyof ThemeColors;
  borderWidth?: number;
};

/** Round portrait, cropped from the top. An empty ring if there is no art. */
export function CharacterAvatar({
  speaker,
  size,
  borderColor = speakerColor[speaker],
  borderWidth = 1,
}: Props) {
  const { colors } = useTheme();
  const portrait = portraits[speaker];
  const tall = speaker === 'sherro';
  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderWidth,
          borderColor: colors[borderColor],
        },
      ]}
    >
      {portrait && (
        <Image
          source={portrait}
          style={[styles.fill, tall && { height: size * (400 / 225) }]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  ring: { borderRadius: radius.pill, overflow: 'hidden' },
});
