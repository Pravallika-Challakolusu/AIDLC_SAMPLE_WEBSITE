# Build and Test Summary: Hero Button Color

## Overall Status

- Build: success (`npm ci` then `npm run build`, both exit 0).
- Unit tests: 5 of 5 pass (`node --test scripts/hero-cta.test.mjs`, exit 0).
- Structural check: pass (`node scripts/check.mjs`, exit 0).
- Failures: none.
- Browser checks: not run. See "Browser Evidence" below.

## Prerequisites

- Node.js 18 or later (v24.18.0 used). `npm ci` from the lockfile.
- See `build-instructions.md` for the full commands.

## Test Type Inventory

| Test type | Generated? | Notes |
|-----------|------------|-------|
| Unit (requirement-driven, Minimal strategy) | Yes | 5 tests in `scripts/hero-cta.test.mjs`, from Code Generation. |
| Structural smoke check (NFR2) | Yes | `scripts/check.mjs`, existing project test. |
| Build verification | Yes | `npm run build`, plus a text check of the built CSS. |
| Integration tests | No | Minimal strategy (`integration-test-instructions.md` not written). |
| Performance tests | No | No performance NFR in the requirements. |
| Security tests | No | No security NFR in the requirements. |
| Browser / end-to-end tests | No | Not in Minimal strategy. See the Browser Evidence section. |

## Coverage Expectations

- No coverage tool is configured. The express scope adds no coverage floor.
- Unit: one requirement-driven test per requirement (FR1, FR2, FR3, FR4, NFR1), plus the structural check (NFR2).

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|-----------|--------|----------|--------|----------|--------------|---------|
| T-FR1 | requirements.md, FR1 (default background) | Computed `rgb(220, 38, 38)` (`#dc2626`) | `.hero-cta` background is `#dc2626` in `src/index.css` and in the built CSS | Unit test FR1 pass; built CSS contains `dc2626` | build-and-test | Unverified (browser: the computed style was not read in a real browser) |
| T-FR2 | requirements.md, FR2 (hover background) | Computed `rgb(185, 28, 28)` (`#b91c1c`) on hover; back to `#dc2626` after leave | `.hero-cta:hover` background is `#b91c1c` in `src/index.css` and in the built CSS | Unit test FR2 pass; built CSS contains `b91c1c` | build-and-test | Unverified (browser: hover state not exercised in a real browser) |
| T-FR3a | requirements.md, FR3 (eyebrow label) | Computed `#0e6b52` | `.eyebrow` uses `color: var(--accent)`; `--accent` is `#0e6b52`; rule unchanged in the diff | Unit test FR3 pass | build-and-test | Unverified (browser: computed color not read in a real browser) |
| T-FR3b | requirements.md, FR3 (nav link hover) | Computed `#0e6b52` on hover | `.nav a:hover` uses `color: var(--accent)`; rule unchanged in the diff | Source inspection of `src/index.css` lines 64-68 and the git diff (only `.hero-cta` lines changed) | build-and-test | Unverified (browser: hover state not exercised in a real browser) |
| T-FR4a | requirements.md, FR4 (markup unchanged) | `hero-cta` class, `href="#features"`, text "Learn more" | Present in `src/App.jsx` | Unit test FR4 pass | build-and-test | Met |
| T-FR4b | requirements.md, FR4 (click scrolls to `#features`) | Page scrolls to `#features` on activation | Not exercised | None (needs a browser) | build-and-test | Unverified (browser: click and scroll not run in a real browser) |
| T-NFR1a | requirements.md, NFR1 (label contrast on default) | At least 4.5:1 for `#f7fff9` on `#dc2626` | 4.74:1 | Unit test NFR1 pass (WCAG 2.1 formula from the hex values) | build-and-test | Met |
| T-NFR1b | requirements.md, NFR1 (label contrast on hover) | At least 4.5:1 for `#f7fff9` on `#b91c1c` | 6.36:1 | Unit test NFR1 pass | build-and-test | Met |
| T-NFR2 | requirements.md, NFR2 (structural check) | `node scripts/check.mjs` exits 0 | Exit 0, "Lumen page structure is present." | Command output recorded in `test-results.md` | build-and-test | Met |
| T-CI | Testing Contract, CI execution before merge | N/A: the plan runs no CI Pipeline (`ci-pipeline` is SKIP in `aidlc-state.md`) | Not applicable | Plan record: `[ ] ci-pipeline — SKIP` | build-and-test | N/A (the plan runs no CI Pipeline) |
| T-COV | Testing Contract, coverage floor | N/A: express scope adds no coverage floor and no coverage tool is configured | Not applicable | Testing Contract `scope_floor` for express | build-and-test | N/A (express adds no coverage floor) |

## Readiness Assessment

- Build-ready: yes. The build passes and the bundle contains the new colors.
- Test-ready: yes for the unit and structural checks. Browser behavior is not yet tested (see below).
- Deployment-ready: not assessed. Deployment is outside this intent's scope.

## Browser Evidence

No real browser engine ran any check in this stage. The unit tests read source text, so they show the CSS and markup are correct. They do not show the computed colors, the hover state, or the click scroll in a browser. The browser-dependent targets (T-FR1, T-FR2, T-FR3a, T-FR3b, T-FR4b) are `Unverified`, not `Met`. Their only gap is that no browser ran them, so this is raised at the approval gate and is not treated as a failure.

## Known Limitations

- Keyboard focus style is unchanged (Q2). `.hero-cta:focus-visible` still sets the label to `#0e6b52`. On `#dc2626` that is 1.34:1, which is hard to read. It is an accepted limitation and a candidate for a follow-up change.
- The browser checks above have not been run. A short check in a real browser (default color, hover color, click scroll) would close them.
- `npm ci` reports an unapproved `esbuild` install script. It does not block the build.
