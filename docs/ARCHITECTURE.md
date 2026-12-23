# Architecture

```
src/
  app/          entry component and navigation
  theme/        tokens, themes, ThemeProvider
  components/ui shared building blocks (no business logic)
  features/     one folder per feature: screens, hooks, store, data, engine
    quiz/ dialogue/ home/ settings/
  services/     api (real or mock), mock server, seeded random
  config/       env switches
tests/          unit, components, traffic
e2e/            Maestro flows
scripts/        code generators
```

Flow: `Screen -> hook -> store (zustand) -> engine (pure)` and `store -> quizApi -> mock server or HTTP`.

- Features may import `components`, `theme`, `services`; `components` never import features.
- Persisted data: theme and best prize (`settingsStore`).
- Going live: set `env.useMockApi = false`, set `apiBaseUrl`, and validate responses in `quizApi.ts`.
  A real prize game also needs answers checked on the server, never shipped to the app.
