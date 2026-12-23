/** Guards hand-written content: run after editing questions or dialogue. */
import { existsSync } from 'fs';

import { clips } from '@/features/dialogue/data/clips';
import { dialogues } from '@/features/dialogue/data/lines';
import { fillTemplate, pickLine } from '@/features/dialogue/dialogueEngine';
import { questionBank } from '@/features/quiz/data/questions';
import { buildGame, GAME_MIX } from '@/features/quiz/engine/buildGame';
import { TOTAL_STAGES } from '@/features/quiz/engine/ladder';
import { createRng } from '@/services/mock/random';

describe('question bank', () => {
  it('has unique ids, texts and four different options', () => {
    expect(new Set(questionBank.map(q => q.id)).size).toBe(questionBank.length);
    expect(new Set(questionBank.map(q => q.text)).size).toBe(
      questionBank.length,
    );
    questionBank.forEach(q => expect(new Set(q.options).size).toBe(4));
  });

  it('has enough of each difficulty for a full game', () => {
    Object.entries(GAME_MIX).forEach(([difficulty, needed]) =>
      expect(
        questionBank.filter(q => q.difficulty === difficulty).length,
      ).toBeGreaterThanOrEqual(needed),
    );
    expect(buildGame(questionBank, createRng(1))).toHaveLength(TOTAL_STAGES);
  });

  it('keeps the right answer right after shuffling', () => {
    buildGame(questionBank, createRng(9)).forEach(q => {
      const original = questionBank.find(o => o.id === q.id)!;
      expect(q.options[q.answerIndex]).toBe(
        original.options[original.answerIndex],
      );
    });
  });
});

describe('dialogue', () => {
  it('only uses known placeholders', () => {
    Object.values(dialogues).forEach(({ lines }) => {
      expect(lines.length).toBeGreaterThan(0);
      lines.forEach(line =>
        expect(fillTemplate(line, { stage: 1, prize: '$1' })).not.toMatch(
          /[{}]/,
        ),
      );
    });
  });

  it('does not repeat a line twice in a row', () => {
    const rng = () => 0;
    expect(pickLine('welcome', {}, rng).text).not.toBe(
      pickLine('welcome', {}, rng).text,
    );
  });
});

it('has a sound file for every dialogue clip', () => {
  clips.forEach(({ id }) =>
    expect(existsSync(`assets/voices/voice_${id}.mp3`)).toBe(true),
  );
});
