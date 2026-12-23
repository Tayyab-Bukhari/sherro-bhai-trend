import React from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { TopCroppedImage } from '@/components/ui';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

type Props = {
  image: ImageSourcePropType;
  aspectRatio: number;
  /** See `TopCroppedImage`. */
  focusY?: number;
  /** Lets the picture use the screen's spare height. */
  grow?: boolean;
  children: React.ReactNode;
};

/** Picture with a caption strip underneath. */
export function ShowcaseCard({
  image,
  aspectRatio,
  focusY,
  grow,
  children,
}: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        cardEdge(colors),
        styles.card,
        grow && styles.grow,
        { backgroundColor: colors.surfaceContainer },
      ]}
    >
      <TopCroppedImage
        source={image}
        aspectRatio={aspectRatio}
        focusY={focusY}
        style={grow ? styles.growImage : styles.image}
      />
      <View style={styles.caption}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, overflow: 'hidden' },
  image: { height: 224 },
  grow: { flexGrow: 1, flexShrink: 1, maxHeight: 412 },
  // Takes spare height on tall phones and gives some up on short ones.
  growImage: { height: 224, flexGrow: 1, flexShrink: 1 },
  caption: {
    minHeight: 72,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
});
