import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

type Props = {
  source: ImageSourcePropType;
  /** Source width divided by height. */
  aspectRatio: number;
  /**
   * Where the subject sits, from 0 (top) to 1 (bottom). The crop centres on it.
   * The default keeps the top of the picture.
   */
  focusY?: number;
  style?: StyleProp<ViewStyle>;
};

/** Fills the width and crops the height, so the subject stays in frame. */
export function TopCroppedImage({
  source,
  aspectRatio,
  focusY = 0,
  style,
}: Props) {
  const [box, setBox] = useState({ width: 0, height: 0 });
  const imageHeight = box.width / aspectRatio;
  const offset = Math.max(
    Math.min(box.height / 2 - focusY * imageHeight, 0),
    Math.min(box.height - imageHeight, 0),
  );

  return (
    <View
      style={[styles.clip, style]}
      onLayout={e => setBox(e.nativeEvent.layout)}
    >
      <Image
        source={source}
        style={[styles.image, { aspectRatio, top: offset }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  // Absolute, so the full picture's height never pushes the layout around.
  image: { position: 'absolute', width: '100%', height: undefined },
});
