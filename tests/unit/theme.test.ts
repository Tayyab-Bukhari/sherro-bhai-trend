import { themes, type ThemeColors } from '@/theme';

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

type Pair = [keyof ThemeColors, keyof ThemeColors];

/** WCAG AA for text: 4.5:1. */
const PAIRS: Pair[] = [
  ['onSurface', 'background'],
  ['onSurface', 'surfaceContainer'],
  ['onSurface', 'surfaceBright'],
  ['onSurfaceMuted', 'surfaceContainer'],
  ['secondary', 'surfaceContainer'],
  ['primary', 'background'],
  ['onPrimaryContainer', 'primaryContainer'],
  ['onSecondaryContainer', 'secondaryContainer'],
  ['onSuccess', 'success'],
  ['onSuccessContainer', 'successContainer'],
  ['onSecondary', 'secondary'],
  ['onSurface', 'surfaceContainerHigh'],
  ['primary', 'surfaceContainerHigh'],
  ['onErrorContainer', 'errorContainer'],
];

describe.each(Object.values(themes))('theme $id', theme => {
  it.each(PAIRS)('%s on %s is readable', (fg, bg) => {
    expect(contrast(theme.colors[fg], theme.colors[bg])).toBeGreaterThanOrEqual(
      4.5,
    );
  });
});
