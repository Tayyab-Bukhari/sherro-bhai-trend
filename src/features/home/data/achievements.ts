import type { IconName } from '@/components/ui';
import type { PlayerData } from '@/features/player/store/playerStore';

export type Achievement = {
  id: string;
  title: string;
  icon: IconName;
  goal: number;
  progress: (player: PlayerData) => number;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'streak',
    title: 'Hot Streak: win 5 in a row',
    icon: 'bolt',
    goal: 5,
    progress: p => p.streak,
  },
  {
    id: 'haven',
    title: 'Safe Haven Hero: reach stage 10',
    icon: 'shield',
    goal: 10,
    progress: p => p.highestStage,
  },
  {
    id: 'aura',
    title: 'Aura Master: 10,000 aura',
    icon: 'sparkle',
    goal: 10_000,
    progress: p => p.aura,
  },
  {
    id: 'dialogues',
    title: 'Dialogue Fan: hear 6 lines',
    icon: 'volume',
    goal: 6,
    progress: p => p.heard.length,
  },
  {
    id: 'jackpot',
    title: 'Gop Gop Legend: clear all 20 stages',
    icon: 'trophy',
    goal: 20,
    progress: p => p.highestStage,
  },
];
