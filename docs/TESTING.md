# Testing Documentation

## Test Levels & Commands

| Check | Command | Purpose |
| --- | --- | --- |
| Lint | `npm run lint` | Runs ESLint (`eslint-config-next/core-web-vitals` + `typescript`) across `src/` and `tests/` |
| Typecheck | `npm run typecheck` | Generates Next.js types (`next typegen`) and runs `tsc --noEmit` in strict mode |
| Visual & Interaction Parity | `npm run verify:reference` | Runs `node tests/frontend-parity.mjs` with Playwright + Chrome + `pixelmatch` |

## Frontend Parity Suite (`tests/frontend-parity.mjs`)

- **Prerequisites**:
  - Local app running on `http://localhost:3000/` (or override via `ADD8_LOCAL_URL`).
  - Google Chrome installed (launched with `--disable-gpu --force-color-profile=srgb`, `deviceScaleFactor: 1`).
- **Viewports Tested**: `390`, `639`, `640`, `767`, `768`, `1023`, `1024`, `1279`, `1280`, `1440` (or pass specific widths as CLI arguments, e.g. `node tests/frontend-parity.mjs 390 1440`).
- **Environment Variables**:
  - `ADD8_REFERENCE_URL` (default: `https://add8.pugazhvi.com/`, or a local reference snapshot server such as `http://127.0.0.1:3101/`)
  - `ADD8_LOCAL_URL` (default: `http://localhost:3000/`)
  - `ADD8_PARITY_OUTPUT` (default: `artifacts/frontend-parity`)
- **Outputs**: Captures reference, local, and pixel-diff PNGs plus a JSON parity report in `artifacts/frontend-parity/` covering full-page layout, interactive states (cart, upsells, coupons, quick shop, search, essential selector, scoop modal, founder story, nutrition modal, newsletter), and frozen motion midpoints. Note: if `https://add8.pugazhvi.com/` presents an `hcdn-cgi/jschallenge` gate to headless Chrome, pass a non-gated reference URL via `ADD8_REFERENCE_URL`.

## Release Quality Gates

Before merging or deploying changes:

1. `npm run lint` exits `0`.
2. `npm run typecheck` exits `0`.
3. `npm run build` succeeds cleanly.
4. `npm run verify:reference` passes layout and interaction checks against the baseline.
