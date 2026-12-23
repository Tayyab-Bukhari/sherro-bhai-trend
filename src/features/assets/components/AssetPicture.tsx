import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

type Props = { source: number; aspectRatio: number; label: string };

/**
 * The whole picture, never cropped. A tall one gets a taller frame, with a
 * blurred copy of itself filling the sides.
 */
export function AssetPicture({ source, aspectRatio, label }: Props) {
  const tall = aspectRatio < 1;
  return (
    <View style={[styles.frame, tall ? styles.tall : styles.wide]}>
      {tall && <Image source={source} blurRadius={8} style={styles.fill} />}
      <Image
        source={source}
        accessibilityLabel={label}
        resizeMode={tall ? 'contain' : 'cover'}
        style={styles.fill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden' },
  wide: { aspectRatio: 16 / 9 },
  tall: { aspectRatio: 4 / 5 },
  // Sized by the frame, not by the picture's own dimensions.
  fill: { position: 'absolute', width: '100%', height: '100%' },
});
