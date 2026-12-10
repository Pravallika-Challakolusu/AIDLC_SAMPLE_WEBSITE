# API Documentation

## External APIs

None. The application does not expose HTTP, GraphQL, gRPC, or WebSocket endpoints, and makes no outbound network requests.

## Internal Interfaces & Contracts

- **DOM Mount Contract**: `index.html` provides `<div id="root"></div>` (`index.html:9`), which `src/main.jsx:6` resolves via `document.getElementById("root")` and mounts `<App />`.
- **In-Page Anchor Navigation**:
  - `#top` — Hero section (`src/App.jsx:31`), targeted by `.brand` and `Home` nav link.
  - `#features` — Features section (`src/App.jsx:42`), targeted by `Features` nav link and `.hero-cta` button (`src/App.jsx:37`).
  - `#about` — About section (`src/App.jsx:54`), targeted by `About` nav link.
- **Structural Verification Contract**: `scripts/check.mjs:4` asserts that `src/App.jsx` contains the exact substrings `className="hero-heading"`, `className="hero-cta"`, `className="site-header"`, and `className="site-footer"`.
