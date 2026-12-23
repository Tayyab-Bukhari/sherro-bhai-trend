import { env } from '@/config/env';
import { buildGame } from '@/features/quiz/engine/buildGame';
import { questionBank } from '@/features/quiz/data/questions';
import type { Question } from '@/features/quiz/types';

import { createRng, randomInt, type Rng } from './random';

export type LeaderboardEntry = { name: string; prize: number };
export type LiveStats = { playersOnline: number };

export class MockNetworkError extends Error {
  constructor() {
    super('Dummy network failure');
    this.name = 'MockNetworkError';
  }
}

type Options = {
  seed?: number;
  latencyMs?: [number, number];
  failureRate?: number;
};

const BOT_NAMES = [
  'Pinky',
  'Raju',
  'Munna',
  'Chintu',
  'Babli',
  'Golu',
  'Sonu',
  'Tinku',
];

export function createMockServer({
  seed,
  latencyMs,
  failureRate,
}: Options = {}) {
  const rng: Rng = createRng(seed ?? Date.now());

  async function respond<T>(make: () => T): Promise<T> {
    const [min, max] = latencyMs ?? env.mock.latencyMs;
    const wait = randomInt(rng, min, max);
    if (wait > 0) {
      await new Promise<void>(resolve => setTimeout(resolve, wait));
    }
    if (rng() < (failureRate ?? env.mock.failureRate)) {
      throw new MockNetworkError();
    }
    return make();
  }

  return {
    getGameQuestions: (): Promise<Question[]> =>
      respond(() => buildGame(questionBank, rng)),
    getLiveStats: (): Promise<LiveStats> =>
      respond(() => ({ playersOnline: randomInt(rng, 1200, 9800) })),
    getLeaderboard: (): Promise<LeaderboardEntry[]> =>
      respond(() =>
        BOT_NAMES.map(name => ({
          name,
          prize: randomInt(rng, 1, 200) * 5000,
        })).sort((a, b) => b.prize - a.prize),
      ),
  };
}

export type QuizApi = ReturnType<typeof createMockServer>;
