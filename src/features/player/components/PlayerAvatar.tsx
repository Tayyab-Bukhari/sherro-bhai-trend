import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/ui';
import type { AvatarId } from '@/features/auth/store/sessionStore';
import { radius, useTheme, type ThemeColors } from '@/theme';

/**
 * The contestant's own badge. The show's characters, Sherro Bhai above all,
 * are never used for players.
 */
export const PLAYER_AVATARS: {
  id: AvatarId;
  label: string;
  icon: IconName;
}[] = [
  { id: 'player', label: 'Player', icon: 'account' },
  { id: 'star', label: 'Star', icon: 'star' },
  { id: 'bolt', label: 'Bolt', icon: 'bolt' },
  { id: 'trophy', label: 'Champion', icon: 'trophy' },
];

type Props = {
  avatar?: AvatarId;
  size: number;
  borderColor?: keyof ThemeColors;
  borderWidth?: number;
};

export function PlayerAvatar({
  avatar,
  size,
  borderColor = 'primary',
  borderWidth = 2,
}: Props) {
  const { colors } = useTheme();
  // Choices saved by older builds fall back to the plain badge.
  const { icon } =
    PLAYER_AVATARS.find(a => a.id === avatar) ?? PLAYER_AVATARS[0];
  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderWidth,
          borderColor: colors[borderColor],
          backgroundColor: colors.surfaceContainerHigh,
        },
      ]}
    >
      <Icon name={icon} size={Math.round(size * 0.45)} color="primary" />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
