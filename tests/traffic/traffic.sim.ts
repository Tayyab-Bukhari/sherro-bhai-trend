/**
 * Dummy traffic: bot players hit the mock server and play full games through
 * the real engine.   npm run traffic
 * Tune with PLAYERS, SKILL (0..1) and FAIL_RATE environment variables.
 */
import { formatPrize } from '@/features/quiz/engine/ladder';
import * as engine from '@/features/quiz/engine/quizEngine';
import { createMockServer } from '@/services/mock/mockServer';
import { createRng } from '@/services/mock/random';

const PLAYERS = Number(process.env.PLAYERS ?? 500);
const SKILL = Number(process.env.SKILL ?? 0.8);
const FAIL_RATE = Number(process.env.FAIL_RATE ?? 0.05);
const ODDS = { easy: 1, medium: 0.9, hard: 0.75 };

it(`simulates ${PLAYERS} players`, async () => {
  const api = createMockServer({
    seed: 42,
    latencyMs: [0, 0],
    failureRate: FAIL_RATE,
  });
  const rng = createRng(7);
  const outcomes: Record<string, number> = {};
  let failed = 0;
  let paid = 0;

  await Promise.all(
    Array.from({ length: PLAYERS }, async () => {
      let questions;
      try {
        questions = await api.getGameQuestions();
      } catch {
        failed++;
        return;
      }
      let state = engine.startGame(questions);
      while (state.status === 'playing') {
        const q = engine.currentQuestion(state)!;
        const knows = rng() < SKILL * ODDS[q.difficulty];
        const pick = knows ? q.answerIndex : Math.floor(rng() * 4);
        state = engine.nextStage(
          engine.reveal(engine.lockAnswer(engine.selectOption(state, pick))),
        );
      }
      outcomes[state.status] = (outcomes[state.status] ?? 0) + 1;
      paid += state.winnings;
    }),
  );

  const played = PLAYERS - failed;
  process.stdout.write(
    `\nplayers ${PLAYERS} | network failures ${failed} | outcomes ${JSON.stringify(
      outcomes,
    )}` +
      `\naverage payout ${formatPrize(
        Math.round(paid / Math.max(played, 1)),
      )}\n\n`,
  );

  expect(Object.values(outcomes).reduce((a, b) => a + b, 0)).toBe(played);
});
