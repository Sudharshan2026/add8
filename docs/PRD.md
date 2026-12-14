# Product Requirements Document

## Project

**rev-add8** — Next.js and React storefront for **add8** (ADD8 Nutraceuticals / Pugazhvi), a superfood nutrition drink mix for growing kids founded by Dr. Monisha Bakthavatsalam.

Reference brand guidelines: [Add 8 Brand Book.pdf](../public/Add%208%20Brand%20Book.pdf) (summarized in [BRAND.md](BRAND.md)).

## Problem

Parents of growing children—especially picky eaters—need a trustworthy, transparent, and approachable way to understand add8's daily nutrition formula (7 essentials, zero refined sugar, zero preservatives) and purchase 15-day or 30-day packs online. On the engineering side, the project recreates the live storefront (`https://add8.pugazhvi.com/`) in Next.js/React with strict visual and interactive parity.

## Users

- **Parents & caregivers**: Evaluate nutritional benefits, inspect the 7 essentials and key ingredients (Moringa, Amla, Algal DHA, etc.), read Dr. Monisha's story and nutrition facts, and order 15-day or 30-day sachet packs.
- **Brand & engineering contributors**: Maintain visual parity with the reference storefront, align future iterations with the add8 Brand Book, and collect UI feedback via Agentation.

## Goals

- Deliver a responsive, accessible single-page storefront (`/`).
- Provide interactive discovery for the **7 Essentials** from the Company Profile (`Nutrition`, `Growth`, `Immunity`, `Energy`, `Learning`, `Happiness`, `Care`), each linked to the sachet ingredient that supports it.
- Support pack selection (`15-Day Pack` at ₹749 and `30-Day Pack` at ₹1,299), quantity adjustment, cart drawer with a ₹999 free priority delivery threshold, and checkout confirmation.
- Maintain pixel-level layout and interaction parity across mobile, tablet, and desktop viewports (`390px`–`1440px`).

## Features

| Feature | User value | Acceptance criteria | Priority |
| --- | --- | --- | --- |
| Sticky navigation & keyword search | Jump to sections or search ingredients/topics (`7 essentials`, `moringa`, `Dr. Monisha`) | Desktop dropdown, mobile drawer, keyboard `Escape` close, and keyword routing to section anchors | P0 |
| Hero, Marquee & Bestselling Products | Say what add8 is, who it is for, what is inside and the price on the first phone screen; browse the 8-item product rail | "Pouch stage" hero (category badge, product-naming H1, pouch-and-glass image with ingredient stickers, Shop button with "From ₹749 / 15 sachets", "left out" chips, trust row) + claims belt, infinite `#trust-marquee`, JSON-driven `#products` rail with drag/arrow controls | P0 |
| 7 Essentials & Scoop Science Explorers | Explore each nutrient and overhead scoop hotspot in plain language | "The infinite 8": seven beads on the Body and Mind loops of an 8 around the child, a one-pass first-view tour, arrows and a 7 + 1 dot row, and a detail panel whose "See what's inside" link selects the matching ingredient, plus `#scoop-science` 4-pin bowl diagram & ingredient detail modals | P0 |
| Quick Shop, Cart Drawer & Checkout | Select pack size, apply coupons, add upsells, and track delivery milestones | 15-day (₹749) and 30-day (₹1,299) packs; dual progress bar (₹999 free shipping / ₹1,799 5% bundle); upsells; `ADD8FIRST`/`SUPER150`/`GROW20` coupons; feature-flagged checkout modal | P0 |
| Founder story & Nutrition facts modals | Build parental trust through clinical nutrition background | `#open-story-btn` and `#open-nutrition-btn` open accessible dialogs with backdrop and `Escape` dismissal | P1 |
| Daily Ritual & FAQ / Newsletter footer | Show 3-step preparation (`Scoop`, `Stir`, `Enjoy`) and answer common questions | FAQ details, email validation feedback on `#newsletter-form`, and Pugazhvi parent brand link | P1 |

## Non-goals

- Server-side user accounts, authentication, or persistent database-backed cart/order history.
- Live payment gateway integration (checkout currently runs client-side confirmation matching the reference frontend).
- Multi-page e-commerce catalog beyond the 15-day and 30-day add8 packs.
