"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  ADD8_FEATURES,
  BUNDLE_DISCOUNT_RATE,
  BUNDLE_DISCOUNT_THRESHOLD,
  COD_HANDLING_FEE,
  COUPONS,
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  categoriesData,
  essentialsArcOrder,
  essentialIngredient,
  essentialsData,
  ageGroupProducts,
  packs,
  scoopIngredientsData,
  searchRoutes,
  type CatalogProduct,
  type CategoryKey,
  type CouponDefinition,
  type EssentialKey,
  type PackKey,
  type ScoopKey,
} from "./product-data";

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  mrp: number;
  qty: number;
  img: string;
}

type Overlay = "menu" | "shop" | "cart" | "info" | "checkout";
type InfoState =
  | { type: "nutrition"; focus?: ScoopKey }
  | { type: "scoop"; key: ScoopKey };
export type DeliveryMethod = "standard" | "express";
export type PaymentMethod = "upi" | "card" | "cod";

interface OrderConfirmation {
  orderId: string;
  meta: string;
  items: CartItem[];
  totalPaid: number;
  totalSavings: number;
}

const CART_STORAGE_KEY = "add8-cart-v1";

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.subtitle === "string" &&
    typeof item.img === "string" &&
    typeof item.price === "number" &&
    typeof item.mrp === "number" &&
    Number.isInteger(item.qty) &&
    (item.qty as number) > 0
  );
}

function readSavedCart(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch (error) {
    console.error("Could not read the saved cart", error);
    return [];
  }
}

export function formatInr(amount: number): string {
  return `₹${Math.max(0, Math.round(amount)).toLocaleString("en-IN")}`;
}

function usePageState() {
  const router = useRouter();
  const [desktopShopOpen, setDesktopShopOpen] = useState(false);
  const [drawerShopOpen, setDrawerShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [info, setInfo] = useState<InfoState | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeNav, setActiveNav] = useState("home");

  const [essentialKey, setEssentialKey] = useState<EssentialKey>(
    essentialsArcOrder[0],
  );
  const [essentialRevision, setEssentialRevision] = useState(0);

  const [activeScoop, setActiveScoop] = useState<ScoopKey>("moringa");

  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(
    null,
  );
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightRevision, setSpotlightRevision] = useState(0);

  const [selectedPack, selectPack] = useState<PackKey>("30");
  const [shopQuantity, setShopQuantity] = useState(1);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [badgeBumpKey, setBadgeBumpKey] = useState(0);
  const [appliedCouponCode, setAppliedCouponCode] = useState<
    CouponDefinition["code"] | null
  >(null);
  const [couponFeedback, setCouponFeedback] = useState<{
    text: string;
    isError: boolean;
  }>({ text: "", isError: false });

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [checkoutSuccess, setCheckoutSuccess] =
    useState<OrderConfirmation | null>(null);

  const [newsletterFeedback, setNewsletterFeedback] = useState("");
  const [toast, setToast] = useState({ message: "", visible: false });

  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const searchFocusTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const arcTourTimer = useRef<ReturnType<typeof setInterval> | undefined>(
    undefined,
  );
  const arcTourStartedOnce = useRef(false);
  const arcTourPausedByUser = useRef(false);
  const arcTourFinished = useRef(false);
  const currentEssentialRef = useRef<EssentialKey>(essentialsArcOrder[0]);

  const showToast = useCallback((message: string) => {
    clearTimeout(toastTimer.current);
    setToast({ message, visible: true });
    toastTimer.current = setTimeout(() => {
      setToast({ message, visible: false });
    }, 2800);
  }, []);

  const stopArcTour = useCallback(() => {
    if (arcTourTimer.current) {
      clearInterval(arcTourTimer.current);
      arcTourTimer.current = undefined;
    }
  }, []);

  const applyEssentialSelection = useCallback(
    (key: EssentialKey, animateDetail = true) => {
      currentEssentialRef.current = key;
      setEssentialKey(key);
      if (animateDetail) {
        setEssentialRevision((rev) => rev + 1);
      }
    },
    [],
  );

  // One pass through the seven on first view, then it stops for good (no endless timer).
  const startArcTour = useCallback(() => {
    const prefersReducedMotion = Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    );
    if (prefersReducedMotion || arcTourFinished.current) return;
    stopArcTour();
    arcTourTimer.current = setInterval(() => {
      const idx = essentialsArcOrder.indexOf(currentEssentialRef.current);
      const nextIdx = idx + 1;
      if (nextIdx >= essentialsArcOrder.length) {
        arcTourFinished.current = true;
        stopArcTour();
        return;
      }
      applyEssentialSelection(essentialsArcOrder[nextIdx], true);
    }, 2500);
  }, [applyEssentialSelection, stopArcTour]);

  const triggerEssentialsArcShow = useCallback(() => {
    if (arcTourStartedOnce.current) return;
    arcTourStartedOnce.current = true;
    const prefersReducedMotion = Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    );
    applyEssentialSelection(essentialsArcOrder[0], !prefersReducedMotion);
    startArcTour();
  }, [applyEssentialSelection, startArcTour]);

  useEffect(() => {
    document.documentElement.dataset.categoriesEnabled = String(
      Boolean(ADD8_FEATURES.categories),
    );

    function onDocumentClick(event: MouseEvent) {
      const wrapper = document.getElementById("desktop-shop-wrapper");
      if (
        event.target instanceof Node &&
        wrapper &&
        !wrapper.contains(event.target)
      ) {
        setDesktopShopOpen(false);
      }
    }

    function onDocumentKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setDesktopShopOpen(false);
        setOverlay(null);
      }
    }

    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
    );
    const sectionTargets = navLinks
      .map((link) => {
        const id = link.dataset.section ?? link.hash.slice(1);
        const el = id ? document.getElementById(id) : null;
        return el ? { id, el } : null;
      })
      .filter((item): item is { id: string; el: HTMLElement } => item !== null);

    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    let revealObserver: IntersectionObserver | null = null;

    function markRevealVisible(el: HTMLElement) {
      if (el.classList.contains("is-visible")) return;
      el.classList.add("is-visible");
      revealObserver?.unobserve(el);
      const settleDelay = el.id === "essentials" ? 1300 : 900;
      setTimeout(() => {
        el.classList.add("is-settled");
      }, settleDelay);
      if (el.id === "essentials") {
        triggerEssentialsArcShow();
      }
    }

    function revealVisibleInViewport() {
      const thresholdY = window.innerHeight * 0.94;
      for (const el of reveals) {
        if (el.hidden || el.classList.contains("is-visible")) continue;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) continue;
        if (rect.top < thresholdY && rect.bottom >= -40) {
          markRevealVisible(el);
        }
      }
    }

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target instanceof HTMLElement) {
              markRevealVisible(entry.target);
            }
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px -30px 0px" },
      );
      reveals.forEach((el) => revealObserver?.observe(el));
      revealVisibleInViewport();
    } else {
      reveals.forEach((el) => el.classList.add("is-visible", "is-settled"));
    }

    function onScrollUpdate() {
      setScrolled(window.scrollY > 12);
      setShowBackToTop(window.scrollY > 480);

      const scrollMarker = window.scrollY + 140;
      // Pick the lowest section already scrolled past, whatever order the nav lists them in.
      let activeId = "home";
      let activeTop = -Infinity;
      for (const item of sectionTargets) {
        const top = item.el.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollMarker && top > activeTop) {
          activeId = item.id;
          activeTop = top;
        }
      }
      setActiveNav(activeId);
      revealVisibleInViewport();
    }

    let scrollRafPending = false;
    function onScroll() {
      if (scrollRafPending) return;
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        onScrollUpdate();
      });
    }

    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onDocumentKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScrollUpdate();
    // A re-run of this effect (e.g. React's dev double-invoke) cleared the tour; carry on where it was
    if (arcTourStartedOnce.current && !arcTourPausedByUser.current) {
      startArcTour();
    }

    return () => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onDocumentKey);
      window.removeEventListener("scroll", onScroll);
      revealObserver?.disconnect();
      clearTimeout(toastTimer.current);
      clearTimeout(searchFocusTimer.current);
      stopArcTour();
    };
  }, [startArcTour, stopArcTour, triggerEssentialsArcShow]);

  const cartLoaded = useRef(false);

  useEffect(() => {
    // Restore after hydration: reading storage during render would not match the server HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCart(readSavedCart());
    cartLoaded.current = true;
  }, []);

  useEffect(() => {
    if (!cartLoaded.current) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Could not save the cart", error);
    }
  }, [cart]);

  useEffect(() => {
    document.body.style.overflow = overlay ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlay]);

  const effectiveCouponCode = useMemo(() => {
    if (!appliedCouponCode) return null;
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const coupon = COUPONS[appliedCouponCode];
    if (!coupon || subtotal < coupon.minOrder) return null;
    return appliedCouponCode;
  }, [appliedCouponCode, cart]);

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalMrp = cart.reduce(
      (sum, item) => sum + (item.mrp || item.price) * item.qty,
      0,
    );
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const productDiscount = Math.max(0, totalMrp - subtotal);

    const bundleDiscount =
      subtotal >= BUNDLE_DISCOUNT_THRESHOLD
        ? Math.round(subtotal * BUNDLE_DISCOUNT_RATE)
        : 0;

    const couponObj = effectiveCouponCode ? COUPONS[effectiveCouponCode] : null;
    let couponDiscount = 0;
    if (couponObj && subtotal > 0) {
      const discountableBase = Math.max(0, subtotal - bundleDiscount);
      if (couponObj.type === "percent") {
        const raw = Math.round((discountableBase * couponObj.value) / 100);
        couponDiscount = couponObj.maxDiscount
          ? Math.min(raw, couponObj.maxDiscount)
          : raw;
      } else {
        couponDiscount = couponObj.value;
      }
      couponDiscount = Math.min(couponDiscount, discountableBase);
    }

    const netMerchandise = Math.max(
      0,
      subtotal - bundleDiscount - couponDiscount,
    );
    const standardShippingFee =
      totalItems === 0
        ? 0
        : subtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_FEE;
    const shippingFee =
      totalItems === 0
        ? 0
        : deliveryMethod === "express"
          ? EXPRESS_SHIPPING_FEE
          : standardShippingFee;
    const codFee =
      totalItems > 0 && paymentMethod === "cod" ? COD_HANDLING_FEE : 0;
    const grandTotal = netMerchandise + shippingFee + codFee;
    const cartPayable = netMerchandise + standardShippingFee;
    const totalSavings = productDiscount + bundleDiscount + couponDiscount;

    return {
      totalItems,
      totalMrp,
      subtotal,
      productDiscount,
      bundleDiscount,
      couponDiscount,
      couponObj,
      standardShippingFee,
      shippingFee,
      codFee,
      totalSavings,
      grandTotal,
      cartPayable,
      freeShipRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
      bundleRemaining: Math.max(0, BUNDLE_DISCOUNT_THRESHOLD - subtotal),
    };
  }, [cart, deliveryMethod, effectiveCouponCode, paymentMethod]);


  const upsellProducts = useMemo(() => {
    const inCartIds = new Set(cart.map((item) => item.id));
    const groups = Object.values(ageGroupProducts);
    const cartGroup = groups.find((list) =>
      list.some((product) => inCartIds.has(product.id)),
    );
    const ordered = cartGroup
      ? [...cartGroup, ...groups.flat().filter((p) => !cartGroup.includes(p))]
      : groups.flat();
    return ordered.filter((p) => !inCartIds.has(p.id)).slice(0, 3);
  }, [cart]);

  function closeOverlays() {
    setDesktopShopOpen(false);
    setOverlay(null);
  }

  function openOverlay(panel: Overlay) {
    setDesktopShopOpen(false);
    setOverlay(panel);
  }

  function handleDesktopShopKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setDesktopShopOpen(true);
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>('#desktop-shop-menu [role="menuitem"]')
          ?.focus();
      });
    } else if (event.key === "Escape") {
      setDesktopShopOpen(false);
      event.currentTarget.focus();
    }
  }

  function handleDesktopMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setDesktopShopOpen(false);
      document.getElementById("desktop-shop-btn")?.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    );
    const current = items.findIndex((item) => item === document.activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(current + step + items.length) % items.length]?.focus();
  }

  function toggleSearch() {
    if (!searchOpen) {
      clearTimeout(searchFocusTimer.current);
      searchFocusTimer.current = setTimeout(() => {
        document.getElementById("search-input")?.focus();
      }, 180);
    }
    setSearchOpen((open) => !open);
  }

  function searchJump(target: string) {
    const section = document.querySelector(target);
    // Off the homepage (e.g. /our-story) the section lives on "/", so go there.
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    else router.push(`/${target}`);
    setSearchOpen(false);
    setOverlay(null);
  }

  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const query = event.currentTarget.value.trim().toLowerCase();
    if (!query) return;
    const match = searchRoutes.find((route) =>
      route.keys.some((key) => query.includes(key)),
    );
    if (match) searchJump(match.target);
    else showToast('Try "7 essentials", "moringa", or "Dr. Monisha"');
  }

  function selectEssential(key: EssentialKey) {
    arcTourPausedByUser.current = true;
    stopArcTour();
    applyEssentialSelection(key, true);
  }

  function pauseArcTourOnHover() {
    stopArcTour();
  }

  function resumeArcTourOnLeave() {
    if (!arcTourPausedByUser.current && arcTourStartedOnce.current) {
      startArcTour();
    }
  }

  // "See what's inside": pick the ingredient behind this essential and scroll to it.
  function exploreEssentialIngredient(key: EssentialKey) {
    setActiveScoop(essentialIngredient[key]);
    const target = document.getElementById("scoop-science");
    if (!target) {
      console.error("exploreEssentialIngredient: #scoop-science is missing");
      return;
    }
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  function selectCategory(key: CategoryKey, openPanel = true) {
    setActiveCategory(key);
    setSpotlightRevision((r) => r + 1);
    if (openPanel) setSpotlightOpen(true);
  }

  function toggleCategoriesSpotlight() {
    if (spotlightOpen) {
      setSpotlightOpen(false);
    } else {
      selectCategory(activeCategory || "superfood-mix", true);
    }
  }

  function triggerCategoryCta() {
    const info = categoriesData[activeCategory || "superfood-mix"];
    if (!info) return;
    if ("shopPack" in info && packs[info.shopPack]) {
      openShop(info.shopPack);
    } else if ("comingSoon" in info) {
      showToast(info.comingSoon);
    }
  }

  function openShop(preset?: PackKey) {
    if (preset) selectPack(preset);
    setShopQuantity(1);
    openOverlay("shop");
  }

  function changeShopQuantity(delta: number) {
    setShopQuantity((quantity) => Math.max(1, Math.min(10, quantity + delta)));
  }

  function addCatalogProductToCart(
    product: CatalogProduct | (typeof packs)[PackKey],
    qty = 1,
    options?: { openCart?: boolean },
  ) {
    const img =
      "image" in product
        ? product.image
        : product.img || "/assets/hero-kids-product.jpg";

    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, qty: Math.min(20, item.qty + qty) }
            : item,
        );
      }
      return [
        ...items,
        {
          id: product.id,
          name: product.name,
          subtitle: product.subtitle || "",
          price: Number(product.price),
          mrp: Number(product.mrp || product.price),
          qty,
          img,
        },
      ];
    });

    setCouponFeedback({ text: "", isError: false });
    setBadgeBumpKey((k) => k + 1);
    // The button's "Added to cart ✓" state and the badge bump are the confirmation; no toast.
    if (options?.openCart) openOverlay("cart");
  }

  function addPackToCart() {
    const pack = packs[selectedPack];
    addCatalogProductToCart(pack, shopQuantity, { openCart: true });
  }

  function changeCart(id: string, delta: number | null) {
    setCart((items) => {
      const next =
        delta === null
          ? items.filter((item) => item.id !== id)
          : items
              .map((item) =>
                item.id === id
                  ? { ...item, qty: Math.min(20, item.qty + delta) }
                  : item,
              )
              .filter((item) => item.qty > 0);

      if (appliedCouponCode) {
        const nextSubtotal = next.reduce(
          (sum, item) => sum + item.price * item.qty,
          0,
        );
        const coupon = COUPONS[appliedCouponCode];
        if (coupon && nextSubtotal < coupon.minOrder) {
          if (nextSubtotal > 0) {
            setCouponFeedback({
              text: `${coupon.code} removed — requires min order ${formatInr(coupon.minOrder)}.`,
              isError: true,
            });
          }
          setAppliedCouponCode(null);
        }
      }
      return next;
    });
  }

  function applyCouponCode(rawCode: string): boolean {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setCouponFeedback({
        text: "Enter a promo code to apply.",
        isError: true,
      });
      return false;
    }

    const coupon = COUPONS[code as CouponDefinition["code"]];
    if (!coupon) {
      setCouponFeedback({
        text: `Code "${code}" is not valid.`,
        isError: true,
      });
      return false;
    }

    if (totals.subtotal === 0) {
      setCouponFeedback({
        text: "Add at least 1 product before applying a coupon.",
        isError: true,
      });
      return false;
    }

    if (totals.subtotal < coupon.minOrder) {
      setCouponFeedback({
        text: `Add ${formatInr(coupon.minOrder - totals.subtotal)} more to unlock ${coupon.code}.`,
        isError: true,
      });
      return false;
    }

    const discountableBase = Math.max(0, totals.subtotal - totals.bundleDiscount);
    const saved =
      coupon.type === "percent"
        ? Math.min(
            coupon.maxDiscount
              ? Math.min(
                  Math.round((discountableBase * coupon.value) / 100),
                  coupon.maxDiscount,
                )
              : Math.round((discountableBase * coupon.value) / 100),
            discountableBase,
          )
        : Math.min(coupon.value, discountableBase);

    setAppliedCouponCode(coupon.code);
    setCouponFeedback({
      text: `${coupon.code} applied! Saved ${formatInr(saved)}.`,
      isError: false,
    });
    showToast(`${coupon.code} applied — saved ${formatInr(saved)}!`);
    return true;
  }

  function removeCoupon() {
    if (!effectiveCouponCode) return;
    const prev = effectiveCouponCode;
    setAppliedCouponCode(null);
    setCouponFeedback({ text: `Removed coupon ${prev}.`, isError: false });
    showToast(`Coupon ${prev} removed.`);
  }

  function openCheckout() {
    if (!ADD8_FEATURES.placeOrder) return;
    if (cart.length === 0) {
      showToast("Add a product to your cart first!");
      return;
    }
    setCheckoutSuccess(null);
    openOverlay("checkout");
  }

  function completeCheckoutOrder(confirmation: OrderConfirmation) {
    setCheckoutSuccess(confirmation);
    setCart([]);
    setAppliedCouponCode(null);
    setCouponFeedback({ text: "", isError: false });
    showToast(
      `Order ${confirmation.orderId} confirmed! Total ${formatInr(confirmation.totalPaid)}`,
    );
  }

  /** Opens the full label; `focus` scrolls it to that ingredient's pillar. */
  function openInfo(panel: "nutrition", focus?: ScoopKey) {
    setInfo({ type: panel, focus });
    openOverlay("info");
  }

  function openScoopModal(key: ScoopKey) {
    setActiveScoop(key);
    setInfo({ type: "scoop", key });
    openOverlay("info");
  }

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email =
      event.currentTarget.querySelector<HTMLInputElement>("#newsletter-email");
    if (!email) return;
    const value = email.value.trim();
    if (!value || !value.includes("@") || !value.includes(".")) {
      setNewsletterFeedback("Please enter a valid email address.");
      showToast("Please enter a valid email address.");
      email.focus();
      return;
    }
    email.value = "";
    setNewsletterFeedback("Thank you for subscribing to add8 updates!");
    showToast("Subscribed! Welcome to the add8 family.");
  }

  return {
    activeCategory,
    activeNav,
    activeScoop,
    addCatalogProductToCart,
    addPackToCart,
    appliedCouponCode: effectiveCouponCode,
    applyCouponCode,
    badgeBumpKey,
    cart,
    changeCart,
    changeShopQuantity,
    checkoutSuccess,
    closeOverlays,
    completeCheckoutOrder,
    couponFeedback,
    deliveryMethod,
    desktopShopOpen,
    drawerShopOpen,
    essential: essentialsData[essentialKey],
    essentialKey,
    essentialRevision,
    handleDesktopMenuKey,
    handleDesktopShopKey,
    handleSearchKey,
    info,
    itemCount: totals.totalItems,
    newsletterFeedback,
    openCheckout,
    openInfo,
    openOverlay,
    openScoopModal,
    openShop,
    overlay,
    pauseArcTourOnHover,
    paymentMethod,
    removeCoupon,
    resumeArcTourOnLeave,
    scoopInfo: scoopIngredientsData[activeScoop],
    scrolled,
    searchJump,
    searchOpen,
    selectCategory,
    selectEssential,
    exploreEssentialIngredient,
    selectedPack,
    selectPack,
    setActiveScoop,
    setDeliveryMethod,
    setPaymentMethod,
    shopQuantity,
    shopTotal: formatInr(packs[selectedPack].price * shopQuantity),
    showBackToTop,
    showToast,
    spotlightOpen,
    spotlightRevision,
    subscribe,
    toast,
    toggleCategoriesSpotlight,
    toggleDesktopShop: () => setDesktopShopOpen((open) => !open),
    toggleDrawerShop: () => setDrawerShopOpen((open) => !open),
    toggleSearch,
    totals,
    triggerCategoryCta,
    upsellProducts,
  };
}

const Add8Context = createContext<ReturnType<typeof usePageState> | null>(null);

export function Add8Provider({ children }: { children: ReactNode }) {
  return (
    <Add8Context.Provider value={usePageState()}>
      {children}
    </Add8Context.Provider>
  );
}

export function useAdd8() {
  const context = useContext(Add8Context);
  if (!context)
    throw new Error("Add8 components must be rendered inside Add8Provider");
  return context;
}
