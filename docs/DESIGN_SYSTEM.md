# Design system

Source: "Gop Gop Milinare" design system (Midnight Stage is the default theme).

| Token | Font |
|---|---|
| displayLg, displayMd | Bebas Neue |
| title, bodyLg, body, label | Montserrat |
| monoSm | JetBrains Mono |

Colour roles are defined in `src/theme/types.ts`. Themes: midnight, daylight, royal, neon.
Base primitives: `AppText`, `AppButton`, `Screen`. Add others from the supplied design.

Fonts are in `assets/fonts` (SIL OFL licences alongside). After changing them: `npm run link-assets`.

> No screen design yet. Screens are placeholders until the design is supplied.
