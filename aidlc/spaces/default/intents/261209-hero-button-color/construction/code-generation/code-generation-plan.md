# Code Generation Plan: Hero Button Color

## Summary

- Builds: red hero button (default `#dc2626`, hover `#b91c1c`), with nothing else restyled
- Touches: `src/index.css` (the `.hero-cta` and `.hero-cta:hover` rules) and a new test file `scripts/hero-cta.test.mjs`
- Tests: 5 requirement-driven unit tests (FR1, FR2, FR3, FR4, NFR1), run with Node's built-in test runner

## Context

- Requirements: `aidlc/spaces/default/intents/261209-hero-button-color/inception/requirements-analysis/requirements.md` (FR1-FR4, NFR1-NFR2)
- Brownfield project: the existing source is `src/App.jsx`, `src/index.css`, and `scripts/check.mjs`. Only the two `.hero-cta` rules change in CSS.
- Test strategy: Minimal. Testing posture: test-after (`aidlc engine testing-posture render`). Each applicable layer is implemented first, then its tests are written and run.
- No new dependencies. The tests use `node:test` and `node:assert`, which ship with Node.

## Plan Steps

- [x] Step 1: Verify the test runner. Confirm `node --test` runs on this machine and record the exact unit-scoped command in `unit-test-instructions.md`. (Runner readiness, before the first test.) Traces to: NFR2.
- [x] Step 2: Frontend behavior - implement the default color. In `src/index.css`, change `.hero-cta` `background` from `var(--accent)` to `#dc2626`. Leave every other declaration in that rule as it is. Traces to: FR1.
- [x] Step 3: Frontend behavior - implement the hover color. In `src/index.css`, change `.hero-cta:hover` `background` from `#0b5844` to `#b91c1c`. Traces to: FR2.
- [x] Step 4: Frontend behavior - write and run the tests after implementation. Create `scripts/hero-cta.test.mjs` with one test per requirement (FR1, FR2, FR3, FR4, NFR1). Run the unit-scoped command from `unit-test-instructions.md`. Traces to: FR1, FR2, FR3, FR4, NFR1.
- [x] Step 5: Existing structural check. Run `node scripts/check.mjs` and confirm it still passes. Traces to: NFR2.
- [ ] Step 6: Documentation and traceability. Write `code-summary.md` and `traceability.json` for this stage.

## Notes

- `src/App.jsx` is not changed. The approved requirements keep the markup as it is. The tests find the button by its `hero-cta` class name, so no `data-testid` attribute is added. This is a deliberate deviation from the stage's `data-testid` rule, recorded here so it is visible.
- The keyboard focus rule (`.hero-cta:focus-visible`, grouped with `.nav a:hover` and others) is not changed, per the answer to Q2. The code summary records its measured contrast on the new background.
- No coverage tool is configured for this project, so no coverage floor applies.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "express",
  "test_strategy": "minimal",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:cff7d75ead70300a3346098ff62caa3129571437ff17d6c28091c2ae9e854e86",
  "contract_sha256": "sha256:8dc162b647d4a0393008077356256bc796702bc876b60dcef87cbd9e02362c9f"
}
```
