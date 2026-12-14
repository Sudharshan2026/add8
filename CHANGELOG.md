# Changelog

## On hold (reminders)

From the 2026-12-07 impeccable critique (`.impeccable/critique/`, proposal in [docs/design-reviews/critique-fixes-round-1.md](docs/design-reviews/critique-fixes-round-1.md)):

- **P0 · Age vs pack size.** The quick-shop sheet sells "15-day trial / 30-day best value", but those are really the 3–7 yrs (10 g) and 8–12 yrs (15 g) Chocolate SKUs (`packs` in `src/components/product-data.ts`). Neither the sheet nor the cart line shows age. Open question: does each age come in one pack size only?
- **Cart drawer.** The free-delivery progress line, "notify me when orders open" waitlist (needs a real email destination), and trust line under the total are all pending. The return window conflicts: the footer says 14-day, the checkout says 7-day.
- **Placeholder photos to replace before launch.** The 7 Essentials child photo (`public/media/webp/essentials-boy-cutout.webp`, used in the 8's crossing and the dot row) is AI-generated, as are the hero, ingredient, ritual and founder images. Real photography for the child: head and shoulders, square crop.
- **Story page headshots.** The `/our-story` council cards use initial monograms until real headshots arrive.

## Unreleased

- **Repository cleanup** (branch `chore/repo-cleanup`, 2026-12-14). Moved 66 unused or outdated files to a local, git-ignored `archive/` folder (index in `archive/README.md`): the founder, hero, nav and tidy-up mockups in `public/`, the unused `public/data/products.json` catalog, 39 images no page references, a duplicate Company Profile PDF, two superseded plans, old concept artifacts and a chat transcript. Tracked files stay in git history. Docs that pointed at them, and the stale WebP rewrite notes in `docs/API.md` and `docs/DEPLOYMENT.md`, were corrected.

- **Founder section back on a Craving Blue band** (branch `feature/founder-letter-label`, 2026-12-11). A first version wrote it as a letter from Dr Monisha with a signature; the client did not like it. The section now has the quote, credentials and "Read our story" on Craving Blue between paper cloud edges, plus the Governing Council, which the client liked: the portrait is round again, and the section is now the "Triptych" from the founder layout lab (`public/founder-mockups/`): founder on the left, portrait in the middle, and the Governing Council on the right ("130+ years", "This is not an advisory board. This is a covenant." and a "Meet the Governing Council" button that opens the council section of `/our-story`). About 660px tall on desktop, down from 985px. Moved to `src/components/founder/founder.tsx`.
- **Nutrition facts pop-up redesigned as "The full label"**: a bottom sheet on phones (drag down to close) and a right-hand sheet from 768 px. An age switch shows the 10 g or 15 g sachet; nutrients are grouped by the four pillars with their essential colours; then ingredients, flavours, allergens, how to make it and a proposed-formula note. "View full nutrition facts" in an ingredient's detail now opens the label at that ingredient's pillar. The "Explore the full label" button is unchanged.
- **Content to confirm before launch:** the founder portrait is an AI placeholder; per-sachet values for each age, the vitamins and minerals amounts and the allergens are still to come from testing and the FSSAI label.

## 2026-12-11: Production redeployed from `master`

- All feature branches are merged into `master` (`git branch --no-merged master` is empty). Production on Vercel (https://rev-add8.vercel.app) was redeployed from `master` and serves "The infinite 8".
- The production site is now public. Deployment Protection, noted as on in the first Vercel entry below, no longer asks for a Vercel login.
- Client feedback: the client really liked the 7 Essentials section. It stays the reference for how the other sections should look and feel (recorded in `DESIGN.md` and `.agents/memory/feedback-history.md`).
- Docs: `README.md` and `docs/DEPLOYMENT.md` now cover deploying, checking and rolling back on Vercel.

## 2026-12-10: "The infinite 8" released

- Merged `feature/essentials-redesign` into `master` and deployed it to Vercel production (https://rev-add8.vercel.app). The client approved the new 7 Essentials section and liked it; treat it as the reference for future sections (refine, don't reinvent).
- Docs: `PRODUCT.md`, `PROJECT_STRUCTURE.md`, `docs/PRD.md`, `docs/TRD.md` and `docs/DECISIONS.md` (ADR-007) now describe the infinite 8 instead of the sunburst dome and arc tour.

- **7 Essentials redesigned as "The infinite 8"** (branch `feature/essentials-redesign`, 2026-12-10; plan and research in [docs/essentials-redesign-plan.md](docs/essentials-redesign-plan.md)). The section is now a Craving Blue band headed by the campaign line "7 Essentials. 1 Extraordinary Child. Infinite Possibilities." The seven essentials are beads on the Body and Mind loops of an 8, with the child at the crossing: an upright 8 on phones, ∞ from 1024 px. Below it: arrows, the 7 + 1 dot row, and a detail panel whose "See what's inside" link selects the matching ingredient in What's inside.
  - The timed arc tour now plays once on first view and stops.
  - Brand statements: "Adding goodness to growing years." is now the Shop banner heading and the footer tagline (replacing "Ready to add more goodness to their growing years?" and "Growing healthy, growing happy.").
  - What's inside: the benefit stickers now carry each essential's colour disc and line icon, matching the beads (approved 2026-12-10). No other change to the approved sections; the hero's cloud edge moved into the shared `CloudEdge` component with identical output.
  - Removed: the glossy orb, sunburst dome, 3D ribbon and card-shadow styles, which broke DESIGN.md's flat-colour rule. `public/assets/benefit-icons.svg` is no longer used.
  - Placeholder: the child photo is still the AI-generated `essentials-boy-cutout.webp`; replace it before launch.

- **New hero ("Pouch stage") that says what add8 sells** (branch `feature/hero-what-we-sell`, 2026-12-09). Chosen from three mockups in `public/hero-mockups/` (references: Gritzo, Spriggle, Happi Loop). On a 390 × 844 phone the first screen now shows the badge "Superfood drink mix for kids 3–12", the H1 "One sachet. 7 essentials. One happy glass.", the pouch and glass on a scalloped Sunny Custard disc with ingredient stickers, and a Shop add8 button with "From ₹749 / 15 sachets". Below: what's inside, "Zero refined sugar / preservatives" chips, the founder trust line, and a paper cloud edge into the claims belt.
  - Code: `Hero` moved from `interactive-sections.tsx` to `src/components/hero/hero.tsx`; the sticker and disc outline is `scallopPath()` in `src/lib/utils/scallop.ts`; `agePricing` is now exported from `product-data.ts`; `.hero-grid`, sticker keyframes and the `--ease-spring` token are in `globals.css`.
  - Motion: stickers pop in with `--ease-spring`, the site's only overshoot (decorative stickers only), then bob ±2°. Reduced motion shows everything in place.
  - Images: AI-generated placeholders in `public/media/nutrition-hero/` (sized exports for the page, plus full-size sources).
  - Performance (production build, mobile, 4× CPU, Fast 4G): CLS 0; LCP 3.75 s against 3.57 s for the old hero. The hero image now arrives at 0.74 s (was 2.2 s); the remaining time is main-thread render delay that predates this change.
  - Docs: `DESIGN.md` gains a Hero entry, scallop and cloud-edge shapes, and the motion exception.
- Open: the source images in `public/media/nutrition-hero/` (~8 MB) are deployed though the page never loads them; the "Ages 2–14" categories badge disagrees with the hero's "3–12".

- Deployed the storefront to Vercel as project `rev-add8` (production: https://rev-add8.vercel.app). Next.js is autodetected, so no `vercel.json` is needed; the `prebuild` step generates `public/add8.css` on Vercel. Deployment Protection is currently on (Vercel login required to view).
- Added `.vercelignore` to keep design mockups (`public/*-mockups*`), the brand book and company profile PDFs, `docs/`, `artifacts/`, `tests/` and agent-toolkit folders out of the deploy upload (~94 MB smaller).
- Set up Vercel tooling for Claude Code: upgraded the Vercel CLI to 68.6.0, installed the Vercel plugin, and added the Vercel MCP server. `vercel link` added `.vercel/` and `.env.local` (both gitignored).

- Re-analyzed and synced the storefront to the latest `https://add8.pugazhvi.com/` release: migrated palette and typography to Brand Book tokens (`ARCO`, `Patrick Hand`, Craving Blue `#342C80`, Bright Green `#61BB46`, Paper `#FAF8F0`), added full-bleed widescreen hero, `#trust-marquee`, feature-flagged `#categories`, JSON-driven `#products` rail (`public/data/products.json`), `#scoop-science` interactive overhead bowl diagram, upgraded `#cart-drawer` (dual milestones, upsells, coupons, breakdown), feature-flagged `#checkout-modal`, scroll progress bar, and back-to-top button.
- Updated `docs/` (`PRD.md`, `TRD.md`, `API.md`, `DATABASE.md`, `DECISIONS.md`, `DEPLOYMENT.md`, `SECURITY.md`, `TESTING.md`) and root documentation (`README.md`, `ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`) to reflect the Next.js storefront implementation.
- Added [docs/BRAND.md](docs/BRAND.md) summarizing logo, safe area, color palette, color balance, and typography specifications from [Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf).
- Implemented responsive add8 storefront (`src/app/`, `src/components/`), WebP asset negotiation (`next.config.ts`), Agentation dev toolbar integration, and Playwright parity verification (`tests/frontend-parity.mjs`).
- Project initialized with BSB Kit.
