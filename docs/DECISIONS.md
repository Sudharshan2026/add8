# Architecture Decision Records

## ADR-001: Pre-compiled Tailwind Stylesheet (`public/add8.css`)

- **Context**: Tailwind v3 utility classes and custom gradients/shadows needed identical color precision between `next dev` and `next build` / `next start`.
- **Decision**: Compile `src/app/globals.css` to `public/add8.css` via `npm run styles` (`predev` and `prebuild` hooks) and load it via `<link rel="stylesheet" href="/add8.css" precedence="default" />` in `src/app/layout.tsx`.
- **Consequences**: Developers must run `npm run styles` if editing styles while `next dev` is already running; production builds preserve exact CSS output.

## ADR-002: Direct Serving of Reference Assets (`public/assets/` & `public/data/`)

- **Context**: The updated live storefront serves `.webp` hero banners (`hero-banner-full.webp`, `hero-kids-product.webp`), `.svg` logo/product/category illustrations, `.png`/`.jpg`/`.gif` assets, and `data/products.json` directly under `assets/` and `data/`. Earlier `.png`/`.jpg` WebP rewrites risked 404s or pixel diffs for newly added PNGs.
- **Decision**: Serve all static assets directly from `public/assets/` and `public/data/` without Accept-header filename rewrites in `next.config.ts`.
- **Consequences**: `<img>` tags match the live reference asset paths 1:1 with zero missing-file rewrites or re-encoding drift.

## ADR-003: Client-Side Ephemeral Storefront State

- **Context**: The goal of `rev-add8` is faithful visual and behavioral recreation of `https://add8.pugazhvi.com/`.
- **Decision**: Keep cart, upsells, coupon calculations, checkout modal (behind `ADD8_FEATURES.placeOrder`), search routing, and newsletter validation entirely client-side inside `Add8Provider` (`src/components/add8-state.tsx`) with no backend or localStorage persistence.
- **Consequences**: Zero backend infrastructure required; cart state resets on page reload.

## ADR-004: Brand Book Typography & Palette Migration Complete

- **Context**: The live storefront (`add8.pugazhvi.com`) migrated from legacy `Fredoka`/`Nunito` tokens to the Brand Book palette (`#342C80`, `#61BB46`, `#FAF8F0`, `#FDF49B`, `#EDE2B8`, `#DFDEEF`, `#A3D6D9`, `#66322C`) and `ARCO` / `Patrick Hand` typography.
- **Decision**: Align `src/app/fonts.css`, `src/app/globals.css`, `tailwind.config.cjs`, and all storefront components with the live Brand Book implementation, keeping self-hosted `ARCO.ttf`, `ARCO.woff`, and `patrick-hand-latin-400-normal.woff2` in `public/fonts/`.
- **Consequences**: Live storefront parity and [DESIGN.md](../DESIGN.md) are now unified on the same visual system.

## ADR-005: Dev-Only Agentation Feedback Toolbar

- **Context**: Visual polish iterations benefit from element-level annotations synced to an AI coding agent.
- **Decision**: Render `DevAgentation` only when `NODE_ENV === "development"` and `AGENTATION_ENABLED === "true"`.
- **Consequences**: Production builds never bundle or expose the feedback toolbar.

## ADR-006: Product-First "Pouch Stage" Hero

- **Context**: The previous hero ("Adding goodness to growing years") never named the product, its age range, contents or price. The user named Gritzo and Spriggle as references alongside the Happi Loop shot; three mockups were reviewed on 2026-12-09.
- **Decision**: Ship "Pouch stage" in its own module, `src/components/hero/hero.tsx`: a product-naming H1, the pouch-and-glass image as the LCP element (`fetchPriority="high"`, `srcSet` 480/768/1200), decorative `aria-hidden` stickers whose facts are repeated in readable text, and the price taken from `agePricing` rather than hard-coded. Scalloped shapes come from a pure `scallopPath()` utility. A single overshoot curve, `--ease-spring`, is allowed for decorative stickers only.
- **Consequences**: CLS stays 0 and LCP is roughly unchanged (3.75 s vs 3.57 s in a throttled mobile trace); LCP is now bound by main-thread render delay, not image download. The images are placeholders to be replaced with real photography at the same sizes.

## ADR-007: 7 Essentials as "The infinite 8"

- **Context**: The "Tidy Arc" sunburst dome used glossy orbs, a 3D ribbon and card shadows that broke DESIGN.md's flat-colour rule, and its timed tour kept cycling. The Company Profile reads the 8 turned sideways as ∞, with the child as the eighth element. Plan and research: [essentials-redesign-plan.md](essentials-redesign-plan.md).
- **Decision**: Draw the seven essentials as beads on the Body and Mind loops of an SVG 8 (upright on phones, ∞ from 1024 px) in `src/components/essentials/essentials.tsx`, with the track geometry as pure functions in `src/lib/utils/infinity-track.ts`. The tour plays once on first view; "See what's inside" selects the matching ingredient through `essentialIngredient` in `product-data.ts`. The hero's cloud edge became the shared `CloudEdge` component.
- **Consequences**: The section is flat, brand-led and works without JavaScript (final state) and with reduced motion. The client approved it on 2026-12-10, and it shipped to production the same day. The child photo is still an AI placeholder.
