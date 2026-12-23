export const PRIZE_LADDER = [
  500, 1_000, 2_000, 5_000, 10_000, 20_000, 40_000, 80_000, 125_000, 200_000,
  320_000, 500_000, 750_000, 1_000_000, 1_500_000, 2_000_000, 3_000_000,
  5_000_000, 7_000_000, 10_000_000,
] as const;

export const TOTAL_STAGES = PRIZE_LADDER.length;

/** Guaranteed stages (1-based). */
export const MILESTONES = [4, 8, 12, 16];

export const formatPrize = (amount: number) =>
  `$${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/** Money kept after clearing `cleared` stages and then answering wrong. */
export function guaranteedPrize(cleared: number): number {
  const milestone = [...MILESTONES].reverse().find(m => m <= cleared);
  return milestone ? PRIZE_LADDER[milestone - 1] : 0;
}

/** Money taken home by walking away after clearing `cleared` stages. */
export const walkAwayPrize = (cleared: number) =>
  cleared > 0 ? PRIZE_LADDER[cleared - 1] : 0;

export function secondsForStage(stageIndex: number): number {
  if (stageIndex < 7) {
    return 30;
  }
  return stageIndex < 14 ? 45 : 60;
}
