# Code Structure

## Package & Directory Layout

Single-package JavaScript ESM repository (`"type": "module"` in `package.json`):

```text
.
├── index.html          # SPA HTML shell (#root mount point)
├── package.json        # Package metadata, npm scripts, React/Vite deps
├── package-lock.json   # npm lockfile (skimmed)
├── vite.config.js      # Vite + @vitejs/plugin-react config
├── README.md           # Project overview and local run instructions
├── scripts/
│   └── check.mjs       # Structural smoke test for src/App.jsx
└── src/
    ├── main.jsx        # React DOM entrypoint
    ├── App.jsx         # Full page component and static features data
    └── index.css       # Global CSS tokens, layout, and responsive rules
```

## Source File Classification

| File | Category | Role |
|------|----------|------|
| `index.html` | Static/Asset | Document shell loading `/src/main.jsx` |
| `src/main.jsx` | Configuration | Mounts `<App />` in `<StrictMode>` to `#root` |
| `src/App.jsx` | Service/UI Component | Renders header, hero, features grid, about, footer |
| `src/index.css` | Static/Asset | `:root` palette tokens, component classes, media query |
| `scripts/check.mjs` | Test | Verifies required `className` markers in `src/App.jsx` |
| `vite.config.js` | Configuration | Configures Vite with `@vitejs/plugin-react` |
| `package.json` | Configuration | Build/test scripts and dependency manifest |

## Code Patterns

- **Functional React component**: `App` is a stateless default-exported function component using JSX without PropTypes or TypeScript.
- **Plain CSS class naming**: Semantic kebab-case classes (`.site-header`, `.hero`, `.hero-heading`, `.hero-cta`, `.card-grid`, `.site-footer`) styled via CSS custom properties in `:root`.
- **Hero button implementation**: Rendered in `src/App.jsx:37-39` (`<a className="hero-cta" href="#features">Learn more</a>`), styled in `src/index.css:102-115` (and focus rule at `src/index.css:67-71`), and asserted by `scripts/check.mjs:4`.
