import type { Theme } from '../types';
import { midnight } from './midnight';

export const neon: Theme = {
  id: 'neon',
  name: 'Neon Bazaar',
  isDark: true,
  colors: {
    ...midnight.colors,
    background: '#050D0C',
    surface: '#050D0C',
    surfaceContainerLowest: '#020807',
    surfaceContainerLow: '#0A1715',
    surfaceContainerHigh: '#152B27',
    surfaceContainerHighest: '#1B342F',
    surfaceContainer: '#0E1F1C',
    surfaceBright: '#1F3B36',
    outline: '#7FA39C',
    outlineVariant: '#2E524B',
    shadow: '#00000080',
    onSurface: '#DFFBF5',
    onSurfaceMuted: '#B4DCD3',
    primary: '#5EF2D6',
    onPrimary: '#00382F',
    primaryContainer: '#0F766E',
    onPrimaryContainer: '#FFFFFF',
    secondary: '#FF8AD8',
    onSecondary: '#4A0033',
    secondaryContainer: '#FF5CC8',
    onSecondaryContainer: '#33001F',
    accent: '#FF8AD8',
  },
};
