# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Parents and caregivers of growing children**: Evaluating everyday nutrition mixes—especially for picky eaters—to understand ingredients, clinical credibility, and preparation before ordering 15-day or 30-day sachet packs.
- **Brand and engineering contributors**: Building and maintaining the add8 storefront in alignment with the official [Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf).

## Product Purpose

**rev-add8** is the Next.js and React storefront for **add8** (ADD8 Nutraceuticals / Pugazhvi), a superfood nutrition drink mix for growing kids. It presents the 7 Essentials for growing kids, clean-label formulation (zero refined sugar, zero preservatives), founder story, 3-step daily ritual (`Scoop`, `Stir`, `Enjoy`), FAQs, and pack ordering flow in a single responsive page.

## Positioning

A clinical-nutritionist-founded daily kids' drink mix (founded by Dr. Monisha Bakthavatsalam) that pairs Indian superfoods like Moringa and Amla with Algal DHA, Prebiotics, Probiotics, Folic Acid, Vitamins, and Minerals—making everyday nutrition playful and exciting for kids while earning parental trust.

## Operating Context

- Single-page storefront (`/`) designed for quick mobile and desktop browsing, interactive nutrient exploration, and sachet pack selection.
- Local verification via Playwright (`npm run verify:reference`) across 10 responsive widths (`390px`–`1440px`).
- Optional local UI feedback workflow in development via Agentation (`AGENTATION_ENABLED=true`).

## Capabilities and Constraints

- **Interactive nutrient & scoop explorers**: 7 Essentials from the Company Profile (`Nutrition`, `Growth`, `Immunity`, `Energy`, `Learning`, `Happiness`, `Care`) as beads on the Body and Mind loops of "The infinite 8" with the child at the crossing (an upright 8 on phones, ∞ from 1024 px), with a one-pass first-view tour that stops on hover, focus or any pick and a "See what's inside" link to the matching ingredient (approved by the client on 2026-12-10), plus an interactive overhead scoop diagram (`#scoop-science`) with 4 numbered hotspot pins and detail modals.
- **Product rail & quick shop**: product rail (`#products`) built from `src/components/product-data.ts`, plus Quick Shop pack selector (`Junior Superfood Starter` 15-Day Pack at ₹749, `Superfood Drink Mix` 30-Day Pack at ₹1,299).
- **Client-side cart, upsells & coupons**: Quantity controls, dual milestone progress bar (₹999 free priority delivery, ₹1,799 extra 5% bundle discount), upsell rail, promo codes (`ADD8FIRST`, `SUPER150`, `GROW20`), price breakdown, and feature-flagged checkout modal (`ADD8_FEATURES.placeOrder` and `ADD8_FEATURES.categories` currently disabled matching live).
- **Keyword search & newsletter**: Client-side section routing (`searchRoutes`) and email format validation (`#newsletter-form`).
- **Static media & self-hosted fonts**: Live SVG/WebP/PNG/JPG/GIF assets in `public/assets/` and `ARCO` / `Patrick Hand` fonts in `public/fonts/`.

## Brand Commitments

- **Brand name & personality**: `add8` — playful, energetic, approachable, balancing childlike playfulness with parental trust (parent brand **Pugazhvi** at `https://www.pugazhvi.com/`).
- **Primary Brand Reference**: [public/Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf) (Last Updated by Sambhav Studios), summarized in [docs/BRAND.md](docs/BRAND.md).
- **Logo & Logomark**: Lowercase `add8` wordmark with integrated `8` and two green dots above the `8`; standalone `8` with two green dots as the compact logomark. Both require `100 px` clear space on all sides and must never be stretched, rotated, recolored, or given drop shadows/gradients.
- **Binding Brand Book Identity**: Primary palette anchored by **Craving Blue** (`61%`) and **Bright Green** (`#61BB46`), grounded by **Chocolately Mischief** and **Vanilla Cream**, with **ARCO** (uppercase only) for headlines and **Patrick Hand** (sentence case only) for body text.

## Evidence on Hand

- Official brand guidelines in [public/Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf) and approved logo exports in `public/Logo/` (`SVG/`, `PNG/`, `JPG/`).
- Static product and nutrient copy in `src/components/product-data.ts`.
- Founder profile and story modal copy for Dr. Monisha Bakthavatsalam in `src/components/interactive-sections.tsx` and `src/components/panels.tsx`.
- Product photography, cutouts, and botanical leaf assets in `public/assets/` and `public/media/webp/`.
- No live backend API, database, or real payment gateway is connected.

## Product Principles

- **Clarity for busy parents**: Translate nutritional science into plain-language benefits and a simple 3-step daily ritual.
- **Playfulness meets parental trust**: Express vibrant, energetic kid appeal without sacrificing clinical credibility or legibility.
- **Zero hidden friction**: Surface pack pricing (₹749 / ₹1,299), free-shipping threshold (₹999+), and nutrition facts upfront.
- **Brand consistency**: Keep logo safe areas, color balance hierarchy, and typography case rules consistent across web, packaging, and merchandise.

## Accessibility & Inclusion

- Visible `:focus-visible` outlines (`2px` solid, `2px` offset) across all interactive controls.
- Full keyboard `Escape` dismissal for dropdowns, drawers, bottom sheets, and modals.
- `@media (prefers-reduced-motion: reduce)` disables scroll animations, floating/sheen keyframes, and panel transitions.
