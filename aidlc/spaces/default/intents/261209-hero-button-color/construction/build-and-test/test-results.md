# Test Results: Hero Button Color

## Environment

- Machine: Windows (win32 10.0.26300), PowerShell.
- Node.js: v24.18.0.
- Working directory: `C:\workspaces\AIDLC_SAMPLE_WEBSITE`.

## Build

| Command | Exit code | Result |
|---------|-----------|--------|
| `npm ci` | 0 | Installed 65 packages from the lockfile. `esbuild` install-script advisory only. 0 vulnerabilities reported. |
| `npm run build` | 0 | `vite build` succeeded: 29 modules, `dist/assets/index-*.css` 2.23 kB, `dist/assets/index-*.js` 224.59 kB. |

Build status: success.

An earlier `npm run build` (before `npm ci`) failed with `'vite' is not recognized`, because `node_modules/` was not installed. It was not a code failure. It was resolved by `npm ci`, and the build was then rerun and passed.

Built CSS check: `dist/assets/index-*.css` contains `dc2626`, `b91c1c`, and `0e6b52` (regex search, all three present).

## Unit Tests

| Command | Exit code | Total | Passed | Failed | Skipped |
|---------|-----------|-------|--------|--------|---------|
| `node --test scripts/hero-cta.test.mjs` | 0 | 5 | 5 | 0 | 0 |

Tests run:

- FR1: `.hero-cta` default background is `#dc2626`. Pass.
- FR2: `.hero-cta:hover` background is `#b91c1c`. Pass.
- FR3: `--accent` is `#0e6b52` in `:root`, and `.eyebrow` uses `color: var(--accent)`. Pass.
- FR4: `src/App.jsx` keeps the `hero-cta` class, the `#features` href, and the "Learn more" text. Pass.
- NFR1: label `#f7fff9` meets WCAG 2.1 AA (4.5:1) against `#dc2626` and `#b91c1c`. Pass.

## Structural Check

| Command | Exit code | Result |
|---------|-----------|--------|
| `node scripts/check.mjs` (`npm test`, NFR2) | 0 | "Lumen page structure is present." |

## Coverage

No coverage tool is configured. The express scope adds no coverage floor. Coverage: not measured.

## Browser Evidence

No real browser engine was run in this stage. The unit tests read the CSS and JSX source text. They do not read computed styles, hover state, or click behavior in a browser. The requirements' FR1, FR2, FR3 (computed colors), and FR4 (click scrolls to `#features`) need a real browser to be shown as Met. See `build-and-test-summary.md` and the Target Verification Matrix.

## Failures

None.

## Loop-Back Log

None. No failure triggered a loop-back.

## Notes

- Verified contrast values (from the NFR1 test): label on `#dc2626` is 4.74:1, label on `#b91c1c` is 6.36:1.
- Known limitation (carried from Code Generation, not a test failure): the keyboard focus rule `.hero-cta:focus-visible` still sets the label to `#0e6b52`. On the red background that gives 1.34:1. This was accepted as out of scope (Q2).
