# Design system

Source: "Gop Gop Milinare" design system (Midnight Stage is the default theme).

| Token | Font |
|---|---|
| displayLg, displayMd | Bebas Neue |
| title, bodyLg, body, label | Montserrat |
| monoSm | JetBrains Mono |

Colour roles are defined in `src/theme/types.ts`. Themes: midnight, daylight, royal, neon.
Base primitives: `AppText`, `AppTextField`, `AppButton`, `IconButton`, `Icon`,
`TopCroppedImage`, `Screen`. Add others from the supplied design.

Icons are white PNGs in `assets/images/icons`, exported from the design SVGs and tinted in `Icon`.

Fonts are in `assets/fonts` (SIL OFL licences alongside). After changing them: `npm run link-assets`.

> Screens follow the SVGs in `assets/screens`. Settings has no design yet.
