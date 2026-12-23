import type { Rng } from '@/services/mock/random';

export type RewardKind = 'recharge' | 'cash' | 'aura' | 'skipAd';

export type Reward = { label: string; kind: RewardKind; amount: number };

/** Clockwise from the top, in the order printed on the wheel art. */
export const WHEEL: Reward[] = [
  { label: '+1 Lifeline Recharge', kind: 'recharge', amount: 1 },
  { label: '$5,000 Vault Bonus', kind: 'cash', amount: 5_000 },
  { label: 'Jackpot $50,000', kind: 'cash', amount: 50_000 },
  { label: '2X Aura (+500)', kind: 'aura', amount: 500 },
  { label: 'Free 50-50 Recharge', kind: 'recharge', amount: 1 },
  { label: "Bhabhi's Hint Recharge", kind: 'recharge', amount: 1 },
  { label: '$10,000 Vault Bonus', kind: 'cash', amount: 10_000 },
  { label: 'Skip 1 Ad', kind: 'skipAd', amount: 1 },
];

export const FREE_SPINS_PER_DAY = 2;

/** What Sherro Bhai says when each kind of reward comes up. */
export const REWARD_LINES: Record<RewardKind, string> = {
  recharge: 'Wah! Ek lifeline wapas. Quiz mein recharge button dabao.',
  cash: 'Paisa hi paisa! Seedha aapke Sherro Vault mein.',
  aura: 'Kya aura hai! Sherro Bhai bhi impress ho gaya.',
  skipAd: 'Agla ad maaf! Sherro Bhai ki taraf se.',
};

const SEGMENT = 360 / WHEEL.length;

export const pickSegment = (rng: Rng = Math.random) =>
  Math.floor(rng() * WHEEL.length);

/** Degrees to turn to, so `index` stops under the pointer at the top. */
export function spinRotation(current: number, index: number, turns = 5) {
  const target = 360 - (index * SEGMENT + SEGMENT / 2);
  const base = current - (current % 360);
  return base + turns * 360 + target;
}
