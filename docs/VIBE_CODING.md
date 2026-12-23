# Working with an AI assistant

1. One small task per prompt: "Add a sound toggle to Settings", not "improve the app".
2. Use the commands: `/new-component`, `/new-screen`, `/new-dialogue`, `/add-theme`, `/add-questions`, `/verify`.
3. Ask for a plan first when a change touches several features.
4. Commit after every green `npm run verify`, so any bad change is easy to undo.
5. Check the app on a device; tests do not see layout.

Test the unhappy path: set `env.mock.failureRate = 1` to see the retry screen.
