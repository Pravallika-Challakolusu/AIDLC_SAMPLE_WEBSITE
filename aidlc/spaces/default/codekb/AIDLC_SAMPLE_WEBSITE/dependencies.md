# Dependencies

## External Dependencies

Declared in `package.json` (versions also cataloged in `technology-stack.md`):

- **Runtime (`dependencies`)**: `react` (`^19.2.0`), `react-dom` (`^19.2.0`)
- **Development (`devDependencies`)**: `vite` (`^7.2.6`), `@vitejs/plugin-react` (`^5.1.1`)
- **Node built-ins**: `node:fs` (used by `scripts/check.mjs`)

## Internal Module Dependency Graph

Adjacency list (`file -> [dependencies]`):

- `index.html` -> `src/main.jsx`
- `src/main.jsx` -> `react`, `react-dom/client`, `src/App.jsx`, `src/index.css`
- `src/App.jsx` -> `[]` (no explicit imports; relies on Vite automatic JSX runtime and global CSS classes)
- `src/index.css` -> `[]`
- `scripts/check.mjs` -> `node:fs`, `src/App.jsx` (read as text at test time)
- `vite.config.js` -> `vite`, `@vitejs/plugin-react`

No circular dependencies exist.
