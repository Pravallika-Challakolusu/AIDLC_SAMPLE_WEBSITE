# Code Summary: Hero Button Color

## Files Created or Modified

- `src/index.css` (modified): `.hero-cta` background changed from `var(--accent)` to `#dc2626`; `.hero-cta:hover` background changed from `#0b5844` to `#b91c1c`. No other declaration changed.
- `scripts/hero-cta.test.mjs` (created): 5 requirement-driven unit tests (FR1, FR2, FR3, FR4, NFR1).
- `aidlc/.../code-generation-plan.md` (checkboxes ticked for Steps 1-5 only).

Not changed: `src/App.jsx`, `package.json`, `package-lock.json`, `vite.config.js`, `.gitignore`, `AGENTS.md`, `README.md`.

## Key Implementation Decisions

- Changes are limited to the two `.hero-cta` rules. The shared `--accent` token is untouched, so the eyebrow label and navigation hover keep the green accent (FR3).
- The tests use Node's built-in `node:test`. No dependency was added.
- The tests read `src/index.css` and `src/App.jsx` as text through paths built from `import.meta.url`, so they run from any working directory.
- The button is found by its `hero-cta` class name in the tests. No `data-testid` attribute was added, because the approved requirements keep `src/App.jsx` unchanged. This is the deviation recorded in the plan.

## Test Coverage Summary

| Test | Requirement | Result |
|------|-------------|--------|
| Default background is `#dc2626` | FR1 | Pass |
| Hover background is `#b91c1c` | FR2 | Pass |
| `--accent` stays `#0e6b52`; `.eyebrow` still uses it | FR3 | Pass |
| Markup keeps `hero-cta`, `#features`, and "Learn more" | FR4 | Pass |
| Label color meets WCAG AA (4.5:1) on both backgrounds | NFR1 | Pass |

- `node --test scripts/hero-cta.test.mjs`: 5 of 5 passed (Node v24.18.0).
- `node scripts/check.mjs` (NFR2): exit 0.

## Measured Contrast (WCAG 2.1)

- Label `#f7fff9` on default `#dc2626`: 4.74:1 (passes AA at 4.5:1).
- Label `#f7fff9` on hover `#b91c1c`: 6.36:1.

## Known Limitation: Keyboard Focus Style (not changed, per Q2)

The `.hero-cta:focus-visible` rule still sets the text color to the green accent `#0e6b52`.

- Before this change: green on green, 1.00:1 (label effectively invisible on keyboard focus).
- After this change: green on red, 1.34:1 (label still hard to read on keyboard focus).

The person chose to leave this rule unchanged. It stays a known limitation and a candidate for a later change.

## Deviations From the Plan

- None in the build. The `data-testid` deviation was recorded in the plan before the build began.

## Tests Written but Not Executed

- None.
