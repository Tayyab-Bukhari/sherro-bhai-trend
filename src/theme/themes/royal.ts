import type { Theme } from '../types';
import { midnight } from './midnight';

export const royal: Theme = {
  id: 'royal',
  name: 'Royal Gold',
  isDark: true,
  colors: {
    ...midnight.colors,
    background: '#140A22',
    surface: '#140A22',
    surfaceContainerLowest: '#0E0619',
    surfaceContainerLow: '#1C102C',
    surfaceContainerHigh: '#2E1D45',
    surfaceContainerHighest: '#3A2653',
    surfaceContainer: '#231436',
    surfaceBright: '#412C5C',
    outline: '#A393B8',
    outlineVariant: '#4E3C69',
    shadow: '#00000080',
    onSurface: '#F0E6FF',
    onSurfaceMuted: '#D2C3E6',
    primary: '#FFD66B',
    onPrimary: '#3D2E00',
    primaryContainer: '#7C3AED',
    onPrimaryContainer: '#FFFFFF',
  },
};
