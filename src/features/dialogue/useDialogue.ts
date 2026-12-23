import { useMemo } from 'react';

import type { DialogueTrigger } from './data/lines';
import { pickLine, type DialogueVars } from './dialogueEngine';

/** A line and mood for the UI. Stays the same until the inputs change. */
export function useDialogue(
  trigger: DialogueTrigger,
  { stage, prize }: DialogueVars = {},
) {
  return useMemo(
    () => pickLine(trigger, { stage, prize }),
    [trigger, stage, prize],
  );
}
