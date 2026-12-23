import type { ViewStyle } from 'react-native';

import type { ThemeColors } from './types';

/**
 * Outline and soft shadow that lift a card off the background. Put it first in
 * the style list, so a card's own border colour or width still wins.
 */
export const cardEdge = (colors: ThemeColors): ViewStyle => ({
  borderWidth: 1,
  borderColor: colors.outlineVariant,
  boxShadow: `0px 4px 12px ${colors.shadow}`,
});
