# Technical Requirements Document

## Project

**rev-add8** — Next.js App Router storefront for add8.

## Technology stack

- **Runtime**: Node.js (ES Modules, `"type": "module"`)
- **Language**: TypeScript `^6.0.3` (`strict: true`)
- **Framework**: Next.js `^16.4.6` (App Router) with React `^19.3.1`
- **Styling**: Tailwind CSS `^3.4.17` compiled to `public/add8.css` (`npm run styles`)
- **Database**: None (static catalog in `src/components/product-data.ts`; ephemeral client state)
- **Testing & QA**: Playwright `^1.65.1`, `pixelmatch` `^8.0.0`, `pngjs` `^7.0.0`, ESLint `^9.39.5`
- **Dev Tooling**: Agentation (`agentation` `^3.1.2`, `agentation-mcp` `1.3.2`)

## Architecture

The application renders a single App Router route (`src/app/page.tsx`) wrapped in `Add8Provider` (`src/components/add8-state.tsx`), which manages:

- Scroll progress bar, back-to-top button, navigation scroll spy (`activeNav`, `scrolled`), and `IntersectionObserver` `.reveal` / `.is-settled` choreography
- Overlay state (`menu`, `shop`, `cart`, `info`, `checkout`) and `Escape` / outside-click dismissal
- Interactive `essentialsData` selection (`nutrition`, `growth`, `immunity`, `energy`, `learning`, `happiness`, `care`) on "The infinite 8" (`src/components/essentials/essentials.tsx`, track geometry in `src/lib/utils/infinity-track.ts`) with a one-pass first-view tour, the essential → ingredient jump (`essentialIngredient`), and the `scoopIngredientsData` modal showcase
- Pack selection (`15` / `30`), cart line items, dual milestone progress (₹999 shipping / ₹1,799 5% bundle), upsell rail, promo codes (`ADD8FIRST`, `SUPER150`, `GROW20`), and feature-flagged checkout modal
- Keyword search routing and newsletter form validation

Static media assets live in `public/assets/` (`.svg`/`.png`/`.jpg`) and `public/media/` (`.webp`).

## Interfaces

- **Page route**: `GET /` (`src/app/page.tsx`)
- **Static stylesheet**: `GET /add8.css` (compiled from `src/app/globals.css` and loaded via `<link>` in `src/app/layout.tsx`)
- **Catalog data**: static, compiled from `src/components/product-data.ts` (no fetch)
- **Fonts**: Local `ARCO` (`.ttf`/`.woff`) and `Patrick Hand` (`.woff2`) files in `public/fonts/` declared in `src/app/fonts.css`
- **Dev MCP / Feedback**: `agentation-mcp server --host 127.0.0.1` (development only when `AGENTATION_ENABLED=true`)
- **External links**: `https://www.pugazhvi.com/` in `SiteFooter`

## Security

- No secrets, credentials, or user PII are stored or transmitted to a backend.
- `.env` is gitignored; `.env.example` only defines `AGENTATION_ENABLED=true`.
- `DevAgentation` is gated by `process.env.NODE_ENV === "development" && process.env.AGENTATION_ENABLED === "true"`.

## Performance

- Self-hosted `.woff2` fonts (`font-display: swap` / local preload) eliminate third-party font network latency.
- Automatic WebP negotiation via `next.config.ts` reduces image payload sizes while preserving fallback `.png`/`.jpg` assets.
- Pre-compiled `public/add8.css` avoids runtime CSS-in-JS overhead.
- Target layout and visual parity verified across 10 responsive breakpoints (`390px` to `1440px`).
