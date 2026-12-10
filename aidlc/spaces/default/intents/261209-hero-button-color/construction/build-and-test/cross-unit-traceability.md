# Cross-Unit Traceability: Hero Button Color

## Verdict

PASS. Every upstream requirement ID is covered by a built file. There are no uncovered IDs and no orphans. The run was the `aidlc engine sensor-traceability --stage build-and-test` check.

This is a traceability verdict only. It shows that each requirement is built and tested at the file level. It does not show that the browser behavior works. See the browser gap below.

## Per-ID Coverage

| Requirement ID | Covered | Built in (owning stage and file) | Verification |
|----------------|---------|----------------------------------|--------------|
| FR1 | Yes | code-generation: `src/index.css` | Unit test FR1 (source text). Browser check not run. |
| FR2 | Yes | code-generation: `src/index.css` | Unit test FR2 (source text). Browser check not run. |
| FR3 | Yes | code-generation: `scripts/hero-cta.test.mjs` | Unit test FR3 (token and eyebrow rule). Nav hover is unchanged in the diff. Browser check not run. |
| FR4 | Yes | code-generation: `src/App.jsx` | Unit test FR4 (markup). Click-scroll browser check not run. |
| NFR1 | Yes | code-generation: `scripts/hero-cta.test.mjs` | Unit test NFR1 (contrast 4.74:1 and 6.36:1). |
| NFR2 | Yes | code-generation: `scripts/check.mjs` | `node scripts/check.mjs` exit 0. |

Owning stage for every row: Code Generation (per-unit stage-level; express has no Units).

## Uncovered Elements

None.

## Gaps Raised at the Approval Gate

- Browser checks: FR1, FR2, FR3 (computed colors), and FR4 (click scroll) are covered by source-level tests only. No real browser engine ran them. The Build and Test summary marks these targets `Unverified` (browser). They are not failures and are raised for the person to decide.
- Keyboard focus style (`.hero-cta:focus-visible`) is out of scope (Q2). It is not a requirement, so it does not appear as an uncovered ID.
