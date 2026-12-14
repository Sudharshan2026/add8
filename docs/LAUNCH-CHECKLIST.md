# Launch checklist

**Status (2026-12-11): the site is not final. The product is still in development.** `rev-add8.vercel.app` is a working preview for the team and the client, not the public launch. Do not announce it, connect a real domain or take real orders until every item below is ticked.

Add new items here whenever something is left as a placeholder. Tick an item only when the real content or feature is live.

## Product and label

- [ ] Final formula confirmed after testing.
- [ ] Per-sachet values for each age (3–7 years, 10 g; 8–12 years, 15 g) in `product-data.ts`. The label sheet shows "Being confirmed" until then.
- [ ] Vitamins and minerals amounts and the allergens list.
- [ ] FSSAI review done and the licence number shown where the law requires it.
- [ ] Remove the note "Proposed formula. Final values are confirmed after testing and FSSAI review." from the label sheet.
- [ ] Health claims (the 7 Essentials, Scoop Science benefits) signed off.
- [ ] Hero trust row ("130+ years of expertise on our Governing Council") signed off in the Council's claims review.
- [ ] Prices and pack sizes (₹749 / 15 sachets, ₹1,299 / 30 sachets) confirmed.

## Images

All of these are AI-generated placeholders (see `CLAUDE.md`, "Learned rules"):

- [ ] Real photo of Dr. Monisha Bakthavatsalam in the founder band. An AI portrait of a real, named person must not go public.
- [ ] Real product photography: the hero pouch and glass (`public/media/nutrition-hero/`), products and packs.
- [ ] Child photo in the 7 Essentials band (`essentials-boy-cutout.webp`).
- [ ] Ingredient and Daily Ritual photos. (The mascot GIF is no longer on the site; it was archived on 2026-12-14.)

## Footer

- [ ] Real social media links. Today all four buttons (Facebook, Instagram, YouTube, LinkedIn) go to `/#home`. Hide any account that does not exist yet.
- [ ] Real legal pages: Terms & conditions, Privacy policy, Shipping policy, Cancellation policy, Returns & refunds. Today each link only shows a toast. Payment gateways in India check for these pages.
- [ ] Contact details confirmed: the email `care@add8nutrition.com` and the support hours "Mon–Sat, 9am–6pm IST" are unverified.
- [ ] Policy facts confirmed: "14-day unopened pack returns", "cancelled before dispatch", free shipping above ₹999.
- [ ] Help center and Track order go somewhere real, or are removed.

## Shop and checkout

- [ ] Real payment gateway connected. `ADD8_FEATURES.placeOrder` is off and there is no backend.
- [ ] Orders, stock and delivery handled by a real system. The cart lives in the browser and resets on reload.
- [ ] Coupon codes (`ADD8FIRST`, `SUPER150`, `GROW20`) checked on the server, or removed. Today anyone can read them in the page code.
- [ ] Newsletter form saves emails somewhere. Today it only checks the format.
- [ ] Account / "Parent Portal" button built or removed (it shows "coming soon").

## Company and council

- [ ] Our story and Governing Council copy checked against `docs/add8_Company_Profile_v4.pdf` and approved by the client.
- [ ] Each council member agreed to be named and pictured.
- [ ] **Competitor brand names: legal sign-off.** Dr Uma Rajmohan's council bio on `/our-story` (`src/components/our-story/story-data.ts`) names **Complan** and **Horlicks** ("Her AC Nielsen studies of Complan and Horlicks…"). It was kept on purpose on 2026-12-11 as an exception to the DESIGN.md rule "no competitor brand names". Before launch, confirm the client and a legal reviewer are fine naming other brands' trademarks, or reword it (for example "studies of India's leading health drinks").

## Before going public

- [ ] Real domain connected in Vercel.
- [ ] Page title, description and social share image final (SEO).
- [ ] Analytics and cookie notice, if analytics are used.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass, then the steps in [DEPLOYMENT.md](DEPLOYMENT.md).
