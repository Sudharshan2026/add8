# Architecture

## Project

**rev-add8** — Next.js App Router storefront for **add8** (superfood nutrition drink mix for growing kids).

## System overview

The application is a single-route Next.js (`^16.4.6`) + React (`^19.3.1`) web app served from `src/app/page.tsx`:

- **Layout & Assets (`src/app/layout.tsx`, `src/app/fonts.css`, `public/`)**:
  - Loads pre-compiled Tailwind CSS (`public/add8.css`) built from `src/app/globals.css` using Brand Book tokens (`#342C80`, `#61BB46`, `#FAF8F0`, `#FDF49B`, `#EDE2B8`, `#DFDEEF`, `#A3D6D9`, `#66322C`).
  - Self-hosts `ARCO` (`.ttf`/`.woff`) and `Patrick Hand` (`.woff2`) fonts in `public/fonts/`.
  - Serves `public/assets/` (`.svg`, `.png`, `.jpg`) and `public/media/` directly.
  - Conditionally mounts `DevAgentation` in `development` when `AGENTATION_ENABLED=true`.
- **Client State (`src/components/add8-state.tsx`)**:
  - `Add8Provider` wraps the page and coordinates scroll progress bar, back-to-top visibility, scroll spy (`activeNav`, `scrolled`), `IntersectionObserver` `.reveal` / `.is-settled` choreography, overlays (`menu`, `shop`, `cart`, `info`, `checkout`), 7 Essentials selection & one-pass first-view tour, essential → ingredient jump, scoop ingredient detail modal, cart items, dual milestone progress (₹999 shipping / ₹1,799 5% bundle), promo coupons (`ADD8FIRST`, `SUPER150`, `GROW20`), keyword search routing, newsletter validation, and toast notifications.
- **UI Composition (`src/components/`)**:
  - `site-header.tsx`: Scroll progress bar, sticky pill navbar, desktop shop dropdown, search panel, and animated cart badge.
  - `hero/hero.tsx`: `Hero` ("Pouch stage"): category badge, product-naming H1, pouch-and-glass LCP image on a scallop disc with decorative ingredient stickers, Shop button with the `agePricing` price anchor, "left out" chips, trust row (130+ years council), cloud edge and claims belt.
  - `essentials/essentials.tsx`: `Essentials` ("The infinite 8": the seven essentials on the Body and Mind loops of an 8 around the child; upright on phones, ∞ from 1024 px). Track geometry in `src/lib/utils/infinity-track.ts`.
  - `founder/founder.tsx`: `Founder` (`#our-story`): Craving Blue band with Dr Monisha's portrait, credentials and quote, and the Governing Council summary with a link to `/our-story#council`.
  - `interactive-sections.tsx`: `ShopBanner` (closes on the slogan "Adding goodness to growing years.").
  - `cloud-edge.tsx`: `CloudEdge`, the paper scallop strip shared by the hero and the 7 Essentials band.
  - `showcase-sections.tsx`: `TrustMarquee`, feature-flagged `CategoriesSection`, `ProductsSection` (product rail from `product-data.ts`), and `ScoopScience` (benefit orbit around the scoop bowl; four ingredient boxes highlight the benefits they support).
  - `sections.tsx`: `Benefits` (`#why-add8`), `Pillars` (4 Powerful Pillars), and `DailyRitual` (`#how-it-works`).
  - `panels.tsx` & `cart-items.tsx`: `Backdrop`, `MobileMenu`, `QuickShop`, `CartDrawer` (upsells, coupons, breakdown), `InfoDialog` (the full label sheet, with an age switch, and the ingredient detail), `CheckoutModal`, `BackToTop`, and `Toast`.
  - `site-footer.tsx`: FAQ section (`#faqs`), full label trigger, newsletter form, and Pugazhvi link.
- **Shared utilities (`src/lib/utils/`)**:
  - `scallop.ts`: `scallopPath(bumps)` builds the SVG path for scalloped stickers and discs; throws on fewer than 3 or non-integer bumps.
- **Media Assets (`next.config.ts`)**:
  - Serves all static assets directly from `public/assets/` and `public/media/`. Hero images are sized WebP exports in `public/media/nutrition-hero/` (`pouch-glass-{480,768,1200}.webp` is the LCP image).

## Boundaries

- **Frontend**: Self-contained Next.js App Router UI with client-side state only.
- **Backend / Database**: None. Catalog data (`essentialsData`, `packs`) is static in `src/components/product-data.ts`; cart and form state are ephemeral in memory.
- **External Services**: Outbound brand link to `https://www.pugazhvi.com/`. No runtime third-party APIs.
- **Development Tooling**: Local `agentation-mcp` server (`127.0.0.1`) for UI feedback annotations; Playwright + Chrome parity suite (`tests/frontend-parity.mjs`).

## Decisions

Architecture Decision Records are documented in [docs/DECISIONS.md](docs/DECISIONS.md) and `.agents/memory/tech-decisions.md`.
