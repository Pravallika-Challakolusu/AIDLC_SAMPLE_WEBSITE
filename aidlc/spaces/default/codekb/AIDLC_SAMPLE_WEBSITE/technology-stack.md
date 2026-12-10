# Technology Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Language | JavaScript (ESM / JSX) | ESNext | Application and script source |
| UI Framework | React (`react`, `react-dom`) | `^19.2.0` | Component rendering |
| Build Tool / Dev Server | Vite (`vite`) | `^7.2.6` | Dev server, HMR, static production build |
| Vite Plugin | `@vitejs/plugin-react` | `^5.1.1` | React JSX transform and Fast Refresh |
| Styling | Plain CSS (CSS Custom Properties) | CSS3 | Global design tokens and responsive layout |
| Package Manager / Scripts | npm (`package.json`, `package-lock.json`) | npm lockfile | Dependency management and script runner |
| Test Runner | Node.js (`node:fs`) | Runtime Node | Structural smoke check (`scripts/check.mjs`) |
