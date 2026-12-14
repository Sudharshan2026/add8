"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  formatInr,
  useAdd8,
  type DeliveryMethod,
  type PaymentMethod,
} from "./add8-state";
import { CartItems, EmptyCart } from "./cart-items";
import {
  ADD8_FEATURES,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  ageGroups,
  labelBasics,
  labelFlavours,
  labelPillars,
  labelServing,
  packs,
  scoopIngredientsData,
  type AgeGroupId,
  type LabelRow,
  type ScoopKey,
} from "./product-data";

export function Backdrop() {
  const app = useAdd8();

  return (
    <div
      id="overlay-backdrop"
      className={
        "overlay-backdrop fixed inset-0 bg-[#211C54]/70 backdrop-blur-[2px] z-50" +
        (app.overlay !== null ? " is-open" : "")
      }
      onClick={app.closeOverlays}
    />
  );
}

const drawerLinks = [
  { href: "/#essentials", label: "7 essentials" },
  { href: "/#ingredients", label: "Ingredients" },
  { href: "/our-story", label: "Our story" },
  { href: "/#faqs", label: "FAQs" },
] as const;

const drawerPacks = [
  { pack: "15", name: "15-day trial pack", detail: "15 sachets · Chocolate", price: "₹749", best: false },
  { pack: "30", name: "30-day pack", detail: "30 sachets · Chocolate", price: "₹1,299", best: true },
] as const;

export function MobileMenu() {
  const app = useAdd8();
  const rowClass =
    "w-full flex items-center justify-between px-1 py-3 border-b border-[#D3D0DC] text-[24px] leading-none text-[#342C80] hover:text-[#61BB46] transition";

  return (
    <aside
      id="mobile-drawer"
      aria-label="Mobile Navigation"
      aria-hidden={!(app.overlay === "menu")}
      inert={app.overlay !== "menu"}
      className={
        "lg:hidden drawer-right fixed top-0 right-0 h-full w-[88%] max-w-[360px] bg-[#FAF8F0] z-50 flex flex-col px-[18px] py-4 overflow-y-auto" +
        (app.overlay === "menu" ? " is-open" : "")
      }
    >
      <div className="flex items-center justify-between">
        <img
          src="/assets/add8-logo.svg?v=2"
          alt="add8"
          width={112}
          height={42}
          className="h-[26px] w-auto block"
        />
        <button
          id="menu-close-btn"
          type="button"
          aria-label="Close menu"
          className="w-11 h-11 rounded-full bg-[#DFDEEF] flex items-center justify-center text-[#342C80] hover:bg-[#EDE2B8] transition"
          onClick={app.closeOverlays}
        >
          <svg
            className="w-[22px] h-[22px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <label className="relative mt-4 block">
        <span className="sr-only">Search</span>
        <input
          id="drawer-search-input"
          type="search"
          placeholder="Search moringa, sugar, DHA…"
          className="w-full h-12 pl-11 pr-4 rounded-full bg-white border border-[#D3D0DC] text-[17px] text-[#342C80] placeholder:text-[#676477] focus:outline-none focus:border-[#342C80]"
          onKeyDown={app.handleSearchKey}
        />
        <svg
          className="w-[18px] h-[18px] text-[#676477] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7.5" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </label>

      <nav className="mt-2.5">
        <button
          id="drawer-shop-toggle"
          type="button"
          aria-expanded={app.drawerShopOpen}
          className={rowClass}
          onClick={app.toggleDrawerShop}
        >
          <span>Shop</span>
          <svg
            id="drawer-shop-chevron"
            className={
              "w-4 h-4 transition-transform" +
              (app.drawerShopOpen ? " rotate-180" : "")
            }
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path d="m6 8 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div
          id="drawer-shop-sub"
          className={
            "grid gap-2 py-2.5 border-b border-[#D3D0DC]" +
            (!app.drawerShopOpen ? " hidden" : "")
          }
        >
          {drawerPacks.map((item) => (
            <button
              key={item.pack}
              type="button"
              data-open-shop=""
              data-pack={item.pack}
              className="grid grid-cols-[56px_1fr_auto] gap-2.5 items-center text-left bg-[#EDE2B8] hover:bg-[#DFDEEF] rounded-[20px] py-1.5 pl-1.5 pr-3.5 transition"
              onClick={() => app.openShop(item.pack)}
            >
              <img
                src="/assets/prod-superfood-choco.svg"
                alt=""
                width={56}
                height={56}
                className="w-14 h-14 object-contain bg-[#FAF8F0] rounded-[14px]"
              />
              <span>
                <span className="block text-[18px] leading-tight text-[#342C80]">
                  {item.name}
                  {item.best ? (
                    <span className="ml-1.5 px-2 rounded-full bg-[#CD1F4C] text-[#FDF49B] text-[13px] align-[2px]">
                      Best
                    </span>
                  ) : null}
                </span>
                <span className="block text-[15px] text-[#66322C]">
                  {item.detail}
                </span>
              </span>
              <span className="text-[19px] text-[#342C80]">{item.price}</span>
            </button>
          ))}
        </div>

        {drawerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            data-drawer-link=""
            className={rowClass}
            onClick={app.closeOverlays}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="mt-auto pt-6 flex items-center gap-2 px-1 py-2 text-[18px] text-[#342C80] hover:text-[#61BB46] transition"
        onClick={() => app.showToast("Parent Portal & Subscriptions coming soon!")}
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
        My account
      </button>
    </aside>
  );
}

const QUICK_PACKS = [
  { key: "15", title: "15 sachets", detail: "15-day trial pack", best: false },
  { key: "30", title: "30 sachets", detail: "30-day pack", best: true },
] as const;

export function QuickShop() {
  const app = useAdd8();

  return (
    <section
      id="shop-sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shop-sheet-title"
      aria-hidden={!(app.overlay === "shop")}
      inert={app.overlay !== "shop"}
      className={
        "sheet-bottom fixed z-50 w-full max-w-[460px] rounded-t-[28px] bg-brand-paper px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-3 text-brand-blue [font-synthesis:none] sm:p-6" +
        (app.overlay === "shop" ? " is-open" : "")
      }
    >
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-brand-line sm:hidden" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <img
            src={packs[app.selectedPack].img}
            alt=""
            width={72}
            height={72}
            className="size-[72px] shrink-0 rounded-[20px] bg-brand-cream object-contain p-1.5"
          />
          <div>
            <h2
              id="shop-sheet-title"
              className="font-arco text-[18px] uppercase leading-none"
            >
              Superfood Drink Mix
            </h2>
            <p className="mt-1.5 text-[17px] leading-[1.15] text-brand-brown">
              Chocolate · zero refined sugar
            </p>
          </div>
        </div>
        <button
          id="shop-close-btn"
          type="button"
          aria-label="Close quick shop"
          className="-mr-1.5 grid size-11 shrink-0 place-items-center rounded-full bg-brand-milk transition-colors hover:bg-brand-cream"
          onClick={app.closeOverlays}
        >
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <fieldset className="mt-5">
        <legend className="text-[17px] leading-none">Choose a pack</legend>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {QUICK_PACKS.map((pack) => {
            const selected = app.selectedPack === pack.key;
            return (
              <button
                key={pack.key}
                type="button"
                data-pack-option={pack.key}
                aria-pressed={selected}
                onClick={() => app.selectPack(pack.key)}
                className={
                  "relative rounded-[20px] px-4 py-3 text-left transition-colors " +
                  (selected
                    ? "bg-brand-blue text-brand-custard"
                    : "bg-brand-cream hover:bg-brand-milk")
                }
              >
                {pack.best && (
                  <span className="absolute -top-2.5 right-3 rounded-full bg-brand-berry px-2.5 py-0.5 text-[15px] leading-[1.2] text-brand-custard">
                    Best value
                  </span>
                )}
                <span className="block text-[19px] leading-[1.15]">{pack.title}</span>
                <span
                  className={
                    "block text-[16px] leading-[1.2] " +
                    (selected ? "text-brand-paper" : "text-brand-brown")
                  }
                >
                  {pack.detail}
                </span>
                <span className="mt-1.5 block text-[20px] leading-none tabular-nums">
                  {formatInr(packs[pack.key].price)}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 flex items-center gap-3">
        <div
          role="group"
          aria-label="Quantity"
          className="flex h-14 items-center rounded-full border border-brand-line bg-white"
        >
          <button
            id="shop-qty-minus"
            type="button"
            aria-label="Decrease quantity"
            disabled={app.shopQuantity <= 1}
            onClick={() => app.changeShopQuantity(-1)}
            className="grid size-12 place-items-center rounded-full text-[22px] leading-none transition-colors hover:bg-brand-milk disabled:opacity-40"
          >
            −
          </button>
          <span
            id="shop-qty-val"
            aria-live="polite"
            className="w-7 text-center text-[19px] leading-none tabular-nums"
          >
            {app.shopQuantity}
          </span>
          <button
            id="shop-qty-plus"
            type="button"
            aria-label="Increase quantity"
            disabled={app.shopQuantity >= 10}
            onClick={() => app.changeShopQuantity(1)}
            className="grid size-12 place-items-center rounded-full text-[22px] leading-none transition-colors hover:bg-brand-milk disabled:opacity-40"
          >
            +
          </button>
        </div>

        <button
          id="add-to-cart-btn"
          type="button"
          onClick={app.addPackToCart}
          className="flex min-h-14 flex-1 items-center justify-center rounded-full bg-brand-green px-5 text-[19px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard"
        >
          Add to cart · {app.shopTotal}
        </button>
      </div>
    </section>
  );
}

export function CartDrawer() {
  const app = useAdd8();
  const [couponInput, setCouponInput] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const { totals } = app;
  const isOpen = app.overlay === "cart";
  const isEmpty = app.cart.length === 0;

  useEffect(() => {
    if (!isOpen) return;
    const opener =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });
    return () => opener?.focus({ preventScroll: true });
  }, [isOpen]);

  const discounts =
    totals.productDiscount + totals.bundleDiscount + totals.couponDiscount;

  function handleApplyCoupon() {
    if (app.applyCouponCode(couponInput)) setCouponInput("");
  }

  return (
    <aside
      id="cart-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={
        "drawer-right fixed top-0 right-0 z-50 flex h-full w-full max-w-[440px] flex-col bg-brand-paper text-brand-blue [font-synthesis:none] sm:border-l sm:border-brand-line" +
        (isOpen ? " is-open" : "")
      }
    >
      <header className="shrink-0 px-5 pb-4 pt-[max(16px,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="cart-title"
            className="flex items-baseline gap-2.5 font-arco text-[22px] uppercase leading-none"
          >
            Your cart
            {!isEmpty && (
              <span
                id="cart-count-pill"
                className="font-hand text-[17px] normal-case text-brand-muted"
              >
                {totals.totalItems} {totals.totalItems === 1 ? "item" : "items"}
              </span>
            )}
          </h2>
          <button
            ref={closeRef}
            id="cart-close-btn"
            type="button"
            aria-label="Close cart"
            onClick={app.closeOverlays}
            className="-mr-1.5 grid size-11 place-items-center rounded-full bg-brand-milk transition-colors hover:bg-brand-cream"
          >
            <svg
              className="size-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </header>

      {isEmpty ? (
        <EmptyCart />
      ) : (
        <>
          <div className="flex-1 overflow-y-auto overscroll-contain border-t border-brand-line px-5">
            <div id="cart-items-container">
              <CartItems />
            </div>

            {app.upsellProducts.length > 0 && (
              <section
                id="cart-upsell-section"
                aria-labelledby="cart-upsell-title"
                className="mt-2 rounded-[28px] bg-brand-cream px-3 pb-3 pt-4"
              >
                <h3
                  id="cart-upsell-title"
                  className="px-1 font-arco text-[16px] uppercase leading-none"
                >
                  Try another flavour
                </h3>
                <ul className="mt-3 grid grid-cols-3 gap-2">
                  {app.upsellProducts.map((p) => {
                    const flavour = p.subtitle.split(" • ")[0];
                    const age = p.audience.split(" • ")[1];
                    return (
                      <li key={p.id}>
                        <button
                          type="button"
                          data-upsell-add={p.id}
                          aria-label={`Add ${flavour} Superfood Drink Mix, ${age}, ${formatInr(p.price)}`}
                          onClick={() => app.addCatalogProductToCart(p, 1)}
                          className="group/tile flex h-full w-full flex-col items-center rounded-[20px] bg-brand-paper p-2 pb-2.5 text-center transition-colors hover:bg-brand-milk"
                        >
                          <img
                            src={p.image}
                            alt=""
                            width={320}
                            height={230}
                            className="aspect-[4/3] w-full object-contain"
                          />
                          <span className="mt-1 text-[17px] leading-none">
                            {flavour}
                          </span>
                          <span className="mt-1 text-[15px] leading-none text-brand-brown">
                            {age} · {formatInr(p.price)}
                          </span>
                          <span className="mt-2 inline-flex min-h-9 items-center gap-1 rounded-full bg-brand-green px-3.5 text-[16px] leading-none text-brand-blue transition-colors group-hover/tile:bg-brand-blue group-hover/tile:text-brand-custard">
                            <svg
                              className="size-3"
                              viewBox="0 0 16 16"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              aria-hidden="true"
                            >
                              <path d="M3 8h10M8 3v10" />
                            </svg>
                            Add
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <details
              id="cart-coupon-section"
              className="group mb-5 mt-3 border-b border-brand-line"
              open={Boolean(totals.couponObj) || undefined}
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-[18px] [&::-webkit-details-marker]:hidden">
                {totals.couponObj
                  ? `Code ${totals.couponObj.code} applied`
                  : "Have a promo code?"}
                <svg
                  className="size-4 transition-transform group-open:rotate-180"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 8 4 4 4-4" />
                </svg>
              </summary>

              <div className="pb-4">
                <div className="flex gap-2">
                  <label className="min-w-0 flex-1">
                    <span className="sr-only">Promo code</span>
                    <input
                      id="cart-coupon-input"
                      type="text"
                      placeholder="Enter code"
                      autoComplete="off"
                      autoCapitalize="characters"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleApplyCoupon();
                        }
                      }}
                      className="h-12 w-full rounded-full border border-brand-line bg-white px-5 text-[17px] uppercase text-brand-blue placeholder:normal-case placeholder:text-brand-muted focus:border-brand-blue focus:outline-none"
                    />
                  </label>
                  <button
                    id="cart-coupon-apply-btn"
                    type="button"
                    onClick={handleApplyCoupon}
                    className="h-12 shrink-0 rounded-full bg-brand-blue px-5 text-[17px] text-brand-custard transition-colors hover:bg-brand-green hover:text-brand-blue"
                  >
                    Apply
                  </button>
                </div>

                <p
                  id="cart-coupon-feedback"
                  role="status"
                  className={
                    "mt-2 text-[16px] leading-[1.2] " +
                    (app.couponFeedback.isError ? "text-brand-berry" : "text-brand-blue")
                  }
                >
                  {app.couponFeedback.text}
                </p>

              </div>
            </details>
          </div>

          <footer
            id="cart-footer-summary"
            className="shrink-0 border-t border-brand-line px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-4"
          >
            <dl id="cart-price-breakdown" className="grid gap-1.5 text-[17px] leading-none">
              <div className="flex justify-between">
                <dt className="text-brand-brown">Items</dt>
                <dd id="cart-mrp" className="tabular-nums">{formatInr(totals.totalMrp)}</dd>
              </div>
              {discounts > 0 && (
                <div className="flex justify-between">
                  <dt className="text-brand-brown">
                    Discounts
                    {totals.couponObj ? ` (incl. ${totals.couponObj.code})` : ""}
                  </dt>
                  <dd id="cart-product-discount" className="tabular-nums">
                    −{formatInr(discounts)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-brand-brown">Delivery</dt>
                <dd id="cart-delivery-fee" className="tabular-nums">
                  {totals.standardShippingFee === 0
                    ? "Free"
                    : formatInr(totals.standardShippingFee)}
                </dd>
              </div>
              <div className="mt-2 flex items-baseline justify-between border-t border-brand-line pt-3">
                <dt className="font-arco text-[18px] uppercase">Total</dt>
                <dd id="cart-subtotal" className="text-[24px] tabular-nums">
                  {formatInr(totals.cartPayable)}
                </dd>
              </div>
            </dl>

            {ADD8_FEATURES.placeOrder ? (
              <button
                id="checkout-btn"
                type="button"
                onClick={app.openCheckout}
                className="mt-4 flex min-h-14 w-full items-center justify-center rounded-full bg-brand-green px-6 text-[20px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard"
              >
                Checkout · {formatInr(totals.cartPayable)}
              </button>
            ) : (
              <>
                <button
                  id="checkout-btn"
                  type="button"
                  disabled
                  aria-describedby="checkout-note"
                  className="mt-4 flex min-h-14 w-full cursor-not-allowed items-center justify-center rounded-full bg-brand-milk px-6 text-[20px] text-brand-blue"
                >
                  Checkout opens soon
                </button>
                <p
                  id="checkout-note"
                  className="mt-2 text-center text-[16px] leading-[1.2] text-brand-muted"
                >
                  Online orders open soon. Your cart is saved on this device.
                </p>
              </>
            )}
          </footer>
        </>
      )}
    </aside>
  );
}

const LABEL_LEFT_OUT = ["refined sugar", "preservatives"] as const;

function AmountCell({ value }: { value: string | null }) {
  return (
    <td className="whitespace-nowrap px-3 py-2.5 text-right align-top tabular-nums sm:px-4">
      {value ?? (
        <span className="text-[16px] text-brand-muted">Being confirmed</span>
      )}
    </td>
  );
}

function LabelRows({
  rows,
  age,
}: {
  rows: readonly LabelRow[];
  age: AgeGroupId;
}) {
  return rows.map((row) => (
    <tr key={row.nutrient} className="border-t border-brand-line">
      <th
        scope="row"
        className="px-3 py-2.5 font-normal text-brand-brown sm:px-4"
      >
        {row.nutrient}
        {row.note && (
          <span className="mt-0.5 block text-[15px] leading-[1.2] text-brand-muted">
            {row.note}
          </span>
        )}
      </th>
      <AmountCell value={row.amount[age]} />
    </tr>
  ));
}

function FullLabel({ age }: { age: AgeGroupId }) {
  const serving = labelServing[age];

  return (
    <>
      <ul aria-label="What add8 leaves out" className="flex flex-wrap gap-2">
        {LABEL_LEFT_OUT.map((item) => (
          <li
            key={item}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-white px-3.5 text-[17px] text-brand-blue"
          >
            <span className="sr-only">Zero {item}</span>
            <span
              aria-hidden="true"
              className="font-arco text-[13px] text-brand-berry"
            >
              Zero
            </span>
            <s aria-hidden="true" className="hero-strike no-underline">
              {item}
            </s>
          </li>
        ))}
        <li className="inline-flex min-h-[34px] items-center rounded-full bg-white px-3.5 text-[17px] text-brand-blue">
          Vegetarian DHA
        </li>
      </ul>

      <div key={age} className="tab-content-enter mt-4">
        <p
          aria-hidden="true"
          className="pb-2 text-[17px] leading-[1.25] text-brand-brown"
        >
          Per {serving.sachet} sachet, for ages {serving.ages}, stirred into
          150–200 ml of milk
        </p>
        <div className="overflow-hidden rounded-[20px] bg-white">
          <table className="w-full text-left text-[17px] leading-[1.25] sm:text-[18px]">
            <caption className="sr-only">
              Per {serving.sachet} sachet, for ages {serving.ages}, stirred into
              150–200 ml of milk
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Nutrient</th>
                <th scope="col">Per sachet</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <LabelRows rows={labelBasics} age={age} />
            </tbody>
            {labelPillars.map((pillar) => (
              <tbody
                key={pillar.name}
                id={`label-${pillar.ingredient}`}
                className="bg-white"
              >
                <tr className="border-t border-brand-line bg-brand-milk">
                  <th
                    scope="rowgroup"
                    colSpan={2}
                    className="px-3 py-2 font-arco text-[15px] text-brand-blue sm:px-4"
                  >
                    <span
                      className={`label-dot tone-${pillar.tone}`}
                      aria-hidden="true"
                    />
                    {pillar.name}
                  </th>
                </tr>
                <LabelRows rows={pillar.rows} age={age} />
              </tbody>
            ))}
          </table>
        </div>
      </div>

      <h3 className="mt-7 font-arco text-[18px] text-brand-blue">
        Ingredients
      </h3>
      <dl className="mt-2 grid gap-3">
        {labelPillars.map((pillar) => (
          <div key={pillar.name}>
            <dt className="flex items-center text-brand-blue">
              <span
                className={`label-dot tone-${pillar.tone}`}
                aria-hidden="true"
              />
              {pillar.name}
            </dt>
            <dd className="mt-0.5">{pillar.ingredients}</dd>
          </div>
        ))}
        <div>
          <dt className="text-brand-blue">Flavours</dt>
          <dd className="mt-0.5">
            {labelFlavours.map((flavour, i) => (
              <span key={flavour.name}>
                {flavour.name} ({flavour.detail})
                {i < labelFlavours.length - 1 ? "; " : "."}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="text-brand-blue">Allergens</dt>
          <dd className="mt-0.5">Confirmed with the final label.</dd>
        </div>
      </dl>

      <h3 className="mt-7 font-arco text-[18px] text-brand-blue">
        How to make it
      </h3>
      <p className="mt-2">
        Tear one {serving.sachet} sachet and stir it into 150–200 ml of milk.
        One sachet is one day: no scoops, no guessing.
      </p>
      <p className="mt-2">
        Each serve stays sealed until you tear it, which protects the probiotics
        and DHA from humidity.
      </p>

      <p className="mt-6 border-t border-brand-line pt-4 text-[16px] text-brand-muted">
        Proposed formula. Final values are confirmed after testing and FSSAI
        review.
      </p>
    </>
  );
}

function ScoopDetail({ detailKey }: { detailKey: ScoopKey }) {
  const app = useAdd8();
  const detail = scoopIngredientsData[detailKey];

  return (
    <>
      <span className="inline-block rounded-full bg-brand-green px-3 py-[7px] text-[15px] leading-none text-brand-blue">
        {detail.tag}
      </span>
      <p className="mt-3 text-[20px] leading-[1.25] text-brand-blue">
        {detail.summary}
      </p>
      <ul className="mt-4 grid gap-2.5">
        {detail.highlights.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <svg
              className="mt-0.5 size-5 shrink-0 text-brand-green"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m4.5 10.5 3.5 3.5 7.5-8" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      <button
        type="button"
        id="modal-open-full-nutrition"
        onClick={() => app.openInfo("nutrition", detailKey)}
        className="btn-arrow press mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-[19px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard"
      >
        <span>View full nutrition facts</span>
        <svg
          className="size-4"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 10h12M11 5l5 5-5 5" />
        </svg>
      </button>
    </>
  );
}

const PHONE_SHEET = "(max-width: 767px)";
const FOCUSABLE =
  'button:not([disabled]), a[href], input[type="radio"]:checked';

/** The full label and the ingredient details: a bottom sheet on phones, a right-hand sheet from md. */
export function InfoDialog() {
  const app = useAdd8();
  const sheetRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ startY: number; startTime: number; dy: number } | null>(
    null,
  );
  const [age, setAge] = useState<AgeGroupId>("3-7");
  const isOpen = app.overlay === "info";
  const info = app.info;
  const scoopKey = info?.type === "scoop" ? info.key : null;
  const focus = info?.type === "nutrition" ? info.focus : undefined;
  const scoopDetail = scoopKey ? scoopIngredientsData[scoopKey] : null;
  const [scoopName, scoopSubtitle] = scoopDetail
    ? scoopDetail.title.split(" — ")
    : [];

  useEffect(() => {
    if (!isOpen) return;
    const opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    return () => opener?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus({ preventScroll: true });
    const body = bodyRef.current;
    if (!body) return;
    const target = focus ? document.getElementById(`label-${focus}`) : null;
    body.scrollTop = target
      ? Math.max(
          0,
          target.getBoundingClientRect().top -
            body.getBoundingClientRect().top -
            8,
        )
      : 0;
  }, [isOpen, info, focus]);

  function trapFocus(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab" || !sheetRef.current) return;
    const items = Array.from(
      sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function startDrag(event: PointerEvent<HTMLElement>) {
    if (!window.matchMedia(PHONE_SHEET).matches) return;
    if (
      event.target instanceof Element &&
      event.target.closest("button, label, input, a")
    )
      return;
    drag.current = { startY: event.clientY, startTime: event.timeStamp, dy: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    if (sheetRef.current) sheetRef.current.style.transition = "none";
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const sheet = sheetRef.current;
    if (!drag.current || !sheet) return;
    drag.current.dy = Math.max(0, event.clientY - drag.current.startY);
    sheet.style.transform = `translateY(${drag.current.dy}px)`;
  }

  function endDrag(event: PointerEvent<HTMLElement>) {
    const sheet = sheetRef.current;
    const state = drag.current;
    drag.current = null;
    if (!state || !sheet) return;
    sheet.style.transition = "";
    sheet.style.transform = "";
    const velocity = state.dy / Math.max(1, event.timeStamp - state.startTime);
    if (state.dy > 120 || velocity > 0.5) app.closeOverlays();
  }

  return (
    <section
      ref={sheetRef}
      id="story-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onKeyDown={trapFocus}
      className={
        "info-sheet fixed z-50 flex flex-col bg-brand-paper text-[18px] leading-[1.3] text-brand-brown [font-synthesis:none]" +
        (isOpen ? " is-open" : "")
      }
    >
      <header
        className="info-sheet-head shrink-0 border-b border-brand-line px-5 pb-3 pt-2.5 sm:px-7 md:pt-[max(24px,env(safe-area-inset-top))]"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-brand-line md:hidden"
        />
        <div className="flex items-start gap-4">
          {scoopDetail && (
            <img
              src={scoopDetail.img}
              alt=""
              width={120}
              height={120}
              className="size-16 shrink-0 rounded-full bg-white object-cover"
            />
          )}
          <div className="min-w-0 flex-1 pt-1.5">
            <h2
              id="modal-title"
              className="font-arco text-[22px] text-brand-blue [text-wrap:balance] sm:text-[24px]"
            >
              {scoopDetail ? scoopName : "The full label"}
            </h2>
            {scoopSubtitle && (
              <p className="mt-1.5 text-[17px] leading-none text-brand-muted">
                {scoopSubtitle}
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            id="modal-close-btn"
            type="button"
            aria-label="Close dialog"
            onClick={app.closeOverlays}
            className="press -mr-1 grid size-11 shrink-0 place-items-center rounded-full bg-brand-milk text-brand-blue transition-colors hover:bg-brand-cream"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {!scoopDetail && (
          <fieldset className="mt-3">
            <legend className="sr-only">Your child&apos;s age</legend>
            <div className="grid grid-cols-2 gap-1 rounded-full bg-brand-milk p-1">
              {ageGroups.map((group) => {
                const checked = age === group.id;
                return (
                  <label key={group.id} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="label-age"
                      value={group.id}
                      checked={checked}
                      onChange={() => setAge(group.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={
                        "flex min-h-11 items-center justify-center rounded-full px-2 text-center text-[17px] leading-[1.1] transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-blue " +
                        (checked
                          ? "bg-brand-blue text-brand-custard"
                          : "text-brand-blue hover:bg-brand-paper")
                      }
                    >
                      {group.label}, {labelServing[group.id].sachet}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
      </header>

      <div
        ref={bodyRef}
        id="modal-body"
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(28px,env(safe-area-inset-bottom))] pt-4 sm:px-7"
      >
        {scoopKey ? (
          <ScoopDetail detailKey={scoopKey} />
        ) : info ? (
          <FullLabel age={age} />
        ) : null}
      </div>
    </section>
  );
}

type CheckoutFieldName =
  | "name"
  | "phone"
  | "email"
  | "address"
  | "city"
  | "pincode"
  | "state";

type CheckoutValues = Record<CheckoutFieldName, string>;

interface CheckoutField {
  name: CheckoutFieldName;
  label: string;
  type: "text" | "tel" | "email";
  placeholder: string;
  autoComplete: string;
  inputMode?: "numeric";
  maxLength?: number;
  wide?: boolean;
  isValid: (value: string) => boolean;
  error: string;
}

const CHECKOUT_FIELDS: readonly CheckoutField[] = [
  {
    name: "name",
    label: "Full Name *",
    type: "text",
    placeholder: "e.g. Priya Sharma",
    autoComplete: "name",
    wide: true,
    isValid: (value) => value.length >= 2,
    error: "Please enter your full name.",
  },
  {
    name: "phone",
    label: "Mobile Number *",
    type: "tel",
    inputMode: "numeric",
    maxLength: 10,
    placeholder: "10-digit mobile number",
    autoComplete: "tel",
    isValid: (value) => /^[6-9]\d{9}$/.test(value),
    error: "Please enter a valid 10-digit Indian mobile number.",
  },
  {
    name: "email",
    label: "Email Address *",
    type: "email",
    placeholder: "parent@example.com",
    autoComplete: "email",
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    error: "Please enter a valid email address.",
  },
  {
    name: "address",
    label: "House No., Building, Street Address *",
    type: "text",
    placeholder: "Flat / Door No., Street, Landmark",
    autoComplete: "street-address",
    wide: true,
    isValid: (value) => value.length >= 5,
    error: "Please enter your complete street address.",
  },
  {
    name: "city",
    label: "City *",
    type: "text",
    placeholder: "e.g. Bengaluru",
    autoComplete: "address-level2",
    isValid: (value) => value.length >= 2,
    error: "Please enter your city.",
  },
  {
    name: "pincode",
    label: "Pincode *",
    type: "text",
    inputMode: "numeric",
    maxLength: 6,
    placeholder: "6-digit pincode",
    autoComplete: "postal-code",
    isValid: (value) => /^\d{6}$/.test(value),
    error: "Please enter a valid 6-digit pincode.",
  },
  {
    name: "state",
    label: "State *",
    type: "text",
    placeholder: "e.g. Karnataka",
    autoComplete: "address-level1",
    wide: true,
    isValid: (value) => value.length >= 2,
    error: "Please enter your state.",
  },
];

const EMPTY_CHECKOUT_VALUES: CheckoutValues = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  pincode: "",
  state: "",
};

function findInvalidCheckoutField(
  values: CheckoutValues,
): CheckoutField | undefined {
  return CHECKOUT_FIELDS.find((field) => !field.isValid(values[field.name].trim()));
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  upi: "UPI (Instant)",
  card: "Credit / Debit Card",
  cod: "Cash on Delivery",
};

const PAYMENT_OPTIONS: readonly {
  value: PaymentMethod;
  title: string;
  note: string;
  badge: string;
  badgeClassName: string;
}[] = [
  {
    value: "upi",
    title: "UPI — GPay / PhonePe / Paytm",
    note: "Instant verification • Zero extra fee",
    badge: "Recommended",
    badgeClassName:
      "px-2 py-0.5 rounded-full bg-[#E8F6E3] text-[#342C80] text-[13px] shrink-0",
  },
  {
    value: "card",
    title: "Credit / Debit Card",
    note: "Visa, Mastercard, RuPay accepted",
    badge: "No Fee",
    badgeClassName: "px-2 py-0.5 rounded-full bg-[#61BB46] text-[#342C80] text-[13px] shrink-0",
  },
  {
    value: "cod",
    title: "Cash on Delivery",
    note: "Pay in cash or UPI at doorstep",
    badge: "+₹29 fee",
    badgeClassName: "text-[11px] text-[#66322C] shrink-0",
  },
];

function CheckoutSummary() {
  const app = useAdd8();
  const { totals } = app;
  const [couponInput, setCouponInput] = useState("");
  const checkoutUpsells = app.upsellProducts.slice(0, 2);

  function handleApplyCoupon() {
    if (app.applyCouponCode(couponInput)) {
      setCouponInput("");
    }
  }

  return (
    <div className="bg-white border border-[#D3D0DC] rounded-[20px] p-4 sm:p-5 space-y-4 lg:sticky lg:top-0">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-sm sm:text-base text-[#342C80]">
          Order Summary
        </h4>
        <span
          id="checkout-item-count"
          className="px-2.5 py-0.5 rounded-full bg-[#DFDEEF] text-[#342C80] text-[11px]"
        >
          {totals.totalItems} {totals.totalItems === 1 ? "item" : "items"}
        </span>
      </div>

      <div
        id="checkout-items-list"
        className="space-y-2.5 max-h-52 overflow-y-auto pr-1"
      >
        {app.cart.map((item) => {
          const linePrice = item.price * item.qty;
          const lineMrp = (item.mrp || item.price) * item.qty;
          const saved = Math.max(0, lineMrp - linePrice);
          const imgSrc = item.img.startsWith("/")
            ? item.img
            : `/${item.img}`;
          return (
            <div
              key={item.id}
              className="flex items-center gap-2.5 bg-[#FAF8F0] border border-[#D3D0DC]/80 rounded-xl p-2"
            >
              <img
                src={imgSrc}
                alt={item.name}
                className="w-11 h-11 rounded-lg object-contain bg-white p-0.5 border border-[#D3D0DC] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-[#342C80] truncate">
                  {item.name}
                </div>
                <div className="text-[11px] text-[#676477]">
                  Qty {item.qty}
                  {saved > 0 ? ` • Saved ${formatInr(saved)}` : ""}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-[#342C80]">
                  {formatInr(linePrice)}
                </div>
                {saved > 0 && (
                  <div className="text-[11px] text-[#676477]/75 line-through">
                    {formatInr(lineMrp)}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-[#D3D0DC]/80 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#342C80]">
            Promo Code
          </span>
          <span className="text-[11px] text-[#676477]">
            ADD8FIRST • SUPER150 • GROW20
          </span>
        </div>

        <div
          id="checkout-applied-coupon"
          className={
            "rounded-xl bg-[#E8F6E3] border border-[#61BB46] px-3 py-1.5 flex items-center justify-between gap-2" +
            (totals.couponObj && totals.couponDiscount > 0
              ? ""
              : " hidden")
          }
        >
          <span
            id="checkout-applied-coupon-text"
            className="text-[11px] text-[#342C80]"
          >
            {totals.couponObj
              ? `${totals.couponObj.code} • Saved ${formatInr(totals.couponDiscount)}`
              : ""}
          </span>
          <button
            id="checkout-remove-coupon-btn"
            type="button"
            onClick={app.removeCoupon}
            className="text-[11px] text-[#66322C] hover:underline"
          >
            Remove
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="checkout-coupon-input"
            type="text"
            placeholder="Have a coupon code?"
            autoComplete="off"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleApplyCoupon();
              }
            }}
            className="checkout-input flex-1 min-w-0 px-3 py-2 rounded-xl text-xs uppercase tracking-wide"
          />
          <button
            id="checkout-coupon-apply-btn"
            type="button"
            onClick={handleApplyCoupon}
            className="shrink-0 px-3.5 py-2 rounded-xl bg-[#342C80] hover:bg-[#61BB46] text-[#FDF49B] hover:text-[#342C80] text-xs transition"
          >
            Apply
          </button>
        </div>
        <p
          id="checkout-coupon-feedback"
          className={
            `text-[11px] ${
              app.couponFeedback.isError
                ? "text-[#B91C1C]"
                : "text-[#342C80]"
            }` + (app.couponFeedback.text ? "" : " hidden")
          }
        >
          {app.couponFeedback.text}
        </p>
      </div>

      <div
        id="checkout-upsell-wrap"
        className={
          "pt-3 border-t border-[#D3D0DC]/80 space-y-2" +
          (checkoutUpsells.length === 0 ? " hidden" : "")
        }
      >
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#342C80]">
            Quick Add-ons
          </span>
          <span className="text-[11px] text-[#342C80]">
            1-Click Pair
          </span>
        </div>
        <div id="checkout-upsell-list" className="space-y-2">
          {checkoutUpsells.map((p) => {
            const imgSrc = p.image.startsWith("/")
              ? p.image
              : `/${p.image}`;
            return (
              <div
                key={p.id}
                className="flex items-center justify-between gap-2 bg-[#FAF8F0] border border-[#D3D0DC] rounded-xl px-2.5 py-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={imgSrc}
                    alt={p.name}
                    className="w-9 h-9 rounded-lg object-contain bg-white p-0.5 border border-[#D3D0DC] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#342C80] truncate">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-[#676477]">
                      {formatInr(p.price)}{" "}
                      <span className="text-[#342C80]">
                        ({p.discount})
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  data-checkout-upsell={p.id}
                  onClick={() => app.addCatalogProductToCart(p, 1)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] text-[13px] transition press"
                >
                  + Add
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div
        id="checkout-totals"
        className="pt-3 border-t border-[#D3D0DC]/80 space-y-1.5 text-xs text-[#676477]"
      >
        <div className="flex items-center justify-between">
          <span>Total MRP</span>
          <span id="checkout-mrp" className="text-[#342C80]">
            {formatInr(totals.totalMrp)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Product Discount</span>
          <span
            id="checkout-product-discount"
            className="text-[#342C80]"
          >
            -{formatInr(totals.productDiscount)}
          </span>
        </div>
        <div
          id="checkout-bundle-row"
          className={
            "flex items-center justify-between" +
            (totals.bundleDiscount <= 0 ? " hidden" : "")
          }
        >
          <span>Auto Bundle Discount (5%)</span>
          <span
            id="checkout-bundle-discount"
            className="text-[#342C80]"
          >
            -{formatInr(totals.bundleDiscount)}
          </span>
        </div>
        <div
          id="checkout-coupon-row"
          className={
            "flex items-center justify-between" +
            (totals.couponDiscount <= 0 ? " hidden" : "")
          }
        >
          <span>
            Coupon (
            <span id="checkout-summary-coupon-code">
              {totals.couponObj?.code || ""}
            </span>
            )
          </span>
          <span
            id="checkout-coupon-discount"
            className="text-[#342C80]"
          >
            -{formatInr(totals.couponDiscount)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Delivery Fee</span>
          <span
            id="checkout-delivery-fee"
            className={
              totals.shippingFee === 0
                ? "px-2 rounded-full bg-[#61BB46] text-[#342C80]"
                : "text-[#342C80]"
            }
          >
            {totals.shippingFee === 0
              ? "FREE"
              : formatInr(totals.shippingFee)}
          </span>
        </div>
        <div
          id="checkout-cod-row"
          className={
            "flex items-center justify-between" +
            (totals.codFee <= 0 ? " hidden" : "")
          }
        >
          <span>COD Handling Fee</span>
          <span
            id="checkout-cod-fee"
            className="text-[#66322C]"
          >
            +{formatInr(totals.codFee)}
          </span>
        </div>
      </div>

      <div
        id="checkout-savings-pill"
        className={
          "px-3 py-1.5 rounded-xl bg-[#FDF49B] border border-[#EDE2B8] text-[13px] text-[#342C80] text-center" +
          (totals.totalSavings <= 0 ? " hidden" : "")
        }
      >
        {totals.totalSavings > 0
          ? `Total Savings on Order: ${formatInr(totals.totalSavings)}`
          : ""}
      </div>

      <div className="flex items-center justify-between text-base text-[#342C80] pt-1 border-t border-[#D3D0DC]/70">
        <span>Amount Payable</span>
        <span id="checkout-grand-total">
          {formatInr(totals.grandTotal)}
        </span>
      </div>

      <button
        id="place-order-btn"
        type={ADD8_FEATURES.placeOrder ? "submit" : "button"}
        form="checkout-form"
        className="btn-sheen w-full py-3.5 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] font-display text-sm shadow-md shadow-[#61BB46]/25 press transition"
      >
        {`Place Order — ${formatInr(totals.grandTotal)} →`}
      </button>

      <p className="text-[11px] text-[#676477] text-center">
        100% Authentic • Pediatrician-Formulated • Easy 7-Day Returns
      </p>
    </div>
  );
}

function CheckoutSuccess({ show }: { show: boolean }) {
  const app = useAdd8();

  return (
    <div
      id="checkout-success"
      className={
        "flex-1 overflow-y-auto p-6 sm:p-10 text-center" +
        (!show ? " hidden" : "")
      }
    >
      <div className="max-w-md mx-auto space-y-4">
        <div className="checkout-success-badge w-16 h-16 rounded-full bg-[#61BB46] text-[#342C80] mx-auto flex items-center justify-center shadow-lg shadow-[#61BB46]/30">
          <svg
            className="w-8 h-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.5 9.5 17 19 7" />
          </svg>
        </div>

        <div>
          <span
            id="co-success-order-id"
            className="inline-block px-3 py-1 rounded-full bg-[#DFDEEF] text-[#342C80] text-xs tracking-wide"
          >
            {app.checkoutSuccess?.orderId}
          </span>
          <h4 className="font-arco text-xl sm:text-2xl text-[#342C80] mt-2">
            Order Confirmed!
          </h4>
          <p
            id="co-success-meta"
            className="text-xs sm:text-sm text-[#676477] mt-1.5"
          >
            {app.checkoutSuccess?.meta}
          </p>
        </div>

        <div
          id="co-success-summary"
          className="bg-white border border-[#D3D0DC] rounded-2xl p-4 text-left space-y-2 text-xs text-[#342C80]"
        >
          {app.checkoutSuccess && (
            <>
              <div className="space-y-1.5 pb-2 border-b border-[#D3D0DC]/70">
                {app.checkoutSuccess.items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {item.qty}× {item.name}
                    </span>
                    <span className="shrink-0">
                      {formatInr(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between">
                <span>Total Paid</span>
                <span className="text-[#342C80]">
                  {formatInr(app.checkoutSuccess.totalPaid)}
                </span>
              </div>
              {app.checkoutSuccess.totalSavings > 0 && (
                <div className="flex justify-between text-[#342C80]">
                  <span>You Saved</span>
                  <span>
                    {formatInr(app.checkoutSuccess.totalSavings)}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        <button
          id="co-continue-btn"
          type="button"
          onClick={app.closeOverlays}
          className="btn-sheen w-full sm:w-auto px-8 py-3 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] font-display text-sm shadow-md press transition"
        >
          Continue Shopping →
        </button>
      </div>
    </div>
  );
}

export function CheckoutModal() {
  const app = useAdd8();
  const { totals } = app;
  const [formError, setFormError] = useState("");
  const [invalidField, setInvalidField] = useState<CheckoutFieldName | null>(
    null,
  );
  const [formValues, setFormValues] = useState(EMPTY_CHECKOUT_VALUES);

  const isStdFree = totals.subtotal >= FREE_SHIPPING_THRESHOLD;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ADD8_FEATURES.placeOrder) return;
    if (app.cart.length === 0) {
      app.showToast("Your cart is empty!");
      return;
    }

    const failed = findInvalidCheckoutField(formValues);
    if (failed) {
      setInvalidField(failed.name);
      setFormError(failed.error);
      document.getElementById(`co-${failed.name}`)?.focus();
      return;
    }

    setInvalidField(null);
    setFormError("");
    const orderId = `#ADD8-${Math.floor(100000 + Math.random() * 900000)}`;

    app.completeCheckoutOrder({
      orderId,
      meta: `Delivering to ${formValues.name.trim()}, ${formValues.city.trim()} (${formValues.pincode.trim()}) • Paid via ${PAYMENT_LABELS[app.paymentMethod]}`,
      items: [...app.cart],
      totalPaid: totals.grandTotal,
      totalSavings: totals.totalSavings,
    });
  }

  const showSuccess = app.checkoutSuccess !== null;

  return (
    <div
      id="checkout-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      aria-hidden={!(app.overlay === "checkout")}
      inert={app.overlay !== "checkout"}
      className={
        "checkout-modal fixed inset-x-3 sm:inset-x-6 top-1/2 max-w-[960px] mx-auto bg-[#FAF8F0] z-50 rounded-[28px] shadow-2xl border border-[#D3D0DC] max-h-[92vh] flex flex-col overflow-hidden" +
        (app.overlay === "checkout" ? " is-open" : "")
      }
    >
      <div className="shrink-0 px-4 sm:px-6 py-3.5 border-b border-[#D3D0DC] bg-white/95 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/assets/add8-logo.svg?v=2"
            alt="add8"
            width={84}
            height={32}
            className="h-6 sm:h-7 w-auto block shrink-0"
          />
          <span className="text-[#D3D0DC] select-none">|</span>
          <h3
            id="checkout-modal-title"
            className="font-arco text-[15px] sm:text-[18px] text-[#342C80] truncate"
          >
            Secure Checkout
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="checkout-back-btn"
            type="button"
            onClick={() => app.openOverlay("cart")}
            className="px-3 py-1.5 rounded-full bg-[#DFDEEF]/75 hover:bg-[#EDE2B8] text-[#342C80] text-[13px] transition"
          >
            ← Back to Cart
          </button>
          <button
            id="checkout-close-btn"
            type="button"
            aria-label="Close Checkout"
            onClick={app.closeOverlays}
            className="w-8 h-8 rounded-full bg-[#DFDEEF] flex items-center justify-center text-[#342C80] hover:bg-[#EDE2B8] transition"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="checkout-main-view"
        className={
          "flex-1 overflow-y-auto p-4 sm:p-6" + (showSuccess ? " hidden" : "")
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-5 items-start">
          <form
            id="checkout-form"
            noValidate
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="bg-white border border-[#D3D0DC] rounded-[20px] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm sm:text-base text-[#342C80]">
                  1. Contact &amp; Delivery Address
                </h4>
                <span className="text-[11px] text-[#342C80] underline decoration-[#61BB46] decoration-2 underline-offset-4">
                  Fast Dispatch
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CHECKOUT_FIELDS.map((field) => (
                  <div
                    key={field.name}
                    className={field.wide ? "sm:col-span-2" : undefined}
                  >
                    <label
                      htmlFor={`co-${field.name}`}
                      className="block text-[11px] text-[#342C80] mb-1"
                    >
                      {field.label}
                    </label>
                    <input
                      id={`co-${field.name}`}
                      name={field.name}
                      type={field.type}
                      inputMode={field.inputMode}
                      maxLength={field.maxLength}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      required
                      value={formValues[field.name]}
                      onChange={(e) =>
                        setFormValues((v) => ({
                          ...v,
                          [field.name]: e.target.value,
                        }))
                      }
                      className={
                        "checkout-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm" +
                        (invalidField === field.name ? " is-invalid" : "")
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#D3D0DC] rounded-[20px] p-4 sm:p-5 space-y-2.5">
              <h4 className="font-display text-sm sm:text-base text-[#342C80]">
                2. Delivery Method
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label
                  data-delivery-card="standard"
                  className={
                    "checkout-radio-card rounded-2xl p-3 cursor-pointer flex items-start gap-2.5" +
                    (app.deliveryMethod === "standard" ? " is-selected" : "")
                  }
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="standard"
                    checked={app.deliveryMethod === "standard"}
                    onChange={(e) =>
                      app.setDeliveryMethod(e.target.value as DeliveryMethod)
                    }
                    className="mt-0.5 accent-[#342C80]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs text-[#342C80]">
                        Standard Delivery
                      </span>
                      <span
                        id="co-standard-fee-label"
                        className={
                          isStdFree
                            ? "text-xs px-2 rounded-full bg-[#61BB46] text-[#342C80]"
                            : "text-xs text-[#342C80]"
                        }
                      >
                        {isStdFree ? "FREE" : formatInr(STANDARD_SHIPPING_FEE)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#676477] mt-0.5">
                      2–4 business days • Free ≥ ₹999
                    </p>
                  </div>
                </label>

                <label
                  data-delivery-card="express"
                  className={
                    "checkout-radio-card rounded-2xl p-3 cursor-pointer flex items-start gap-2.5" +
                    (app.deliveryMethod === "express" ? " is-selected" : "")
                  }
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="express"
                    checked={app.deliveryMethod === "express"}
                    onChange={(e) =>
                      app.setDeliveryMethod(e.target.value as DeliveryMethod)
                    }
                    className="mt-0.5 accent-[#342C80]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs text-[#342C80]">
                        Express Priority
                      </span>
                      <span className="text-xs text-[#342C80]">
                        ₹79
                      </span>
                    </div>
                    <p className="text-[11px] text-[#676477] mt-0.5">
                      Next-day priority dispatch
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-white border border-[#D3D0DC] rounded-[20px] p-4 sm:p-5 space-y-2.5">
              <h4 className="font-display text-sm sm:text-base text-[#342C80]">
                3. Payment Method
              </h4>
              <div className="space-y-2">
                {PAYMENT_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    data-payment-card={option.value}
                    className={
                      "checkout-radio-card rounded-2xl p-3 cursor-pointer flex items-center justify-between gap-2" +
                      (app.paymentMethod === option.value ? " is-selected" : "")
                    }
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.value}
                        checked={app.paymentMethod === option.value}
                        onChange={(e) =>
                          app.setPaymentMethod(e.target.value as PaymentMethod)
                        }
                        className="accent-[#342C80]"
                      />
                      <span>
                        <span className="block text-xs text-[#342C80]">
                          {option.title}
                        </span>
                        <span className="block text-[11px] text-[#676477]">
                          {option.note}
                        </span>
                      </span>
                    </span>
                    <span className={option.badgeClassName}>{option.badge}</span>
                  </label>
                ))}
              </div>
            </div>

            <p
              id="co-form-error"
              role="alert"
              className={
                "rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2 text-xs text-[#B91C1C]" +
                (formError ? "" : " hidden")
              }
            >
              {formError}
            </p>
          </form>

          <CheckoutSummary />
        </div>
      </div>

      <CheckoutSuccess show={showSuccess} />
    </div>
  );
}

export function BackToTop() {
  const app = useAdd8();

  return (
    <button
      id="back-to-top-btn"
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={
        "back-to-top fixed bottom-5 right-4 sm:right-6 z-40 w-11 h-11 rounded-full bg-[#342C80] hover:bg-[#61BB46] text-[#FDF49B] hover:text-[#342C80] shadow-lg border-2 border-[#EDE2B8] flex items-center justify-center press" +
        (app.showBackToTop ? " is-visible" : "")
      }
    >
      <svg
        className="w-5 h-5"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 15V5M5 10l5-5 5 5" />
      </svg>
    </button>
  );
}

export function Toast() {
  const app = useAdd8();

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className={
        "toast-pill fixed bottom-5 left-1/2 z-[60] bg-[#342C80] text-[#FDF49B] border border-[#EDE2B8]/35 text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-xl whitespace-nowrap max-w-[90vw] truncate" +
        (app.toast.visible ? " is-visible" : "")
      }
    >
      {app.toast.message}
    </div>
  );
}
