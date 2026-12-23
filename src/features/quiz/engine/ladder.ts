export const PRIZE_LADDER = [
  100, 400, 800, 1_600, 3_200, 6_400, 12_500, 25_000, 50_000, 100_000, 250_000,
  500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 50_000_000, 100_000_000,
  500_000_000, 1_000_000_000_000,
] as const;

export const TOTAL_STAGES = PRIZE_LADDER.length;

/** Safe-haven stages (1-based). */
export const MILESTONES = [5, 10, 15];

export const JACKPOT_NAME = 'Gop Gop Million Billion Trillion $';

export const formatMoney = (amount: number) =>
  `$${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/** Like `formatMoney`, but the top prize goes by its show name. */
export const formatPrize = (amount: number) =>
  amount === PRIZE_LADDER[TOTAL_STAGES - 1]
    ? 'GOP GOP $1T+'
    : formatMoney(amount);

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
