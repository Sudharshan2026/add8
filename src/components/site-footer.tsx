"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useAdd8 } from "./add8-state";

type FooterLink =
  | { label: string; href: string }
  | { label: string; action: "shop" | "nutrition" }
  | { label: string; toast: string };

const linkGroups: { title: string; links: FooterLink[] }[] = [
  {
    title: "Quick links",
    links: [
      { label: "Home", href: "/#home" },
      { label: "Shop", action: "shop" },
      { label: "Our story", href: "/our-story" },
      { label: "FAQs", href: "/#faqs" },
    ],
  },
  {
    title: "Product info",
    links: [
      { label: "7 Essentials", href: "/#essentials" },
      { label: "Ingredients", href: "/#ingredients" },
      { label: "Nutrition facts", action: "nutrition" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", toast: "Reach us at care@add8nutrition.com" },
      { label: "Track order", toast: "Order tracking opens after checkout" },
      { label: "Returns & refunds", toast: "Easy 14-day unopened pack returns" },
      { label: "Help center", toast: "Help Center: Mon–Sat, 9am–6pm IST" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & conditions", toast: "Terms & Conditions — ADD8 Nutraceuticals" },
      { label: "Privacy policy", toast: "We respect your family's privacy" },
      { label: "Shipping policy", toast: "Free shipping on orders above ₹999" },
      { label: "Cancellation policy", toast: "Orders can be cancelled before dispatch" },
    ],
  },
];

const socialLinks: { label: string; icon: ReactNode }[] = [
  {
    label: "Facebook",
    icon: (
      <path
        fill="currentColor"
        d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"
      />
    ),
  },
  {
    label: "Instagram",
    icon: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
        </g>
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <path
        fill="currentColor"
        d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z"
      />
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <path
        fill="currentColor"
        d="M6.9 8.5H3.5V20h3.4V8.5ZM5.2 3A2 2 0 1 0 5.2 7a2 2 0 0 0 0-4ZM20.5 13.4c0-3.2-1.7-4.9-4.3-4.9-1.8 0-2.7 1-3.2 1.8V8.5H9.6V20H13v-5.7c0-1.5.3-3 2.1-3 1.8 0 1.9 1.7 1.9 3.1V20h3.5v-6.6Z"
      />
    ),
  },
];

const linkClass = "inline-block py-1 text-left transition-colors hover:text-brand-custard";
const headingClass = "font-arco font-bold text-[16px] leading-none text-brand-custard";
const zoneClass = "lg:border-l lg:border-brand-cream/20";

export function SiteFooter(): ReactNode {
  const app = useAdd8();

  function renderLink(link: FooterLink): ReactNode {
    if ("href" in link) {
      return (
        <Link href={link.href} className={linkClass}>
          {link.label}
        </Link>
      );
    }
    if ("action" in link) {
      return link.action === "shop" ? (
        <button type="button" data-open-shop="" className={linkClass} onClick={() => app.openShop()}>
          {link.label}
        </button>
      ) : (
        <button
          type="button"
          id="open-nutrition-btn"
          className={linkClass}
          onClick={() => app.openInfo("nutrition")}
        >
          {link.label}
        </button>
      );
    }
    return (
      <button
        type="button"
        data-toast={link.toast}
        className={linkClass}
        onClick={() => app.showToast(link.toast)}
      >
        {link.label}
      </button>
    );
  }

  return (
    <footer
      className="relative overflow-clip bg-brand-blue pt-11 pb-[88px] text-[19px] leading-[1.2] text-brand-cream [font-synthesis:none] lg:pt-0 lg:pb-[72px]"
    >
      <div className="reveal relative z-10 mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mb-9 border-t border-brand-custard/30 lg:mb-12" />

        <div className="stagger-group grid gap-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3.2fr)] lg:gap-0">
          <div className="reveal-left lg:pr-8">
            <img
              src="/assets/add8-logo-light.svg?v=2"
              alt="add8"
              width={117}
              height={44}
              className="block h-11 w-auto"
            />
            <p className="mt-2.5 text-[22px]">Adding goodness to growing years.</p>
            <ul className="mt-5 flex gap-2.5" aria-label="add8 on social media">
              {socialLinks.map(({ label, icon }) => (
                <li key={label}>
                  <Link
                    href="/#home"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full bg-brand-cream text-brand-blue transition hover:-translate-y-0.5 hover:bg-brand-custard"
                  >
                    <svg className="size-[19px]" viewBox="0 0 24 24" aria-hidden="true">
                      {icon}
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className={`stagger-item grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4 lg:px-8 ${zoneClass}`}
          >
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h2 className={headingClass}>{group.title}</h2>
                <ul className="mt-3.5 grid gap-0.5">
                  {group.links.map((link) => (
                    <li key={link.label}>{renderLink(link)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className={`reveal-right lg:pl-8 ${zoneClass}`}>
            <h2 className={`${headingClass} text-[18px]`}>Stay connected</h2>
            <p className="mt-2">Get updates, offers and more!</p>
            <form
              id="newsletter-form"
              className="relative mt-3.5 max-w-[420px]"
              noValidate
              onSubmit={app.subscribe}
            >
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                autoComplete="email"
                required
                className="h-[52px] w-full rounded-full border-0 bg-brand-paper pl-5 pr-[60px] text-[19px] text-brand-blue placeholder:text-brand-muted"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="absolute right-1 top-1 grid size-11 place-items-center rounded-full bg-brand-green text-brand-blue transition hover:bg-brand-custard press"
              >
                <svg
                  className="size-5"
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
            </form>
            <p
              id="newsletter-feedback"
              className="mt-2 min-h-[22px] text-[17px] text-brand-custard"
              aria-live="polite"
            >
              {app.newsletterFeedback}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center gap-3 border-t border-brand-cream/20 pt-6 text-center text-[17px] lg:mt-10 lg:flex-row lg:justify-between lg:px-[72px]">
          <p>© 2026 add8. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Powered by
            <a
              href="https://www.pugazhvi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center rounded-full bg-brand-paper px-3 py-1 transition hover:scale-105"
            >
              <img
                src="/media/webp/pugazhvi-logo.webp"
                alt="Pugazhvi Tech"
                width={72}
                height={24}
                loading="lazy"
                className="block h-6 w-auto"
              />
            </a>
          </p>
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5">
            Made with
            <svg className="size-4 text-brand-green" viewBox="0 0 24 24" role="img" aria-label="love">
              <path
                fill="currentColor"
                d="M12 20.5s-7-4.4-8.8-9.1C2 8.2 4.2 5 7.4 5c2 0 3.5 1.1 4.6 2.6C13.1 6.1 14.6 5 16.6 5 19.8 5 22 8.2 20.8 11.4 19 16.1 12 20.5 12 20.5Z"
              />
            </svg>
            for healthier, happier kids · India
            <svg className="h-[15px] w-[22px]" viewBox="0 0 24 16" role="img" aria-label="India flag">
              <rect width="24" height="5.33" fill="#FF9933" />
              <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
              <rect y="10.67" width="24" height="5.33" fill="#138808" />
              <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.9" />
            </svg>
          </p>
        </div>
      </div>

      <img
        src="/media/webp/leaf-cluster.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -left-1.5 bottom-1.5 z-[2] w-[60px] select-none lg:w-[88px]"
      />
      <img
        src="/media/webp/leaf-cluster.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-1.5 bottom-1.5 z-[2] w-[60px] -scale-x-100 select-none lg:w-[88px]"
      />
      <svg
        className="pointer-events-none absolute bottom-0 left-0 block h-[22px] w-full lg:h-7"
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,12 C320,30 620,2 960,18 C1180,28 1340,8 1440,14 L1440,28 L0,28 Z" fill="#FDF49B" />
      </svg>
    </footer>
  );
}
