import { questionBank } from '@/features/quiz/data/questions';
import { buildGame } from '@/features/quiz/engine/buildGame';
import {
  guaranteedPrize,
  PRIZE_LADDER,
  TOTAL_STAGES,
  walkAwayPrize,
} from '@/features/quiz/engine/ladder';
import * as engine from '@/features/quiz/engine/quizEngine';
import type { GameState } from '@/features/quiz/types';
import { createRng } from '@/services/mock/random';

const newGame = () => engine.startGame(buildGame(questionBank, createRng(1)));

function answer(state: GameState, correct: boolean): GameState {
  const right = engine.currentQuestion(state)!.answerIndex;
  const index = correct ? right : (right + 1) % 4;
  return engine.reveal(engine.lockAnswer(engine.selectOption(state, index)));
}

describe('quiz engine', () => {
  it('pays the top prize after 20 correct answers', () => {
    let state = newGame();
    for (let i = 0; i < TOTAL_STAGES; i++) {
      state = engine.nextStage(answer(state, true));
    }
    expect(state.status).toBe('won');
    expect(state.winnings).toBe(PRIZE_LADDER[TOTAL_STAGES - 1]);
  });

  it('drops to the last milestone on a wrong answer', () => {
    let state = newGame();
    for (let i = 0; i < 5; i++) {
      state = engine.nextStage(answer(state, true));
    }
    state = answer(state, false);
    expect(state.status).toBe('wrong');
    expect(state.winnings).toBe(guaranteedPrize(5));
    expect(state.winnings).toBe(PRIZE_LADDER[4]);
  });

  it('keeps the current money on walk away', () => {
    const state = engine.walkAway(engine.nextStage(answer(newGame(), true)));
    expect(state.winnings).toBe(walkAwayPrize(1));
  });

  it('cannot lock without a selection or change a locked answer', () => {
    const state = newGame();
    expect(engine.lockAnswer(state).status).toBe('playing');
    const locked = engine.lockAnswer(engine.selectOption(state, 0));
    expect(engine.selectOption(locked, 1).selected).toBe(0);
    expect(engine.timeUp(locked).status).toBe('locked');
  });

  it('50:50 removes two wrong options, once per game', () => {
    const state = engine.applyLifeline(newGame(), 'fiftyFifty', createRng(3));
    expect(state.hidden).toHaveLength(2);
    expect(state.hidden).not.toContain(
      engine.currentQuestion(state)!.answerIndex,
    );
    expect(engine.applyLifeline(state, 'fiftyFifty')).toBe(state);
  });

  it('audience poll sums to 100 and respects 50:50 in either order', () => {
    const orders = [
      ['advice', 'fiftyFifty'],
      ['fiftyFifty', 'advice'],
    ] as const;
    for (let seed = 0; seed < 50; seed++) {
      for (const [first, second] of orders) {
        const rng = createRng(seed);
        const state = engine.applyLifeline(
          engine.applyLifeline(newGame(), first, rng),
          second,
          rng,
        );
        expect(state.poll!.reduce((a, b) => a + b, 0)).toBe(100);
        state.hidden.forEach(i => expect(state.poll![i]).toBe(0));
      }
    }
  });

  it('radar flags a visible wrong option', () => {
    for (let seed = 0; seed < 30; seed++) {
      const rng = createRng(seed);
      const state = engine.applyLifeline(
        engine.applyLifeline(newGame(), 'fiftyFifty', rng),
        'radar',
        rng,
      );
      expect(state.trap).not.toBe(engine.currentQuestion(state)!.answerIndex);
      expect(state.hidden).not.toContain(state.trap);
    }
  });

  it('claims the cleared money after a correct answer', () => {
    const state = engine.walkAway(answer(newGame(), true));
    expect(state.status).toBe('walked');
    expect(state.winnings).toBe(PRIZE_LADDER[0]);
  });

  it('revives once, on the same stage, with another question', () => {
    const lost = answer(newGame(), false);
    const spare = { ...lost.questions[0], id: 'spare' };
    const back = engine.revive(lost, spare);
    expect(back.status).toBe('playing');
    expect(back.stageIndex).toBe(0);
    expect(engine.currentQuestion(back)!.id).toBe('spare');
    const lostAgain = answer(back, false);
    expect(engine.revive(lostAgain, spare)).toBe(lostAgain);
  });

  it('knows when the question already had a lifeline', () => {
    expect(engine.helpedOnQuestion(newGame())).toBe(false);
    const helped = engine.applyLifeline(newGame(), 'call');
    expect(engine.helpedOnQuestion(helped)).toBe(true);
    const next = engine.nextStage(answer(helped, true));
    expect(engine.helpedOnQuestion(next)).toBe(false);
  });

  it('recharges the last used lifeline', () => {
    const used = engine.applyLifeline(newGame(), 'call');
    expect(engine.rechargeLifeline(used).usedLifelines).toEqual([]);
  });
});
