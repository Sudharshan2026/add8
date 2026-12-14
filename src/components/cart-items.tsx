"use client";

import { formatInr, useAdd8, type CartItem } from "./add8-state";

const stepButtonClass =
  "grid size-10 place-items-center rounded-full text-brand-blue transition-colors hover:bg-brand-milk disabled:opacity-40";

function StepIcon({ plus }: { plus?: boolean }) {
  return (
    <svg
      className="size-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={plus ? "M3 8h10M8 3v10" : "M3 8h10"} />
    </svg>
  );
}

export function EmptyCart() {
  const app = useAdd8();

  function shopProducts() {
    app.closeOverlays();
    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
      <img
        src="/assets/prod-superfood-choco.svg"
        alt=""
        width={120}
        height={120}
        className="size-[120px] rounded-[28px] bg-brand-cream object-contain p-3"
      />
      <p className="mt-5 font-arco text-[20px] uppercase leading-none text-brand-blue">
        Your cart is empty
      </p>
      <p className="mt-2 text-[18px] leading-[1.3] text-brand-brown">
        Pick a flavour to get started.
      </p>
      <button
        type="button"
        id="empty-shop-btn"
        onClick={shopProducts}
        className="mt-6 inline-flex min-h-12 items-center rounded-full bg-brand-green px-7 text-[19px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard"
      >
        Shop the drink mix
      </button>
    </div>
  );
}

function CartLine({ item }: { item: CartItem }) {
  const app = useAdd8();
  const linePrice = item.price * item.qty;
  const lineMrp = (item.mrp || item.price) * item.qty;
  const imgSrc = item.img.startsWith("/") ? item.img : `/${item.img}`;

  return (
    <li className="grid grid-cols-[76px_1fr] gap-3.5 border-b border-brand-line py-4 last:border-b-0">
      <img
        src={imgSrc}
        alt=""
        width={76}
        height={76}
        className="size-[76px] rounded-[20px] bg-brand-cream object-contain p-1.5"
      />
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[19px] leading-[1.15] text-brand-blue">
              {item.name}
            </p>
            {item.subtitle && (
              <p className="mt-0.5 text-[16px] leading-[1.2] text-brand-brown">
                {item.subtitle}
              </p>
            )}
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[19px] leading-none text-brand-blue tabular-nums">
              {formatInr(linePrice)}
            </p>
            {lineMrp > linePrice && (
              <p className="mt-1 text-[15px] leading-none text-brand-muted line-through tabular-nums">
                {formatInr(lineMrp)}
              </p>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <div
            role="group"
            aria-label={`Quantity of ${item.name}`}
            className="flex items-center rounded-full border border-brand-line bg-white"
          >
            <button
              type="button"
              aria-label={
                item.qty === 1 ? `Remove ${item.name}` : "Decrease quantity"
              }
              onClick={() => app.changeCart(item.id, -1)}
              className={stepButtonClass}
            >
              <StepIcon />
            </button>
            <span
              aria-live="polite"
              className="w-7 text-center text-[18px] leading-none text-brand-blue tabular-nums"
            >
              {item.qty}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={item.qty >= 20}
              onClick={() => app.changeCart(item.id, 1)}
              className={stepButtonClass}
            >
              <StepIcon plus />
            </button>
          </div>
          <button
            type="button"
            aria-label={`Remove ${item.name}, ${item.subtitle}`}
            onClick={() => app.changeCart(item.id, null)}
            className="min-h-10 px-1 text-[16px] text-brand-muted underline decoration-brand-line underline-offset-4 transition-colors hover:text-brand-berry hover:decoration-current"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export function CartItems() {
  const app = useAdd8();

  return (
    <ul aria-label="Items in your cart">
      {app.cart.map((item) => (
        <CartLine key={item.id} item={item} />
      ))}
    </ul>
  );
}
