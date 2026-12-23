/** Theme-independent design tokens. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const;

export const fonts = {
  display: 'BebasNeue-Regular',
  body: 'Montserrat-Regular',
  bodyMedium: 'Montserrat-Medium',
  bodySemiBold: 'Montserrat-SemiBold',
  bodyBold: 'Montserrat-Bold',
  mono: 'JetBrainsMono-Regular',
  monoSemiBold: 'JetBrainsMono-SemiBold',
} as const;

export const typography = {
  displayLg: {
    fontFamily: fonts.display,
    fontSize: 48,
    lineHeight: 54,
    letterSpacing: 1,
  },
  displayMd: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: 0.5,
  },
  title: { fontFamily: fonts.bodyBold, fontSize: 20, lineHeight: 26 },
  bodyLg: { fontFamily: fonts.bodyMedium, fontSize: 18, lineHeight: 26 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 15, lineHeight: 20 },
  monoSm: {
    fontFamily: fonts.monoSemiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.8,
  },
} as const;

export type TextVariant = keyof typeof typography;
