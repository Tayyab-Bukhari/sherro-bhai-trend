# Gop Gop Milinare (Sherro Bhai quiz)

React Native **CLI** app (no Expo). TypeScript, React Navigation, zustand.

## Commands
- `npm start` / `npm run ios` / `npm run android`
- `npm run verify` (types, lint, tests). Run it before calling any task done.
- `npm run traffic` (bot players against the mock server)
- `npm run gen -- component|screen|dialogue ...`

## Rules
- Colours only through `useTheme().colors`. No hex outside `src/theme/themes/`.
- Text through `AppText`, buttons through `AppButton`. Spacing from `spacing`.
- Game rules live in `features/quiz/engine` as pure functions, with tests.
- Screens reach data only through `services/api/quizApi.ts`.
- Do not add Expo packages. Ask before adding native dependencies.
- After adding a native dependency: `cd ios && bundle exec pod install`, then rebuild.
- Never invent facts about real people in questions or dialogue.

## Design status
There is no design yet. Screens are unstyled placeholders that only wire up logic.
The user will supply the complete design; do not invent or restyle UI. Screens get
their state from hooks and stores (`useQuizGame`, `useDialogue`).

## More
`docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/VIBE_CODING.md`
