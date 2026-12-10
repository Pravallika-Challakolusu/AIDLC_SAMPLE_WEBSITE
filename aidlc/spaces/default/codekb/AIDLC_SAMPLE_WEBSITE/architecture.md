# Architecture

## Architecture Analysis

### System Overview

Lumen is a client-side static single-page React application bundled by Vite. All content is static and defined directly in `src/App.jsx`, styled by a single global stylesheet (`src/index.css`), and mounted into `index.html` via `src/main.jsx`.

### Architectural Style

- **Static Client-Side Monolithic SPA**: Single npm package, zero backend services, zero runtime API calls, and zero client-side routing library. Navigation uses native HTML fragment identifiers (`#top`, `#features`, `#about`).

### Component Relationships

```mermaid
flowchart TD
    HTML[index.html] --> Main[src/main.jsx]
    Main --> App[src/App.jsx]
    Main --> CSS[src/index.css]
    Vite[vite.config.js] -.->|bundles| HTML
    Check[scripts/check.mjs] -.->|reads and validates| App
```

Text fallback: `index.html` loads `src/main.jsx`, which mounts `src/App.jsx` and imports `src/index.css`. `vite.config.js` bundles the application into static assets under `dist/`. `scripts/check.mjs` reads `src/App.jsx` to verify required CSS class markers.

### Data Flow

- **Unidirectional static rendering**: A module-scoped constant array (`features` in `src/App.jsx`) is mapped into `<article className="card">` elements during render. There is no mutable React state, props drilling, context, or external data fetching.

### Key Design Decisions

- **Single-component layout (`src/App.jsx`)**: Keeps the entire page markup in one 67-line file. Trade-off: fast discovery and low indirection for small edits, at the cost of scalability if the page grows.
- **Global CSS with `:root` custom properties (`src/index.css`)**: Centralizes palette tokens (`--ink`, `--muted`, `--paper`, `--card`, `--line`, `--accent`, `--accent-ink`) with a single responsive breakpoint (`@media (max-width: 800px)`). Trade-off: zero CSS-in-JS runtime overhead, but shared tokens like `--accent` couple unrelated elements (`.eyebrow`, `.hero-cta`, `.nav a:hover`).
- **Security & compliance posture**: No user input handling, no network requests, no secrets, and no `dangerouslySetInnerHTML` usage; attack surface is limited to static asset hosting and build-time npm dependencies.

### Improvement Opportunities

- Decouple `.hero-cta` colors from the global `--accent` token (or introduce dedicated button tokens) and replace the hard-coded `#0b5844` hover value (`src/index.css:114`).
- Fix `.hero-cta:focus-visible` (`src/index.css:67-71`) so keyboard focus does not set text color equal to background color.

## Interaction Diagrams

### Page Load and In-Page Navigation

```mermaid
sequenceDiagram
    participant Browser
    participant IndexHTML as index.html
    participant MainJSX as src/main.jsx
    participant AppJSX as src/App.jsx
    participant Styles as src/index.css

    Browser->>IndexHTML: Request page
    IndexHTML->>MainJSX: Load ES module
    MainJSX->>Styles: Apply global styles
    MainJSX->>AppJSX: Mount App in #root (StrictMode)
    AppJSX-->>Browser: Render header, hero, features, about, footer
    Browser->>Browser: User clicks .hero-cta (#features) -> scroll to #features
```

Text fallback: The browser loads `index.html`, which executes `src/main.jsx`. `src/main.jsx` loads `src/index.css` and mounts `src/App.jsx` inside `#root` under React `StrictMode`. Clicking `.hero-cta` triggers native browser anchor scrolling to `#features`.
