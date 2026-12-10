# Unit Test Instructions: Hero Button Color

## Scope

One unit: the hero button styling. The tests live in `scripts/hero-cta.test.mjs` and check the requirements FR1, FR2, FR3, FR4, and NFR1. One test per requirement, at the unit level, since the change is CSS and one static markup check.

## Test Framework

- Node's built-in test runner (`node:test`) and `node:assert/strict`. No new dependency is installed.
- Requires Node.js 18 or later (the version that ships `node --test`).
- The tests read `src/index.css` and `src/App.jsx` as text. They do not render the page or need a browser.

## Unit-Scoped Commands

Run these from the workspace root, exactly as written:

```
node --test scripts/hero-cta.test.mjs
```

Structural check (existing project test, run as its single file so it stays scoped to this unit's requirement NFR2):

```
node scripts/check.mjs
```

Do not use `npm test` here: it runs the whole project's test script, which is outside this unit's scope.

## Expected Results

- `node --test scripts/hero-cta.test.mjs`: 5 tests pass (FR1, FR2, FR3, FR4, NFR1).
- `node scripts/check.mjs`: exits 0 (NFR2).

## Coverage

No coverage tool is configured for this project, so there is no coverage target. The requirement-driven test count is the measure: one test per requirement, plus the happy-path floor for the single component (the hero button).

## Test Data

- Expected colors come from the requirements: default `#dc2626`, hover `#b91c1c`, accent `#0e6b52`, label `--accent-ink` `#f7fff9`.
- The NFR1 test computes the WCAG 2.1 contrast ratio from these hex values. It does not need an external library.

## Mocking

None needed. The tests use the real files.
