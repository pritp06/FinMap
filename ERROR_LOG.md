# FinMap Error Log

## 2026-11-28 — [LOW] Vitest `window.localStorage` undefined under Node v26

- **Area:** Test setup (`src/test/setup.ts`)
- **Environment:** Node v26.13.0, Vitest 3.2.7, jsdom 26.1.0
- **Issue:** Node v26 printed `ExperimentalWarning: localStorage is not available because --localstorage-file was not provided`, leaving `window.localStorage` undefined in component tests.
- **Steps to reproduce:** Run `npm run test` on `src/test/appComponents.test.tsx`.
- **Expected:** `window.localStorage` works as a standard `Storage` object during tests.
- **Actual:** `TypeError: Cannot read properties of undefined (reading 'clear')`.
- **Cause:** Node v26 global experimental `localStorage` getter shadowed jsdom's storage mock.
- **Fix:** Added a standard in-memory `Storage` fallback in `src/test/setup.ts` whenever `window.localStorage` is missing or lacks `getItem`.
- **Verification:** Re-running `npm run test`, `npm run lint`, and `npm run build`.
- **Status:** Resolved

## 2026-11-28 — [LOW] Relative CSS Module import path in `AppErrorBoundary.tsx`

- **Area:** `src/components/feedback/AppErrorBoundary.tsx`
- **Environment:** Vite / Vitest module resolution
- **Issue:** Imported `./ui.module.css` instead of `../common/ui.module.css`.
- **Steps to reproduce:** Run `npm run test` or `npm run build`.
- **Expected:** Clean module resolution.
- **Actual:** `Failed to resolve import "./ui.module.css"`.
- **Cause:** Wrong relative directory in import path.
- **Fix:** Updated import to `../common/ui.module.css`.
- **Verification:** Verified via Vitest and Vite production build.
- **Status:** Resolved
