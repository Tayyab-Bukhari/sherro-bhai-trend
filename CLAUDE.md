# Gop Gop Milinare (Sherro Bhai quiz)

React Native **CLI** app (no Expo). TypeScript, React Navigation, zustand.

## Commands
- `npm start` / `npm run ios` / `npm run android`
- `npm run verify` (types, lint, tests). Run tests and device checks only when the user asks.
- `npm run traffic` (bot players against the mock server)
- `npm run gen -- component|screen|dialogue ...`

## Rules
- Colours only through `useTheme().colors`. No hex outside `src/theme/themes/`.
- Text through `AppText`, buttons through `AppButton`. Spacing from `spacing`.
- Popups through `showDialog`, never the native `Alert`.
- Game rules live in `features/quiz/engine` as pure functions, with tests.
- Screens reach data only through `services/api/quizApi.ts`.
- Do not add Expo packages. Ask before adding native dependencies.
- After adding a native dependency: `cd ios && bundle exec pod install`, then rebuild.
- Never invent facts about real people in questions or dialogue.

## Navigation
Tabs are Home, Dialogues, Assets and Profile. Quiz, Prize Tree and Spin Wheel
open full screen over them from the root stack.

## Story
Sherro Bhai owns the show: he asks every question and pays the winners. Players
are contestants, so never give them his face or name (or another character's);
they use `PlayerAvatar`.

## Accounts
Dummy only. `features/auth/store/sessionStore.ts` holds the session (guest or
user) and each account's progress on the device. Screens wrapped in
`membersOnly` show guests the screen blurred, under a lock and a Log In button (a screen with a
timer must pause itself for guests).

## Design status
The user supplies the design screen by screen, as SVGs in `assets/screens`.
All screens with a design are built. Settings has none yet and stays a plain
placeholder; do not invent or restyle UI.
Screens get their state from hooks and stores (`useQuizGame`, `usePlayerStore`).
Ads are simulated. Dialogue clips are `assets/voices/voice_<id>.mp3`, played by
our own `SherroVoice` native module. They are generated placeholders
(`scripts/make-voices.js`) until real recordings arrive; after changing them run
`npm run link-assets` and rebuild.

## More
`docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/VIBE_CODING.md`
