## Quick context for AI coding agents

This is a small Create React App (CRA) single-page application named `sum-calculator`.
Key entry points and files:

-  `src/index.js` — app bootstrap (ReactDOM.createRoot).
-  `src/App.jsx` — top-level component that renders `SumCalculator`.
-  `src/components/SumCalculator.jsx` — small, stateful example component (useState) that reads two text inputs and shows a sum; UI strings are in Vietnamese.
-  `public/index.html` — HTML shell.
-  `package.json` — contains scripts: `npm start`, `npm test`, `npm run build` (uses `react-scripts`).

Why this structure exists

-  This project was bootstrapped with Create React App. Expect conventional CRA patterns (single-page, client-only, react-scripts-managed build and dev server).

How to run and test (for the agent's reference)

-  Start the dev server: `npm start` (serves at http://localhost:3000 by default).
-  Run tests: `npm test` (uses CRA test runner).
-  Build for production: `npm run build` (outputs `build/`).

Project-specific conventions and patterns

-  Functional React components with Hooks (no class components in the codebase).
-  Styling is simple CSS files imported at component or top-level (`src/App.css`, `src/index.css`).
-  UI text may be Vietnamese (see `SumCalculator.jsx` placeholders and error messages). Preserve language unless asked to internationalize.
-  Keep components small and focused—`SumCalculator.jsx` is the canonical example: local state, parseFloat-based validation, and inline error handling.

Integration points and dependencies

-  No backend or external APIs in the repo — this is purely client-side.
-  External deps are listed in `package.json` (React 19, react-scripts 5.0.1, testing-library packages). Avoid adding heavyweight infra unless requested.

Editing guidance and examples

-  To change UI text or behavior: edit `src/components/SumCalculator.jsx`. Example: validation lives in `handleCalculate()` and sets `error`/`sum` state.
-  To add a new component: create `src/components/YourComponent.jsx`, import its CSS (if needed), and register it in `src/App.jsx`.
-  To add tests: place them alongside components or under `src/__tests__` and use the existing testing-library deps. Run `npm test` to execute.

Common pitfalls to avoid (based on codebase)

-  Don't assume localization — strings are not wired to i18n. If changing text, search the repo for other Vietnamese strings before globalizing.
-  `parseFloat` is used for numeric parsing in `SumCalculator.jsx`; preserve or improve validation carefully because the UI relies on string inputs.
-  `react-scripts` controls build config; changes that require custom webpack should consider `eject` implications (see `README.md`).

When you commit changes

-  Keep commits small and focused (component change / style / test). Reference edited files in the commit message.

If something is unclear or you need additional context

-  Ask for which target browsers or Node versions to support, or whether to add CI, tests, or TypeScript. The repo currently has no CI config or `.github/` folder; adding CI is out-of-scope unless requested.

Files that exemplify important patterns

-  `src/components/SumCalculator.jsx` — local state, validation, UI text
-  `src/App.jsx` and `src/index.js` — standard CRA wiring
-  `package.json` — run/build/test scripts

If you (human) want changes merged

-  Provide the requested feature and at least one small test or manual validation step; I can add the patch and run tests locally.

---

If anything in this file is incomplete or you'd like more examples (tests, CI, TypeScript migration), tell me which area to expand.
