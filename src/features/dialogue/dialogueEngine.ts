import type { Rng } from '@/services/mock/random';

import { dialogues, type DialogueTrigger } from './data/lines';

export type DialogueVars = { stage?: number; prize?: string };

const lastPick: Partial<Record<DialogueTrigger, number>> = {};

export const fillTemplate = (line: string, vars: DialogueVars) =>
  line.replace(/\{(\w+)\}/g, (match, key: keyof DialogueVars) =>
    String(vars[key] ?? match),
  );

/** Picks a line for a trigger and avoids saying the same one twice in a row. */
export function pickLine(
  trigger: DialogueTrigger,
  vars: DialogueVars = {},
  rng: Rng = Math.random,
) {
  const { lines, mood } = dialogues[trigger];
  let index = Math.floor(rng() * lines.length);
  if (lines.length > 1 && index === lastPick[trigger]) {
    index = (index + 1) % lines.length;
  }
  lastPick[trigger] = index;
  return { text: fillTemplate(lines[index], vars), mood };
}
