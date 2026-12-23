/**
 * Semantic colour roles. Components use these names only, never hex values,
 * so every theme works everywhere.
 */
export type ThemeColors = {
  background: string;
  surface: string;
  surfaceContainer: string;
  surfaceBright: string;
  outline: string;
  onSurface: string;
  onSurfaceMuted: string;

  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;

  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;

  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;

  accent: string;
  success: string;
  onSuccess: string;
  warning: string;
  onWarning: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
};

export type Theme = {
  id: string;
  name: string;
  isDark: boolean;
  colors: ThemeColors;
};
