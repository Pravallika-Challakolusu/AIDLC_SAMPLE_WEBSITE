# Build Instructions: Hero Button Color

## Prerequisites

- Node.js 18 or later (Node v24.18.0 was used for the recorded run).
- npm, with the project's `package-lock.json` (the lockfile is used as-is).
- Run every command from the workspace root: `C:\workspaces\AIDLC_SAMPLE_WEBSITE`.

## Dependency Installation

```
npm ci
```

Installs the locked dependencies (React 19, Vite 7, @vitejs/plugin-react 5) into the git-ignored `node_modules/`. No dependency was added or changed by this intent. `npm ci` prints an advisory that `esbuild` has an install script that is not yet approved. It does not block the build; the recorded build succeeded with it in place.

## Environment Setup

- No environment variables, config files, or local services are required.
- No `.env` file is needed.

## Build Command

```
npm run build
```

Runs `vite build` and writes the production bundle to the git-ignored `dist/` directory. The recorded run produced `dist/index.html`, `dist/assets/index-*.css` (2.23 kB), and `dist/assets/index-*.js` (224.59 kB), in about 2 seconds.

## Build Verification

1. `npm run build` exits 0.
2. The built CSS (`dist/assets/index-*.css`) contains `#dc2626` (the default hero button background), `#b91c1c` (the hover background), and `#0e6b52` (the unchanged green accent). Check with a text search of the built CSS file.

## Test Commands

Unit-scoped tests for this intent (from `construction/code-generation/unit-test-instructions.md`):

```
node --test scripts/hero-cta.test.mjs
node scripts/check.mjs
```

The full project test script is `npm test`, which runs `node scripts/check.mjs`. The structural check is the same command, so `npm test` and `node scripts/check.mjs` give the same result for this project.

## Troubleshooting

- `'vite' is not recognized`: `node_modules/` is missing. Run `npm ci` first.
- The build fails on a missing module: delete `node_modules/`, then run `npm ci` again.
- `node --test` is not recognized: the Node version is older than 18. Upgrade Node.
- The `npm warn Unknown env config "devdir"` line is an npm configuration warning. It is not a build failure.
