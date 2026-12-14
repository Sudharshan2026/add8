---
name: add8 Brand System
description: Playful, energetic, and trustworthy visual identity for add8, grounded in the official Add 8 Brand Book by Sambhav Studios.
colors:
  primary: "#342C80"
  bright-green: "#61BB46"
  chocolately-mischief: "#66322C"
  vanilla-cream: "#EDE2B8"
  berry-burst: "#CD1F4C"
  peachy-punch: "#F2613B"
  sunny-custard: "#FDF49B"
  aqua-splash: "#A3D6D9"
  blueberry-milk: "#DFDEEF"
  grape-cream: "#D5BBDA"
  error: "#B91C1C"
  success-tint: "#E8F6E3"
typography:
  display:
    fontFamily: "ARCO, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  headline:
    fontFamily: "ARCO, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  title:
    fontFamily: "ARCO, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  body:
    fontFamily: "Patrick Hand, cursive, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  label:
    fontFamily: "Patrick Hand, cursive, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
rounded:
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "36px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "42.5px"
  xl: "64px"
  safe-area: "100px"
components:
  button-primary:
    backgroundColor: "{colors.bright-green}"
    textColor: "{colors.vanilla-cream}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.sunny-custard}"
  pill-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.sunny-custard}"
    rounded: "{rounded.full}"
    padding: "10px 18px"
  card-surface:
    backgroundColor: "{colors.vanilla-cream}"
    textColor: "{colors.chocolately-mischief}"
    rounded: "{rounded.lg}"
    padding: "24px"
  product-card:
    backgroundColor: "{colors.vanilla-cream}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "12px"
  product-badge:
    backgroundColor: "{colors.berry-burst}"
    textColor: "{colors.sunny-custard}"
  nav-pill:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.vanilla-cream}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
---

# Design System: add8 Brand System

## Overview

**Creative North Star: "Playful Vitality & Parental Trust"**

Derived directly from [Add 8 Brand Book.pdf](public/Add%208%20Brand%20Book.pdf) (Sambhav Studios), add8's visual identity balances childlike playfulness with grounded parental trust. Bold, rounded `ARCO` uppercase headlines bring unmistakable punch and energy, while `Patrick Hand` body copy adds a warm, approachable, handwritten clarity.

The palette is anchored by **Craving Blue** (`#342C80`) at `61%` dominance for instant brand recognition, energized by **Bright Green** (`#61BB46`) as the primary attention magnet, and softened by **Vanilla Cream** and **Chocolately Mischief** neutrals so layouts remain breathable and legible.

**Key Characteristics:**
- **Craving Blue** (`#342C80`) leads as the dominant visual anchor (`61%` balance)
- **Bright Green** (`#61BB46`) drives attention on the logo dots, key CTAs, highlights, and frames (`6%` balance)
- **Vanilla Cream** and **Chocolately Mischief** provide calm breathing space and warm, nostalgic body legibility
- **Six secondary flavor accents** (Berry Burst, Peachy Punch, Sunny Custard, Aqua Splash, Blueberry Milk, Grape Cream) inject controlled vibrancy in small `2%`–`6%` doses
- **Strict logo discipline**: `100 px` safe clear space on all sides, approved sizes (`625 / 425 / 125 px` wordmark; `450 / 250 / 100 px` logomark), and zero distortion or effects

## Colors

The Brand Book defines a four-color primary core and six secondary flavor accents governed by a strict percentage balance hierarchy.

### Primary
- **Craving Blue** (`#342C80`): Accent Color — Contrast + Authenticity (`61%` balance). Dominant brand identity for section breaks, flavor coding, accent blocks, and dark logo backdrops.
- **Bright Green** (`#61BB46`): Main Element — Brand driver / attention magnet (`6%` balance). Used for the `add8` logo dots, key CTAs, highlights, and frames.

### Secondary
- **Berry Burst** (`#CD1F4C`): Crimson pink accent (`6%` balance) for high-energy headings and badges.
- **Peachy Punch** (`#F2613B`): Warm orange accent (`4%` balance) for playful callouts and merch.
- **Sunny Custard** (`#FDF49B`): Bright pastel yellow (`4%` balance) used for primary dark-background wordmarks and highlights.
- **Aqua Splash** (`#A3D6D9`): Cool aqua accent (`2%` balance).
- **Blueberry Milk** (`#DFDEEF`): Soft periwinkle tint (`2%` balance).
- **Grape Cream** (`#D5BBDA`): Soft lavender tint (`2%` balance).

### Neutral
- **Chocolately Mischief** (`#66322C` dark brown swatch; printed as `#351234` in PDF text): Typography + Grounding (`6%` balance). Used for body text, logo shadow depth, and secondary dark-brown logo backdrops.
- **Vanilla Cream** (`#EDE2B8` cream swatch; printed as `#66322C` in PDF text): Breathing Space (`7%` balance). Used for calm, creamy backgrounds in typography-heavy layouts and website sections.

### Functional
- **Error** (`#B91C1C`): Form validation messages and failed coupon feedback only.
- **Success Tint** (`#E8F6E3`): Pale green fill behind applied-coupon and "Recommended" states, with Craving Blue text on top.

### Named Rules
**The 61% Anchor Rule.** Keep Craving Blue (`#342C80`) as the dominant visual anchor (`61%`), letting neutrals (`13%` combined) and Bright Green (`6%`) provide contrast while secondary flavor accents stay between `2%` and `6%` each.

**The Bright Green Magnet Rule.** Reserve Bright Green (`#61BB46`) for key CTAs, logo dots, highlights, and frames so attention magnets never compete with one another. On paper, cream or white, Bright Green is never small text (2.4:1 contrast): use it as a fill, dot or underline behind Craving Blue text. Green text is fine on Craving Blue.

## Typography

**Display Font:** `ARCO` (fallback `sans-serif`)
**Body Font:** `Patrick Hand` (fallback `cursive, sans-serif`)

**Character:** Chunky, rounded `ARCO` commands attention with playful, kid-friendly weight, while `Patrick Hand` keeps explanatory copy conversational, clear, and approachable ("clarity with a side of flavour").

### Hierarchy
- **Display** (`700`, `clamp(2.25rem, 5vw, 3.75rem)`, `100%` line height, `0` kerning): Hero headlines. **Uppercase only.**
- **Headline** (`700`, `clamp(1.75rem, 3.2vw, 2.5rem)`, `100%` line height, `0` kerning): Section headings and numbered dividers (`01`–`04`). **Uppercase only.**
- **Title** (`700`, `1.25rem`, `100%` line height, `0` kerning): Card titles and callout headers. **Uppercase only.**
- **Body** (`400`, `1.0625rem`, `100%` line height, `0 pt` kerning): Body copy, ingredient details, and context. **Sentence case only.** Multi-line body paragraphs use `130%` line height so wrapped lines breathe; short product names and one-line labels stay at `115–120%`.
- **Label** (`400`, `0.9375rem`, `100%` line height, `0 pt` kerning): Buttons, badges, and navigation labels. **Sentence case only.**

### Named Rules
**The No Faux Bold Rule.** ARCO ships only in `700` and Patrick Hand only in `400`. Never request other weights (`font-bold`, `font-extrabold`); the browser fakes them by thickening strokes, which looks heavy and smudged. Set `font-synthesis: none` on sections that use these fonts.

**The Case Discipline Rule.** `ARCO` must always be set in **uppercase only** (`100%` line height, `0` kerning); `Patrick Hand` must always be set in **sentence case only** (`100%` line height, `0 pt` kerning).

## Layout

- **Logo Placement Margins**: Default placement is top-left (`100 px` logo size, `42.5 px` margin). On constrained surfaces (e.g., envelopes), place top-right; on multi-page documents or tight layouts, place bottom-right (`100 px` logo size, `42.5 px` margin).
- **Safe Area**: Maintain `100 px` clear space around every side of both the primary `add8` wordmark and the standalone `8` logomark, unobstructed by text or imagery.
- **Breathing Space**: Use generous Vanilla Cream sections between bold Craving Blue, Berry Burst, and Peachy Punch blocks to prevent visual overload.

## Elevation & Depth

The Brand Book visual language relies on **flat, bold color blocking and halftone dot textures** rather than drop shadows—explicitly forbidding drop shadows, gradients, or special effects on the logo. Depth comes from high-contrast color pairing (Sunny Custard on Craving Blue, Vanilla Cream on Chocolately Mischief) and crisp geometric framing.

### Named Rules
**The Flat Mark Rule.** Never apply drop shadows, outer glows, bevels, or gradients to the `add8` wordmark or logomark.

## Shapes

- **Rounded & Pillowy**: Soft, rounded letterforms and circular twin-dot motifs echo the `add8` wordmark and `8` logomark.
- **Full-Pill Controls**: Buttons, badges, and navigation bars use full-pill (`9999px`) radii; content cards use `20px`–`28px` rounded corners.
- **Scallop stickers and discs**: scalloped circles (`scallopPath(bumps)` in `src/lib/utils/scallop.ts`) in flavour colours, used for ingredient stickers (10 lobes) and the product disc (20 lobes). Flat fills only.
- **Cloud edge**: a paper scallop strip that closes a Craving Blue section into a paper one (first used under the hero).
- **Subtle Polka-Dot Texture**: Section dividers and hero backdrops pair solid brand colors with tonal halftone dot patterns.

## Motion

Tokens live in `src/app/globals.css`; no animation library.

- **Curves:** `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) for UI state and Tailwind's default `transition`; `--ease-out-expo` for scroll reveals and the hero; `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) for drawers and sheets. No overshoot curves: bounce is always zero, with one exception: `--ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) for the decorative hero stickers' pop-in. Never on controls.
- **Press:** every pressable carries `.press`, which scales to `0.96` (the `scale` property, so it composes with any transform) and never on `:disabled`.
- **Durations:** colours and hovers `150ms`; dropdown `200ms` in; modal `350ms` in from `0.98`; drawers and sheets `450ms` in. Every exit is shorter than its enter (`150ms`–`250ms`).
- **Origin:** the Shop dropdown scales from its trigger (top left); the back-to-top button from its corner; modals stay centred.
- **Entrances:** the hero staggers `100ms` apart with `12px` of travel and `4px` of blur; scroll reveals travel `12px`–`20px` and product cards stagger `60ms` on first view only.
- **Swaps:** content swaps (essential detail, category spotlight) enter with `4px` travel and `4px` blur over `300ms`. The age tabs swap the grid with a `150ms` fade and no stagger. "Add to cart" and "Added to cart ✓" share one grid cell and cross-fade, so the button keeps its width.
- **Collapsibles:** search and the category spotlight animate `grid-template-rows` from `0fr` to `1fr`, which reaches the real content height.
- **Loops:** only decorative transform loops remain (twinkles, kid bounce, benefit belt). No infinite `box-shadow` pulses.
- **Hover:** Tailwind `hover:` applies only on devices that hover (`hoverOnlyWhenSupported`).
- **Drag:** the category rail's mouse drag throws on a flick and lets scroll-snap pick the landing card.
- **Reduced motion:** nothing travels. Drawers, sheets, modals, the dropdown, toast and collapsibles cross-fade opacity in place; content swaps keep a plain fade; the press scale stays.
- **Without JavaScript:** a `<noscript>` style shows every scroll-reveal element in its final place.

## Components

### Buttons
- **Shape:** Full pill (`9999px`).
- **Primary:** Bright Green (`#61BB46`) background with Vanilla Cream (`#EDE2B8`) text, `14px 32px` padding.
- **Hover / Focus:** Transitions to Craving Blue (`#342C80`) with Sunny Custard (`#FDF49B`) text; `2px solid #342C80` focus-visible outline (`2px` offset).

### Chips & Flavor Badges
- **Style:** Full-pill (`9999px`) badges using secondary flavor accents (Berry Burst `#CD1F4C`, Peachy Punch `#F2613B`, Aqua Splash `#A3D6D9`, Grape Cream `#D5BBDA`) with high-contrast text.
- **State:** Active/selected chips lock to Craving Blue (`#342C80`) with Sunny Custard (`#FDF49B`) text.

### Cards & Containers
- **Corner Style:** `28px` rounded corners.
- **Background:** Vanilla Cream (`#EDE2B8`) or Blueberry Milk (`#DFDEEF`) on light layouts; Craving Blue (`#342C80`) for featured blocks.
- **Shadow Strategy:** Flat tonal contrast (no drop shadows on brand marks).
- **Internal Padding:** `24px`.

### Products Section (Bestsellers carousel)
Chosen in the Round 2 review: type **T1 "Quiet hand"**, colours **P4 "Paper, cream & green"**, layout **Centered carousel**.
- **Layout:** Centred ARCO title and Patrick Hand subtitle above a horizontal carousel (4 cards on desktop with side arrows, 2 on tablet, 1 + peek on mobile). Card content is centre-aligned.
- **Type (T1):** ARCO appears once, as the section title (`26–34px`). Everything else is Patrick Hand at its true `400` weight: name `22px`, details `16.5px`, price `23px`, button `19px`. Hierarchy comes from size and colour, never weight.
- **Colours (P4):** Paper ground, Vanilla Cream image tiles, Craving Blue names and prices, Chocolately Mischief details, Bright Green buttons with Craving Blue labels (hover: Craving Blue with Sunny Custard), one Berry Burst "Most loved" starburst with Sunny Custard text. No gradients, borders or shadows on cards.

### Pillars Band (`#why-add8`)
**Status (2026-12-10): temporarily removed from the homepage.** Its content repeated the hero's "left out" chips, 7 Essentials and Scoop Science. `<Pillars />` is commented out in `src/app/page.tsx` and the component stays in `sections.tsx` for reuse. The "Learn" nav, menu and footer links were removed with it.

Chosen in the Benefits Round 1 review: concept **02 "Numbered Band"**, without the "Why parents choose add8" benefits row. It replaces the former Benefits and 4 Pillars card rows.
- **Layout:** Full-bleed Craving Blue band. ARCO title (Sunny Custard, second line Bright Green) with a Patrick Hand intro, then the four pillars in an ordered list: four ruled columns on desktop, stacked rows with the numeral beside the copy on mobile.
- **Numbering:** Large ARCO numerals `01`–`04` in Sunny Custard (the Brand Book's numbered dividers), `56px` on mobile and `clamp(80px, 8vw, 120px)` on desktop.
- **Content:** Each pillar has an ARCO name in Vanilla Cream, one Patrick Hand sentence, and a dose tag (Bright Green full pill with Craving Blue text). Doses follow `product-data.ts`.
- **Texture:** Sunny Custard halftone dots at `14%` opacity on an `18px` grid. No cards, gradients, borders or shadows; dividers are `1px` Sunny Custard at `30%`.
- **Rhythm:** The band is the page's mid-point colour block. Keep a paper-coloured section (Products) between it and the blue hero.

### Scoop Science Orbit (`#scoop-science`)
Chosen from the Benefits Round 1 review: concept **04 "Orbit"**, with the four original ingredient boxes around it. It brings back the seven benefits and links each one to the ingredient that supports it.
- **Layout:** Paper ground. Centred ARCO title with a Patrick Hand intro and the "Explore the full label" button. Below it, the scoop bowl sits in the middle of a dashed `Gray Line` orbit, with two ingredient boxes on each side (desktop, `1fr / 560px / 1fr`). From `768px` to `1023px`, the orbit comes first and the boxes follow in a 2×2 grid.
- **Phones (`<768px`), "Turning Bowl":** Chosen in the Scoop Science phone review (variant 02, after Gritzo's mobile ingredient widget). The orbit, stickers and boxes are replaced by a `140px / 1fr` row. At the left screen edge, a `340px` scoop bowl inside a dashed `Gray Line` ring turns a quarter (`-90°`, `1s`) per ingredient. The active ingredient's round photo (`120px`, `4px` paper border) orbits in from below and the old one leaves upward. On the right is a `400px` looping reel: the active card is centred, and its neighbours sit `172px` above and below at `45%` opacity under paper fades. Each card has an ARCO name (`20px`), three clamped Patrick Hand lines (`17px`, Chocolately Mischief) and "Know more", which opens the ingredient detail. Below are `44px` Craving Blue arrows with Sunny Custard chevrons (Bright Green on hover) and pill dots (Blueberry Milk, with the active one a `24px` Craving Blue pill). Arrows, dots and taps on a faded card all move the reel. **Auto-play** (client request, 2026-12-12): while at least half the wheel is on screen, the tab is visible and no sheet is open, the reel steps to the next ingredient every `3.5s` (Moringa & Amla → Algal DHA → Prebiotics + Probiotics → Vitamins & Minerals, then round again). Any tap or key press inside the wheel hands control to the visitor and stops auto-play for the visit. Benefits are not shown on phones. Reduced motion turns and slides without animation and never auto-plays.
- **Stickers:** Seven benefit stickers sit evenly on the orbit. Each is a Vanilla Cream full pill with a Craving Blue Patrick Hand label and its essential's colour disc and line icon (the same `tone-*` disc as the 7 Essentials beads, so "the seven" look identical in both sections), tilted by `±3–5°`. When the orbit is narrower than `420px`, the icon sits above the label so the stickers do not collide.
- **Ingredient boxes:** Moringa & Amla, Algal DHA (Omega-3), Prebiotics + Probiotics, and Vitamins & Minerals. Each box has a round ingredient photo with an ARCO `01`–`04` badge, an ARCO name, one Patrick Hand sentence, a dose tag (Bright Green full pill), and "Know more", which opens the ingredient detail. On phones (`<640px`), unselected boxes show only the photo and name.
- **Linking:** Clicking or tapping a box (or Tab + Enter) selects it. Hover only tints the box. The benefits the box supports become Craving Blue stickers with Sunny Custard text, upright and scaled to `1.12`, and the others fade to `55%`. Moringa & Amla is selected first.
- **Colours:** The selected box is Craving Blue with a Sunny Custard name and badge. The other boxes are Vanilla Cream with Craving Blue names, and turn Blueberry Milk on hover. No borders, gradients or shadows.
- **Data:** Ingredient-to-benefit links live in `scoopIngredientCards` in `showcase-sections.tsx`. Doses follow `product-data.ts`.

### 7 Essentials: "The infinite 8" (`#essentials`)
Chosen 2026-12-10 (directions C + B in `docs/essentials-redesign-plan.md`). It replaces the "Tidy Arc" dome. The client approved it on 2026-12-10 and liked it: treat it as the reference for how the other sections should feel. Code: `src/components/essentials/essentials.tsx`; the track geometry is `src/lib/utils/infinity-track.ts`.
- **Idea:** Company Profile p. 5: "Turned sideways, 8 becomes ∞". The seven essentials are beads on the two loops of an 8, with the child (the eighth element, p. 6) at the crossing. The left/top loop is **Body** (Nutrition, Growth, Immunity, Care) and the other is **Mind** (Energy, Learning, Happiness), each marked with one logo-green dot (the two dots = Body + Mind). The brand approved the grouping on 2026-12-10; it is brand symbolism, not a claim.
- **Layout:** Craving Blue band between paper cloud edges (the hero's `CloudEdge`). Phones stand the 8 upright (`360 × 540` stage); from `1024px` it lies on its side as ∞ (`1000 × 380`). The track is a drawn SVG path, never the logo rotated, and neither brand font has a `∞` glyph.
- **Type:** H2 is the campaign line in three beats, ARCO uppercase, `min(3rem, 4vw)` on desktop, one beat per line: "7 Essentials." (7 in Bright Green), "1 Extraordinary Child." (Sunny Custard), "Infinite Possibilities." (Bright Green). Intro in Patrick Hand, Vanilla Cream.
- **Colour per essential (`tone-*` classes):** Nutrition Bright Green, Growth Sunny Custard, Immunity Peachy Punch, Energy Berry Burst (Sunny Custard icon), Learning Blueberry Milk, Happiness Grape Cream, Care Aqua Splash. Peachy Punch and Berry Burst get a `3px` Vanilla Cream ring on blue (3:1 for graphics) and never carry small text. The child is a Sunny Custard 20-lobe scallop ring.
- **Track:** a chunky band like the logo's 8 (stroke `20` in the `360`-wide phone viewBox, `26` in the `1000`-wide desktop one, round caps), Blueberry Milk at `28%`; the loop of the selected essential turns Sunny Custard at `80%`, as does its loop label.
- **Controls:** beads are `52px` (`64px` desktop) buttons with a Craving Blue label pill; selected = scale `1.16` plus a Sunny Custard ring; keyboard focus = a Bright Green outline. Below: `44px` Sunny Custard arrows and the 7 + 1 dot row from the profile cover (the eighth is the child's photo), then a Vanilla Cream `28px` panel with the essential's disc, ARCO name, Blueberry Milk badge, copy in Chocolately Mischief and "See what's inside", which picks the matching ingredient in `#scoop-science` (`essentialIngredient` in `product-data.ts`) and scrolls there.
- **Motion:** on first view the loops draw (`1.2s`, `--ease-out-expo`), beads pop in with `--ease-spring` `60ms` apart, the child pops at `1s`, and a Sunny Custard spark runs the whole 8 once. Beads then bob `4px` over `4.5s`, only while on screen and not on low-memory phones. The tour steps through the seven once (`2.5s` each) and stops; hover, focus or any pick stops it sooner. Reduced motion: everything in place, no spark or bob. No JavaScript: the final state.
- **Images:** the child photo is an AI-generated placeholder (see project memory); replace it with real photography (head and shoulders, square crop).

### Founder Band (`#our-story`)
Revised 2026-12-11 after client feedback: the client did not like the letter or the signature, liked the Governing Council initials, and asked for the Craving Blue band back, a round portrait, and the "130+ / covenant" council wording from the council deck in a compact layout (a full grid of member profiles was too tall). The layout was then picked from five mockups in the founder layout lab. Code: `src/components/founder/founder.tsx`.
- **Layout ("Triptych", option 3 of the founder layout lab, `public/founder-mockups/index.html`, archived in the 2026-12-14 cleanup (local `archive/`; recover from git history), chosen 2026-12-11):** Full-bleed Craving Blue band between Scoop Science and Daily Ritual, opened and closed by the paper `CloudEdge` (flipped on top), as in the 7 Essentials band. From `lg` it is three columns (`1fr / 340px / 1fr`): the founder (kicker, name, credentials, quote, CTA) on the left, her cut-out on a plain round Sunny Custard circle in the middle, the Governing Council on the right. From `md` to `lg` the portrait (`300px`) has its own row above the two columns. Phones stack portrait (`250px`), founder, then council behind a Sunny Custard `30%` rule. About `660px` tall on desktop.
- **Type & colour:** "Meet our founder" in Bright Green Patrick Hand; ARCO name in Sunny Custard; credential pills outlined in Sunny Custard at `40%` with Vanilla Cream text; the quote in Vanilla Cream Patrick Hand (`24px`, `28px` from `sm`, `32px` from `lg`).
- **Governing Council (right column):** a big ARCO "130+" in Blueberry Milk (`72px`) over "years of combined experience across paediatrics, pharmacology, nutrition, pharma strategy, brand building and governance.", then ARCO "This is not an advisory board. This is a covenant." in Vanilla Cream (`24px`), one line on what the Council does ("Governing Council" in Sunny Custard), and a "Meet the Governing Council" button that opens `/our-story#council`, where the full profiles live (the initials row was replaced by this button on 2026-12-11). The button is an outline pill (Sunny Custard at `60%`, Vanilla Cream label) that fills Sunny Custard with a Craving Blue label on hover, so it stays secondary to the green "Read our story".
- **Council copy rules:** use only facts in `docs/add8_Company_Profile_v4.pdf`; no competitor brand names, no promises that are still decisions (claims sign-off, launch dates, cause amounts).
- **CTA:** Bright Green "Read our story" pill with a Craving Blue label; hover turns it Sunny Custard (a Craving Blue fill would vanish on the band). Uses `.press`.
- **Motion and fallbacks:** the portrait and copy use `.reveal`. Reduced motion and no JavaScript show the final state.
- **Images:** the portrait is an AI-generated placeholder of a real person: replace it before launch.

### Full Label Sheet (`#story-modal`)
Chosen 2026-12-11 (direction "Back of the pack"): the Nutrition facts pop-up becomes the back of the sachet, read in a sheet. It opens from "Explore the full label" (unchanged), the Essentials "Discover more" button, the footer's Nutrition facts link and every ingredient's "View full nutrition facts". Code: `InfoDialog` in `src/components/panels.tsx`; data `labelServing`, `labelBasics`, `labelPillars` and `labelFlavours` in `product-data.ts`.
- **Shape:** below `768px`, a paper bottom sheet (rounded `28px` top, up to `92dvh`) with a handle; dragging the header down more than `120px` (or flicking it) closes it. From `768px`, a `520px` paper sheet on the right, full height, with a `1px` `Gray Line` edge. No shadow. Motion follows the drawers: `450ms` in on `--ease-drawer`, `250ms` out; reduced motion cross-fades in place.
- **Header (stays put while the body scrolls):** ARCO "The full label" in Craving Blue, a `44px` Blueberry Milk close button, and the age switch: two native radios in a Blueberry Milk pill, "3–7 years, 10 g" and "8–12 years, 15 g"; the selected one is Craving Blue with Sunny Custard text. The table swaps with the age tabs' `150ms` fade.
- **Body:** the hero's "Zero" chips (refined sugar, preservatives) plus "Vegetarian DHA"; the serving line; a white `20px` table grouped by pillar (Superfood, Cognitive, Digestive, Immunity), each group headed by an ARCO name on Blueberry Milk with its essential's colour dot; amounts right-aligned. Then Ingredients by pillar, Flavours, Allergens, How to make it, why it comes in sachets, and the note "Proposed formula. Final values are confirmed after testing and FSSAI review."
- **Missing values:** an amount the data does not have shows "Being confirmed" in muted text, never a guess. Both ages show the site's existing per-sachet figures until testing gives separate 10 g and 15 g values.
- **Ingredient detail:** "Know more" opens the same sheet with the ingredient's round photo, ARCO name, subtitle, dose tag, summary and ticked highlights. "View full nutrition facts" switches to the label, scrolled to that ingredient's pillar.
- **Accessibility:** `role="dialog"` with `aria-modal`; focus goes to the close button, Tab stays inside, Escape closes, and focus returns to the button that opened it. The table has a caption, row headers and `rowgroup` headers.

### Daily Ritual Stage (`#how-it-works`)
Chosen in the Daily Ritual animation review (mockup `public/ritual-mockups/`, removed in the 2026-12-07 cleanup; recover it from git history). One animated stage replaces the three photo cards and acts out the ritual. Code: `src/components/ritual-stage/` (`ritual-scene.ts` draws each frame, `ritual-stage.tsx` plays it).
- **Layout:** Paper ground, no card fill. Phones: a square stage, then a `6px` progress bar, three numbered step buttons in a row (ARCO `15px` titles), and the active step's Patrick Hand copy below. Desktop (`lg`): stage left, step list right (`7fr / 5fr`), with a vertical progress line, `52px` numerals, ARCO `22px` titles and their copy.
- **Art:** Flat inline SVG drawn in code, no gradients or shadows. A Sunny Custard disc sits behind a clear glass (Aqua at `30%`, Craving Blue `3.5px` outline, white shine strip). The sachet is Craving Blue with crimped edges, a Sunny Custard band and a Vanilla Cream cocoa-bean badge. Also a grey teaspoon, cocoa powder, and a Vanilla Cream swirl.
- **Sequence (5.2s timeline, played at `0.75×` ≈ 6.9s):** *Tear a sachet* (0.4–1.9s): the sachet drops in, tears, tips and pours, and a powder pile and splashes form. *Stir into milk* (1.9–3.4s): the spoon stirs 2.5 turns, a "150–200 ml" fill-line tag shows at the milk level, the milk turns cocoa and the swirl draws in. *Enjoy every day* (3.4–5.2s): the camera rises from `15°` to straight overhead (the rim ellipse opens into a circle while the glass body shortens), Craving Blue rays burst, and "Every day." appears in the drink (ARCO, Sunny Custard with a cocoa outline).
- **Playback:** The stage resets to the first frame as it nears the viewport and plays once when half of it is visible (`300ms` after). Tapping a step plays that beat. A Replay pill (Craving Blue, Sunny Custard text) appears at the end. If the stage leaves the viewport or the tab is hidden mid-play, it jumps to the final frame.
- **Fallbacks:** The server renders the final frame, so the section is complete without JavaScript. Reduced motion shows the final frame, step taps show each beat's end frame, and Replay stays visible. The SVG is `aria-hidden`; the step titles and copy are the accessible content.
- **Performance:** No animation library. Each frame sets SVG attributes on about 60 nodes, with no React render per frame. Nothing runs until the stage is near the viewport.

### Hero (`#home`)
Chosen in the Hero Round 1 review (mockup `public/hero-mockups/`, archived in the 2026-12-14 cleanup (local `archive/`; recover from git history)): **01 "Pouch stage"**, after Gritzo (product-first, product named in the H1), Spriggle (category badge, crossed-out "left out" claims, cloud edge) and Happi Loop (scalloped stickers, hand-drawn arrows). The job: a first-time visitor knows what add8 is, who it is for, what is inside and what it costs before scrolling. Code: `src/components/hero/hero.tsx`.
- **Layout:** Craving Blue ground. Phones stack badge, H1, product stage, buy row, "what's inside" line, "left out" chips and trust row; at `390 × 844` the Shop button sits above the fold. From `md` the stage takes the right column (`.92fr / 1.08fr`) and the copy centres beside it (`.hero-grid` in `globals.css`).
- **Badge:** Sunny Custard full pill, Bright Green dot, Craving Blue Patrick Hand: "Superfood drink mix for kids 3–12".
- **H1:** ARCO "ONE SACHET. 7 ESSENTIALS. ONE HAPPY GLASS." with "7 essentials." in Bright Green (never split across lines).
- **Stage:** a 20-lobe Sunny Custard scallop disc behind the pouch-and-glass cut-out (`/media/nutrition-hero/pouch-glass-{480,768,1200}.webp`, the LCP image, `fetchPriority="high"`). Four scalloped ingredient stickers (Amla, Moringa, Algal DHA, Probiotics; Chocolatey on desktop only) in flavour colours, tilted `±3–6°`, with Craving Blue / Sunny Custard label pills; two Sunny Custard hand-drawn arrows on desktop. Stickers are decorative (`aria-hidden`); the ingredients are read from the "what's inside" line.
- **Buy row:** Bright Green "Shop add8" pill and "From ₹749 / 15 sachets" (`agePricing` in `product-data.ts`).
- **"Left out" chips:** paper pills with a Berry Burst ARCO "ZERO" and the word struck through by a `3px` Berry Burst line; screen readers hear "Zero refined sugar" / "Zero preservatives".
- **Trust row** (client request, 2026-12-12; replaces the founder line): a list of proof points, stacked at every width; today only the first shows. Each has a `44px` Sunny Custard medallion, an ARCO uppercase lead in Sunny Custard (`14px`, `15px` from `md`) and a Patrick Hand line in Vanilla Cream (`17px`): "130+" medallion (read aloud with its line), "Years of expertise / on our Governing Council" and a Craving Blue tick, "Paediatrician-led / council checks every formula". "Paediatrician-led" and a third "Doctor-founded" point (founder avatar) are commented out in `HERO_TRUST` on client feedback (2026-12-12), not deleted; uncomment to restore. Facts come from the Company Profile (pp. 3–4) only: nothing that waits on testing or FSSAI ("FSSAI approved", "clinically proven", "paediatrician recommended"), and if Dr. Monisha is named, she is a doctor with a food-science PG, not a "clinical nutritionist". No link: "Meet the Governing Council" lives in the founder band.
- **Cloud edge:** a paper scallop SVG closes the hero; the claims belt runs on paper beneath it.
- **Motion:** the copy uses `hero-anim`. Stickers pop in with `--ease-spring` (the only overshoot on the site, decorative stickers only) after a `0.45s` wait, `0.12s` apart, then bob `±2°` over `4.5s`. Reduced motion shows everything in place.
- **Images:** AI-generated placeholders (see project memory) until real product photography arrives. Source cut-outs in `public/media/nutrition-hero/` are not served directly; only the sized exports are.

### Navigation (`#site-header`)
Chosen in the Nav Round 1 review (mockup `public/nav-mockups/`, archived in the 2026-12-14 cleanup (local `archive/`; recover from git history)): **01 "Tidy pill"**, today's floating cream pill with its execution fixed.
- **Bar:** Paper (`#FAF8F0` at `95%`) full pill with a `1px` `Gray Line` border and no shadow. Desktop is a three-column grid (logo / links / actions) so the links sit truly centred.
- **Desktop motion:** Over the hero the pill runs the full width (`16px` gutters) at `68px` tall. Once the page scrolls past `12px` it narrows to `1120px` and `58px`, centred (`max-width` and `height`, `0.6s` ease-out-expo). Reduced motion swaps it without transition.
- **Links:** Shop (dropdown), Our story, 7 essentials, Ingredients, Learn, FAQs. No Home link; the logo goes home. Patrick Hand `19px` at its real weight, Craving Blue; hover Blueberry Milk; the active section is a Craving Blue pill with Sunny Custard text.
- **Actions:** Search, account, cart (`44px` icon buttons, Bright Green count badge) and a Bright Green "Shop now" pill with a Craving Blue label (hover: Craving Blue with Sunny Custard).
- **Phones (`<1024px`):** The bar holds the logo, "Shop now", cart and menu only. The menu is a right-hand paper sheet: search field, Patrick Hand `24px` links on `Gray Line` rules, the Shop row opening the two packs as Vanilla Cream cards (Berry Burst "Best" tag), and "My account" at the bottom.

### Footer (`#faqs`)
Chosen in the Footer Round 1 review: **01 "Tidy Columns"**, today's footer with its execution fixed.
- **Layout:** Craving Blue ground. A `1px` Sunny Custard rule at `30%` marks where the Shop banner ends. Three ruled zones on desktop (`3fr / 6fr / 3.2fr`, `1px` Vanilla Cream dividers at `20%`): brand, four link columns, newsletter. On phones: brand, links in a 2 × 2 grid, then the newsletter.
- **Type:** Column headings are ARCO `700` uppercase in Sunny Custard (`16px`; "Stay connected" `18px`). Links and copy are Patrick Hand `400` in Vanilla Cream: links `19px`, tagline `21px`, legal row `17px`. Links turn Sunny Custard on hover.
- **Controls:** Social buttons are `44px` Vanilla Cream circles with Craving Blue icons (Sunny Custard on hover). The newsletter field is a `52px` paper pill with a `44px` Bright Green submit button.
- **Decoration:** Leaf clusters sit in the bottom corners (`60px` on phones, `88px` on desktop) below the legal row, never over text. A Sunny Custard wave closes the page.

## Do's and Don'ts

### Do:
- **Do** maintain `100 px` clear space around all sides of the `add8` primary logo and `8` logomark.
- **Do** use recommended logo sizes (`625 px`, `425 px`, `125 px` for the primary logo; `450 px`, `250 px`, `100 px` for the logomark) and scale proportionally from the nearest step.
- **Do** set `ARCO` headlines in **uppercase only** and `Patrick Hand` body copy in **sentence case only**, both at `100%` line height and `0` kerning.
- **Do** use Primary logo colors on white/dark backgrounds, Secondary cream logo on colored backgrounds where primary lacks contrast, and Black & White monochrome logos when color is unavailable (e.g., embroidery, faxing).

### Don't:
- **Don't** disproportionately scale/stretch, rotate, or change the colors of the `add8` logo or logomark.
- **Don't** add drop shadows, gradients, or special effects to the logo.
- **Don't** display the logo on low-contrast backgrounds with limited legibility.
- **Don't** overwhelm layouts with equal-weight secondary accents—keep Craving Blue dominant (`61%`).
