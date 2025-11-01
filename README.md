# Mobile Expo Starter

This project is an Expo + React Native starter with debugging, testing, error handling, and light/dark theme scaffolding already wired up.

## Getting started

```bash
npm install
npm run start
```

Useful npm scripts:

- `npm run start` – launch Expo Dev Tools.
- `npm run start:clear` – start Expo with a cleared Metro cache.
- `npm run test` – run the Jest suite (add `-- --watchman=false` if Watchman is unavailable).
- `npm run test -- --watch=false --watchman=false` – non-watch tests, handy on CI or restricted environments.
- `npm run typecheck` – run TypeScript in no-emit mode.

## Debugging

- Reactotron is preconfigured. Install the desktop app and start it before running the project to see logs, network requests, and actions in development.
- Global errors and unhandled promise rejections are logged to the console and Reactotron.
- For VS Code debugging: start the app with `npm run start`, then in VS Code choose **Expo: Attach to Running App** from the Run and Debug pane (launching directly is not supported yet).

## Testing

- Jest is configured with `jest-expo`, `@testing-library/react-native`, and a sample test in `src/__tests__/App.test.tsx`.
- If Watchman is not available, append `--watchman=false` when running tests.

## Error handling

- `src/error/ErrorBoundary.tsx` wraps the app with a reusable error boundary that renders `ErrorFallback`.
- `initializeErrorHandling` in `src/error/errorHandler.ts` registers global error and promise rejection handlers. Call it once during app start (already done inside `src/App.tsx`).

## Theming

- `ThemeProvider` in `src/theme/ThemeProvider.tsx` exposes a light/dark color system backed by the OS preference, with manual overrides and helpers via `useTheme()`.
- `src/screens/HomeScreen.tsx` demonstrates how to consume theme colors and toggle between modes.

## Navigation

- `src/navigation/AppNavigator.tsx` wires up React Navigation with a bottom tab bar (Home + Settings).
- Tabs inherit the app theme colors, and you can add more routes by updating the navigator and creating screens in `src/screens/`.

## Project structure

```
src/
  App.tsx              # Root component wiring providers
  debug/               # Reactotron configuration
  error/               # Error boundary + handlers
  screens/             # Screen components
  navigation/          # Navigation container and tab navigator
  theme/               # Theme system and hooks
  __tests__/           # Jest tests
```

Feel free to build new screens and modules under `src/`, using the `@/` alias for cleaner imports.
