"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdd8 } from "./add8-state";

/* Page order, so the scroll highlight moves left to right. "Our story" opens its own page
   but still lights up while the homepage founder band is in view. */
const navLinks = [
  { id: "essentials", label: "7 essentials", href: "/#essentials" },
  { id: "ingredients", label: "Ingredients", href: "/#ingredients" },
  { id: "our-story", label: "Our story", href: "/our-story" },
  { id: "faqs", label: "FAQs", href: "/#faqs" },
] as const;

const iconButton =
  "w-11 h-11 rounded-full flex items-center justify-center text-[#342C80] hover:bg-[#DFDEEF] press transition shrink-0";

export function SiteHeader() {
  const app = useAdd8();
  const onStoryPage = usePathname() === "/our-story";
  const isActive = (id: string): boolean =>
    onStoryPage ? id === "our-story" : app.activeNav === id;

  return (
    <>
      <header
        id="site-header"
        className="sticky top-0 z-40 lg:h-[82px] pt-2.5 pb-1 px-2.5 sm:px-6 lg:px-4 pointer-events-none"
      >
        <div className="pointer-events-auto">
          <div
            id="nav-pill-bar"
            className={
              "nav-pill-bar nav-enter mx-auto bg-[#FAF8F0]/95 backdrop-blur-md rounded-full pl-4 pr-1.5 lg:pl-6 lg:pr-2 h-[58px] flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 border border-[#D3D0DC]" +
              (app.scrolled ? " nav-scrolled" : "")
            }
          >
            <Link
              href="/#home"
              aria-label="add8 Home"
              className="flex items-center justify-self-start shrink-0 rounded-lg transition hover:scale-[1.03] press"
            >
              <img
                src="/assets/add8-logo.svg?v=2"
                alt="add8"
                width={125}
                height={47}
                className="h-[26px] lg:h-[30px] w-auto block shrink-0"
              />
            </Link>

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5"
            >
              <div className="relative" id="desktop-shop-wrapper">
                <button
                  id="desktop-shop-btn"
                  type="button"
                  aria-expanded={app.desktopShopOpen}
                  aria-haspopup="true"
                  className={
                    "whitespace-nowrap px-3.5 py-2 rounded-full text-[19px] text-[#342C80] hover:bg-[#DFDEEF] transition flex items-center gap-1" +
                    (app.desktopShopOpen ? " bg-[#DFDEEF]" : "")
                  }
                  onKeyDown={app.handleDesktopShopKey}
                  onClick={app.toggleDesktopShop}
                >
                  <span>Shop</span>
                  <svg
                    id="desktop-shop-chevron"
                    className={
                      "w-3.5 h-3.5 transition-transform" +
                      (app.desktopShopOpen ? " rotate-180" : "")
                    }
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path
                      d="m6 8 4 4 4-4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div
                  id="desktop-shop-menu"
                  role="menu"
                  aria-label="Shop Pack Options"
                  inert={!app.desktopShopOpen}
                  className={
                    "desktop-dropdown absolute left-0 top-full mt-2 w-72 bg-[#FAF8F0] rounded-[20px] border border-[#D3D0DC] p-2 z-50" +
                    (app.desktopShopOpen ? " is-open" : "")
                  }
                  onKeyDown={app.handleDesktopMenuKey}
                >
                  <button
                    type="button"
                    role="menuitem"
                    data-open-shop=""
                    data-pack="15"
                    className="w-full text-left px-3 py-2.5 rounded-[14px] hover:bg-[#EDE2B8]/60 transition flex items-center justify-between"
                    onClick={() => app.openShop("15")}
                  >
                    <div>
                      <div className="text-[18px] leading-tight text-[#342C80]">
                        15-day trial pack
                      </div>
                      <div className="text-[15px] text-[#66322C]">
                        15 sachets · Chocolate
                      </div>
                    </div>
                    <span className="text-[19px] text-[#342C80]">₹749</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    data-open-shop=""
                    data-pack="30"
                    className="w-full text-left px-3 py-2.5 rounded-[14px] hover:bg-[#EDE2B8]/60 transition flex items-center justify-between mt-1"
                    onClick={() => app.openShop("30")}
                  >
                    <div>
                      <div className="text-[18px] leading-tight text-[#342C80] flex items-center gap-1.5">
                        <span>30-day pack</span>
                        <span className="px-2 rounded-full bg-[#CD1F4C] text-[#FDF49B] text-[13px]">
                          Best
                        </span>
                      </div>
                      <div className="text-[15px] text-[#66322C]">
                        30 sachets · Chocolate
                      </div>
                    </div>
                    <span className="text-[19px] text-[#342C80]">₹1,299</span>
                  </button>
                </div>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  data-nav-link=""
                  data-section={link.id}
                  aria-current={isActive(link.id) ? "true" : undefined}
                  className={
                    "whitespace-nowrap px-3.5 py-2 rounded-full text-[19px] transition" +
                    (isActive(link.id)
                      ? " bg-[#342C80] text-[#FDF49B]"
                      : " text-[#342C80] hover:bg-[#DFDEEF]")
                  }
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-self-end gap-0.5 shrink-0">
              <button
                id="search-toggle-btn"
                type="button"
                aria-label="Toggle search"
                aria-expanded={app.searchOpen}
                className={"hidden lg:flex " + iconButton}
                onClick={app.toggleSearch}
              >
                <svg
                  className="w-[22px] h-[22px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </button>

              <button
                id="profile-btn"
                type="button"
                aria-label="Account"
                className={"hidden lg:flex " + iconButton}
                onClick={() =>
                  app.showToast("Parent Portal & Subscriptions coming soon!")
                }
              >
                <svg
                  className="w-[22px] h-[22px]"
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
              </button>

              <button
                type="button"
                data-open-shop=""
                className="btn-arrow order-first lg:order-last mr-0.5 lg:mr-0 lg:ml-1 h-10 lg:h-11 px-3.5 lg:px-5 rounded-full bg-[#61BB46] hover:bg-[#342C80] text-[#342C80] hover:text-[#FDF49B] text-[17px] lg:text-[19px] press transition flex items-center gap-1.5 whitespace-nowrap"
                onClick={() => app.openShop()}
              >
                <span>Shop now</span>
                <svg
                  className="hidden lg:block w-[15px] h-[15px]"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 10h12M11 5l5 5-5 5" />
                </svg>
              </button>

              <button
                id="cart-open-btn"
                type="button"
                aria-label="Open shopping cart"
                className={"relative " + iconButton}
                onClick={() => app.openOverlay("cart")}
              >
                <svg
                  className="w-[22px] h-[22px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="20" r="1.4" />
                  <circle cx="18" cy="20" r="1.4" />
                  <path d="M2.5 3.5h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h9.3a1.5 1.5 0 0 0 1.4-1.1l1.5-6.8H6.2" />
                </svg>
                <span
                  key={app.badgeBumpKey}
                  id="cart-badge"
                  className={
                    "absolute top-0.5 right-0 min-w-[18px] h-[18px] px-1 rounded-full bg-[#61BB46] text-[#342C80] text-[13px] leading-none flex items-center justify-center" +
                    (app.badgeBumpKey > 0 ? " badge-bump" : "")
                  }
                >
                  {app.itemCount}
                </span>
              </button>

              <button
                id="menu-open-btn"
                type="button"
                aria-label="Open navigation menu"
                className={"lg:hidden " + iconButton}
                onClick={() => app.openOverlay("menu")}
              >
                <svg
                  className="w-[22px] h-[22px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h11" />
                </svg>
              </button>
            </div>
          </div>

          <div
            id="search-panel"
            inert={!app.searchOpen}
            className={
              "search-collapse hidden lg:grid mt-1.5 mx-auto max-w-[1120px] rounded-[20px] bg-[#FAF8F0]/95 backdrop-blur-md border border-[#D3D0DC]" +
              (app.searchOpen ? " is-open" : "")
            }
          >
            <div>
            <div className="px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <div className="relative flex-1 max-w-md">
                <input
                  id="search-input"
                  type="search"
                  placeholder="Search 7 essentials, moringa, sugar..."
                  className="w-full pl-9 pr-4 py-2 text-[17px] rounded-full bg-white border border-[#D3D0DC] focus:outline-none focus:border-[#342C80] text-[#342C80] placeholder:text-[#676477]"
                  onKeyDown={app.handleSearchKey}
                />
                <svg
                  className="w-4 h-4 text-[#676477] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </div>
              <div id="search-suggestions" className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  data-jump="#essentials"
                  className="px-3 py-1 rounded-full bg-[#DFDEEF]/70 border border-[#D3D0DC] text-[15px] text-[#342C80] hover:bg-[#EDE2B8] transition"
                  onClick={() => app.searchJump("#essentials")}
                >
                  7 Essentials
                </button>
                <button
                  type="button"
                  data-jump="#ingredients"
                  className="px-3 py-1 rounded-full bg-[#DFDEEF]/70 border border-[#D3D0DC] text-[15px] text-[#342C80] hover:bg-[#EDE2B8] transition"
                  onClick={() => app.searchJump("#ingredients")}
                >
                  Moringa &amp; Amla
                </button>
                <button
                  type="button"
                  data-jump="#home"
                  className="px-3 py-1 rounded-full bg-[#DFDEEF]/70 border border-[#D3D0DC] text-[15px] text-[#342C80] hover:bg-[#EDE2B8] transition"
                  onClick={() => app.searchJump("#home")}
                >
                  Zero Sugar
                </button>
                <button
                  type="button"
                  data-jump="#our-story"
                  className="px-3 py-1 rounded-full bg-[#DFDEEF]/70 border border-[#D3D0DC] text-[15px] text-[#342C80] hover:bg-[#EDE2B8] transition"
                  onClick={() => app.searchJump("#our-story")}
                >
                  Dr. Monisha
                </button>
                <button
                  type="button"
                  data-jump="#how-it-works"
                  className="px-3 py-1 rounded-full bg-[#DFDEEF]/70 border border-[#D3D0DC] text-[15px] text-[#342C80] hover:bg-[#EDE2B8] transition"
                  onClick={() => app.searchJump("#how-it-works")}
                >
                  How It Works
                </button>
              </div>
            </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
