import { daylight } from './daylight';
import { midnight } from './midnight';
import { neon } from './neon';
import { royal } from './royal';

/** Register new themes here. Settings screen and tests pick them up. */
export const themes = { midnight, daylight, royal, neon };

export type ThemeId = keyof typeof themes;
export const DEFAULT_THEME_ID: ThemeId = 'midnight';
