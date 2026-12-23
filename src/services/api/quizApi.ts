import { env } from '@/config/env';
import { createMockServer, type QuizApi } from '@/services/mock/mockServer';

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${env.apiBaseUrl}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

const httpApi: QuizApi = {
  getGameQuestions: () => get('/game/questions'),
  getLiveStats: () => get('/stats/live'),
  getLeaderboard: () => get('/leaderboard'),
};

/** Screens import this only. Switching to a real backend is one flag. */
export const quizApi: QuizApi = env.useMockApi ? createMockServer() : httpApi;
