# Requirements: Hero Button Color

## Intent Analysis

The goal is to make the hero call-to-action button stand out in red. The button is the "Learn more" link (`a.hero-cta`, `href="#features"`) in the hero section of the Lumen single-page site (`src/App.jsx`, styled in `src/index.css`). The change is visual only. Behavior, text, and link target stay the same.

Request type: enhancement (visual styling).
Scope: single component (the hero button), with CSS-only changes.
Complexity: simple.

## Functional Requirements

### FR1. Default button color

The hero button background is bright red `#dc2626` in its default (non-hover) state.

- Given the home page is loaded and the hero button is not hovered or focused,
- When its computed `background-color` is read,
- Then it equals `rgb(220, 38, 38)`.

### FR2. Hover color

On hover, the hero button background becomes a darker red `#b91c1c`.

- Given the pointer is over the hero button,
- When its computed `background-color` is read,
- Then it equals `rgb(185, 28, 28)`.
- Given the pointer leaves the button,
- Then the background returns to `rgb(220, 38, 38)`.

### FR3. Only the hero button changes color

The green accent (`#0e6b52`, `--accent`) stays on every other element that uses it: the hero eyebrow label and the navigation link hover color.

- Given the home page is loaded,
- When the computed color of the hero eyebrow label and the navigation link hover color are read,
- Then both still equal `#0e6b52`.

### FR4. Button behavior and content are unchanged

The hero button keeps its text ("Learn more"), its `href="#features"` target, its size, and its position in the hero section.

- Given the user activates the hero button,
- When the click completes,
- Then the page scrolls to the `#features` section, as it does today.

## Non-Functional Requirements

### NFR1. Label contrast

The button label meets WCAG 2.1 AA contrast for normal text: at least 4.5:1 against the default background (`#dc2626`) and against the hover background (`#b91c1c`).

- Verification: measure the label color from `src/index.css` against both backgrounds. The label color itself is not changed by this work.

### NFR2. Structural smoke check keeps passing

`npm test` (`scripts/check.mjs`) still passes. That check looks only for the `hero-heading`, `hero-cta`, `site-header`, and `site-footer` class names in `src/App.jsx`, so a CSS-only change must not remove them.

## Constraints

- Change only the hero button rules in `src/index.css` (`.hero-cta` and `.hero-cta:hover`). Do not change the shared `--accent` token.
- No new dependencies and no new files beyond the edit itself.
- Do not change `src/App.jsx` markup for this work.

## Assumptions

- **A1 [assumption]**: "Darker red on hover" means `#b91c1c`, one step darker than `#dc2626`. The shade was not specified. Confirm at the approval gate.
- **A2 [assumption]**: The button label color stays as it is today. Its contrast is checked under NFR1, not changed.

## Out of Scope

- The keyboard focus style (`.hero-cta:focus-visible`, `src/index.css` lines 67-71). Per the answer to Q2, it is left unchanged. It currently sets the label color to the green accent. The label may not read well on the new red background, and it stays a known limitation.
- Changing the shared `--accent` token, the hero eyebrow label, or the navigation hover color (per the answer to Q3).
- Any other button, card, or section on the page.
- Replacing the hard-coded green hover value in other rules.

## Open Questions

- None blocking. A1 is the only item to confirm at the gate.
- Follow-up (not part of this intent): the focus style limitation above could be fixed in a later change.

## Traceability Summary

| Requirement | Source (answer) | Verification |
|-------------|-----------------|--------------|
| FR1 | Q1: A | Computed default background |
| FR2 | Q2: B, A1 | Computed hover background |
| FR3 | Q3: A | Computed colors of eyebrow and nav hover |
| FR4 | Initial request (no behavior change) | Click test |
| NFR1 | Accessibility baseline | Contrast measurement |
| NFR2 | Existing smoke check | `npm test` |
