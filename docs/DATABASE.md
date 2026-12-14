# Database Documentation

**rev-add8** does **not** use a database or persistent server-side storage.

## Static Catalog Data

Product and nutrition copy is defined as typed TypeScript constants in `src/components/product-data.ts`:

- `essentialsData`: 7 nutrient entries (`dha`, `folic`, `prebiotics`, `moringa`, `probiotics`, `vitamins`, `minerals`), each with `title`, `badge`, `desc`, and `iconBg`.
- `packs`:
  - `15`: `add8 15-Day Pack (15 Sachets)` — `₹749`
  - `30`: `add8 30-Day Pack (30 Sachets)` — `₹1,299`

## Ephemeral Client State

Shopping cart items, selected pack/quantity, active essential tab, overlay state, and newsletter feedback live in React state inside `Add8Provider` (`src/components/add8-state.tsx`) and reset on page reload, matching the reference storefront behavior.
