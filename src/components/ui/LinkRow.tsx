import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { cardEdge, radius, spacing, useTheme, type ThemeColors } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';
import type { IconName } from './icons';

type Props = {
  icon: IconName;
  iconColor: keyof ThemeColors;
  title: string;
  detail: string;
  onPress: () => void;
  testID: string;
  /** Stacked and half-width, to sit side by side in a row. */
  tile?: boolean;
};

/** A tappable card that leads to another screen. */
export function LinkRow(props: Props) {
  const { icon, iconColor, title, detail, onPress, testID, tile } = props;
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      onPress={onPress}
      style={[
        cardEdge(colors),
        styles.link,
        tile && styles.tile,
        {
          backgroundColor: colors.surfaceContainer,
          borderColor: colors.outlineVariant,
        },
      ]}
    >
      <Icon name={icon} size={tile ? 24 : 16} color={iconColor} />
      <View style={tile ? styles.tileText : styles.text}>
        <AppText variant="labelSm" center={tile}>
          {title}
        </AppText>
        <AppText variant="bodySm" color="onSurfaceMuted" center={tile}>
          {detail}
        </AppText>
      </View>
      {!tile && <Icon name="chevron" size={12} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: { flex: 1, gap: 2 },
  tile: { flex: 1, flexDirection: 'column', gap: spacing.sm },
  tileText: { alignSelf: 'stretch', gap: 2 },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: radius.md,
  },
});
