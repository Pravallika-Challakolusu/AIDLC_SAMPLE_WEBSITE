# Component Inventory

## App

- **Location**: `src/App.jsx`
- **Responsibility**: Renders the complete Lumen page (`site-header`, `hero` with `.hero-cta`, `features` card grid from static `features` array, `about`, and `site-footer`).
- **Dependencies**: React JSX runtime (implicit via `@vitejs/plugin-react`), CSS classes from `src/index.css`.

## Main Entrypoint

- **Location**: `src/main.jsx` (loaded by `index.html`)
- **Responsibility**: Bootstraps the React application by mounting `<App />` inside `<StrictMode>` onto `#root` and importing the global stylesheet.
- **Dependencies**: `react` (`StrictMode`), `react-dom/client` (`createRoot`), `src/App.jsx`, `src/index.css`.

## Global Stylesheet

- **Location**: `src/index.css`
- **Responsibility**: Defines `:root` design tokens (`--ink`, `--muted`, `--paper`, `--card`, `--line`, `--accent`, `--accent-ink`), layout and typography rules, `.hero-cta` base/hover/focus-visible styles, and responsive `@media (max-width: 800px)` overrides.
- **Dependencies**: None (pure CSS).

## Structure Check Script

- **Location**: `scripts/check.mjs`
- **Responsibility**: Smoke-tests `src/App.jsx` via `npm test` by asserting the presence of four required `className` markers (`hero-heading`, `hero-cta`, `site-header`, `site-footer`).
- **Dependencies**: Node.js built-in `node:fs` (`readFileSync`), `src/App.jsx`.

## Vite Build Configuration

- **Location**: `vite.config.js` (with `package.json` and `index.html`)
- **Responsibility**: Configures Vite dev server, preview server, and production bundle (`dist/`) with React plugin support.
- **Dependencies**: `vite`, `@vitejs/plugin-react`.
