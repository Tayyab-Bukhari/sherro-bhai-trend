import { env } from '@/config/env';
import { buildGame } from '@/features/quiz/engine/buildGame';
import { questionBank } from '@/features/quiz/data/questions';
import type { Difficulty, Question } from '@/features/quiz/types';
import { luxuryAssets, type LuxuryAsset } from '@/features/assets/data/assets';
import { clips, type Clip } from '@/features/dialogue/data/clips';
import { profile, type Profile } from '@/features/player/data/profile';

import { createRng, randomInt, shuffle, type Rng } from './random';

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
    /** A question not already in the game, for a revive. */
    getSpareQuestion: (
      difficulty: Difficulty,
      excludeIds: string[],
    ): Promise<Question> =>
      respond(() => {
        const spares = questionBank.filter(
          q => q.difficulty === difficulty && !excludeIds.includes(q.id),
        );
        const [spare] = shuffle(spares, rng);
        const answer = spare.options[spare.answerIndex];
        const options = shuffle(spare.options, rng) as Question['options'];
        return {
          ...spare,
          options,
          answerIndex: options.indexOf(answer) as Question['answerIndex'],
        };
      }),
    getClips: (): Promise<Clip[]> => respond(() => clips),
    getLuxuryAssets: (): Promise<LuxuryAsset[]> => respond(() => luxuryAssets),
    getProfile: (): Promise<Profile> => respond(() => profile),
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
