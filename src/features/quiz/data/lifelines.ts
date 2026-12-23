import type { ImageSourcePropType } from 'react-native';

import type { IconName } from '@/components/ui';
import type { ThemeColors } from '@/theme';

import type { Lifeline } from '../types';

export type Badge =
  | { icon: IconName; bg: keyof ThemeColors; fg: keyof ThemeColors }
  | { image: ImageSourcePropType; border: keyof ThemeColors };

/** Who each lifeline is and how they help. */
export const lifelineGuide: {
  id: Lifeline;
  name: string;
  detail: string;
  badge: Badge;
}[] = [
  {
    id: 'fiftyFifty',
    name: 'Chota Sheru 50-50',
    detail:
      'Clears 2 wrong choices, leaving only the answer and closest rival.',
    badge: {
      icon: 'fifty',
      bg: 'primaryContainer',
      fg: 'onPrimaryContainer',
    },
  },
  {
    id: 'advice',
    name: "Bhabhi Ji's AI Advice",
    detail: 'Smart chatbot calculates % confidence across all 4 options.',
    badge: {
      image: require('../../../../assets/images/app/bhabhi-ji.jpg'),
      border: 'secondary',
    },
  },
  {
    id: 'call',
    name: 'Bodyguard Voice Call',
    detail: 'Live AI voice agent hops on a call to talk through the clue.',
    badge: {
      icon: 'phone',
      bg: 'successContainer',
      fg: 'onSuccessContainer',
    },
  },
  {
    id: 'radar',
    name: "Kala Don's Risk Radar",
    detail: 'AI trap detector exposes the most misleading distractor option.',
    badge: {
      image: require('../../../../assets/images/app/kala-don.jpg'),
      border: 'primary',
    },
  },
];
