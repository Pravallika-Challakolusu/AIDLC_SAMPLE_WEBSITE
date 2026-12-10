# Business Overview

## Purpose

**Lumen** (`aidlc-demo-website`) is a small, static React single-page application (SPA) built as a demonstration target for natural-language code edits in AI-DLC workflows. It is intentionally self-contained with no backend, authentication, or persistent state.

## Domain Context

- **Target users**: Developers and operators testing or demonstrating automated frontend changes.
- **Core value**: Provides clearly separated page sections (header, hero, feature cards, about, footer) and visible copy so isolated UI edits can be applied, verified, and reviewed with minimal blast radius.

## Key Functionality

- **Sticky navigation header** (`site-header`): Displays the `Lumen` brand link and primary anchor navigation (`Home`, `Features`, `About`).
- **Hero section** (`hero`): Presents the eyebrow label, main headline (`hero-heading`), description, and primary call-to-action button (`hero-cta`, "Learn more" linking to `#features`).
- **Feature cards** (`features`): Renders three static informational cards ("Plain sections", "Visible copy", "Small surface") in a responsive CSS grid.
- **About section** (`about`) & **Footer** (`site-footer`): Static explanatory copy and site attribution.
- **Structural smoke check**: `npm test` runs `scripts/check.mjs` to assert that key structural markers (`hero-heading`, `hero-cta`, `site-header`, `site-footer`) remain present in `src/App.jsx`.
