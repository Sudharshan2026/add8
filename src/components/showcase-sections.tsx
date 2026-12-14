"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { useAdd8 } from "./add8-state";
import { EssentialIcon } from "./essential-icons";
import {
  ADD8_FEATURES,
  ageGroupProducts,
  ageGroups,
  categoriesData,
  type AgeGroupId,
  type CatalogProduct,
  type CategoryKey,
  type ScoopKey,
} from "./product-data";

const stagger = (index: number): CSSProperties =>
  ({ "--stagger": index }) as CSSProperties;

function useHorizontalRail(
  trackRef: RefObject<HTMLDivElement | null>,
  stepFactor = 0.8,
  activeFilter = "all",
  itemCount = 0,
) {
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanPrev(track.scrollLeft > 2);
    setCanNext(track.scrollLeft < maxScroll - 2);
  }, [trackRef]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let hasDragged = false;
    // Last pointer sample, so a quick flick on release can carry the rail on.
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;

    function onMouseDown(e: MouseEvent) {
      if (e.button !== 0 || !track) return;
      isDown = true;
      hasDragged = false;
      startX = e.pageX;
      startScrollLeft = track.scrollLeft;
      lastX = e.pageX;
      lastTime = e.timeStamp;
      velocity = 0;
    }

    function onMouseMove(e: MouseEvent) {
      if (!isDown || !track) return;
      const dt = e.timeStamp - lastTime;
      if (dt > 0) {
        velocity = (e.pageX - lastX) / dt;
        lastX = e.pageX;
        lastTime = e.timeStamp;
      }
      const dx = e.pageX - startX;
      if (!hasDragged && Math.abs(dx) > 6) {
        hasDragged = true;
        track.classList.add("is-dragging");
      }
      if (hasDragged) {
        track.scrollLeft = startScrollLeft - dx;
      }
    }

    function onMouseUp(e: MouseEvent) {
      if (!isDown || !track) return;
      isDown = false;
      track.classList.remove("is-dragging");
      // A flick (fast, and still moving at release) throws the rail; scroll-snap picks the landing card.
      const stillMoving = e.timeStamp - lastTime < 80;
      if (hasDragged && stillMoving && Math.abs(velocity) > 0.4) {
        const throwDistance = Math.min(Math.abs(velocity) * 220, track.clientWidth);
        track.scrollBy({ left: -Math.sign(velocity) * throwDistance, behavior: "smooth" });
      }
      if (hasDragged) {
        track.addEventListener(
          "click",
          (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
          },
          { capture: true, once: true },
        );
      }
    }

    track.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    track.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls, { passive: true });
    const raf = requestAnimationFrame(updateControls);

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      track.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, [trackRef, updateControls, activeFilter, itemCount]);

  function scrollByDirection(dir: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(260, track.clientWidth * stepFactor);
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return {
    canPrev,
    canNext,
    scrollByDirection,
  };
}

const categoryList: { key: CategoryKey; label: string; img: string }[] = [
  {
    key: "superfood-mix",
    label: "Superfood Mix",
    img: "/assets/cat-superfood-mix.svg",
  },
  {
    key: "kids-gummies",
    label: "Kids Gummies",
    img: "/assets/cat-kids-gummies.svg",
  },
  {
    key: "choco-spread",
    label: "Choco Spread",
    img: "/assets/cat-choco-spread.svg",
  },
  {
    key: "active-kids",
    label: "Active Kids",
    img: "/assets/cat-active-kids.svg",
  },
  {
    key: "growth-protein",
    label: "Growth Protein",
    img: "/assets/cat-growth-protein.svg",
  },
  { key: "moms-care", label: "Moms Care", img: "/assets/cat-moms-care.svg" },
  { key: "hydration", label: "Hydration", img: "/assets/cat-hydration.svg" },
  {
    key: "junior-packs",
    label: "Junior Packs",
    img: "/assets/cat-junior-packs.svg",
  },
];

export function CategoriesSection() {
  const app = useAdd8();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rail = useHorizontalRail(trackRef, 0.75);
  const activeInfo = categoriesData[app.activeCategory || "superfood-mix"];

  return (
    <section
      id="categories"
      data-feature="categories"
      hidden={!ADD8_FEATURES.categories}
      aria-hidden={!ADD8_FEATURES.categories}
      className="py-7 lg:py-9 bg-[#FAF8F0] scroll-mt-20 overflow-x-clip reveal"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="categories-panel relative bg-[#DFDEEF]/45 border border-[#D3D0DC] rounded-[24px] sm:rounded-[28px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-7 pb-8 sm:pb-9">
          <div className="reveal-left relative flex items-center justify-center mb-5 sm:mb-6">
            <h2 className="font-arco text-[18px] sm:text-[22px] lg:text-[28px] xl:text-[30px] text-[#342C80] text-center pr-20 sm:pr-0">
              Explore Our <span className="text-[#61BB46]">Categories</span>
            </h2>
            <div className="flex items-center gap-2 absolute right-0 top-1/2 -translate-y-1/2">
              <button
                id="categories-prev"
                type="button"
                aria-label="Scroll categories left"
                disabled={!rail.canPrev}
                onClick={() => rail.scrollByDirection(-1)}
                className="carousel-nav-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FAF8F0] border border-[#D3D0DC] shadow-sm text-[#342C80] hover:bg-[#342C80] hover:text-[#FAF8F0] hover:border-[#342C80] flex items-center justify-center press"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m12.5 5-5 5 5 5" />
                </svg>
              </button>
              <button
                id="categories-next"
                type="button"
                aria-label="Scroll categories right"
                disabled={!rail.canNext}
                onClick={() => rail.scrollByDirection(1)}
                className="carousel-nav-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FAF8F0] border border-[#D3D0DC] shadow-sm text-[#342C80] hover:bg-[#342C80] hover:text-[#FAF8F0] hover:border-[#342C80] flex items-center justify-center press"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m7.5 5 5 5-5 5" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            id="categories-track"
            className="stagger-group stagger-ltr h-scroll-rail no-scrollbar items-start gap-3.5 sm:gap-4 lg:gap-5 py-1.5 px-0.5"
          >
            {categoryList.map((cat, idx) => (
              <button
                key={cat.key}
                type="button"
                data-category={cat.key}
                style={stagger(idx)}
                onClick={() => app.selectCategory(cat.key, true)}
                className={
                  "stagger-item category-card group shrink-0 snap-start w-[112px] sm:w-[132px] lg:w-[146px] xl:w-[168px] flex flex-col items-center text-center focus:outline-none" +
                  (app.activeCategory === cat.key ? " is-selected" : "")
                }
              >
                <span className="category-tile w-full aspect-square rounded-[18px] sm:rounded-[20px] bg-white border border-white/95 shadow-[0_6px_18px_rgba(23,21,74,0.05)] p-2 sm:p-2.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={cat.img}
                    alt={`add8 ${cat.label}`}
                    width={240}
                    height={240}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="category-label mt-2.5 text-[11px] sm:text-[13px] lg:text-[16px] xl:text-[17px] text-[#342C80] group-hover:text-[#61BB46] leading-snug transition-colors">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          <div
            id="category-spotlight"
            className={
              "category-spotlight" + (app.spotlightOpen ? " is-open" : "")
            }
            aria-hidden={!app.spotlightOpen}
          >
            <div>
            <div className="pt-6 pb-1">
            <div
              key={app.spotlightRevision}
              className={
                "bg-[#FAF8F0] rounded-2xl p-4 sm:px-6 sm:py-4 border border-[#D3D0DC] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4" +
                (app.spotlightRevision > 0 ? " spotlight-swap" : "")
              }
            >
              <div className="flex items-center gap-3.5 text-center sm:text-left flex-col sm:flex-row">
                <img
                  id="category-spotlight-img"
                  src={activeInfo.img}
                  alt={`add8 ${activeInfo.title}`}
                  className="w-16 h-16 object-contain shrink-0 rounded-xl bg-white p-1 border border-[#D3D0DC]"
                />
                <div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h3
                      id="category-spotlight-title"
                      className="font-display text-[17px] lg:text-[20px] text-[#342C80]"
                    >
                      {activeInfo.title}
                    </h3>
                    <span
                      id="category-spotlight-badge"
                      className="px-2.5 py-0.5 rounded-full bg-[#EDE2B8]/70 border border-[#D3D0DC] text-[13px] text-[#342C80]"
                    >
                      {activeInfo.badge}
                    </span>
                  </div>
                  <p
                    id="category-spotlight-desc"
                    className="mt-1 leading-[1.3] text-xs sm:text-[13px] lg:text-[16px] text-[#676477] max-w-xl"
                  >
                    {activeInfo.desc}
                  </p>
                </div>
              </div>

              <button
                id="category-spotlight-cta"
                type="button"
                onClick={app.triggerCategoryCta}
                className="px-5 py-2.5 rounded-full bg-[#61BB46] hover:bg-[#FDF49B] text-[#342C80] font-display text-xs sm:text-sm shadow-sm press transition whitespace-nowrap shrink-0"
              >
                {"shopPack" in activeInfo ? "Shop Now" : "Notify Me on Launch"}
              </button>
            </div>
            </div>
            </div>
          </div>

          <button
            id="categories-toggle-btn"
            type="button"
            aria-expanded={app.spotlightOpen}
            aria-controls="category-spotlight"
            aria-label="Toggle category details"
            onClick={app.toggleCategoriesSpotlight}
            className="category-chevron-tab absolute left-1/2 -translate-x-1/2 -bottom-3.5 w-14 h-7 rounded-b-2xl bg-[#DFDEEF] border-x border-b border-[#D3D0DC] flex items-center justify-center text-[#342C80] hover:text-[#61BB46] transition shadow-sm"
          >
            <svg
              id="categories-chevron-icon"
              className={
                "w-4 h-4 transition-transform duration-200" +
                (app.spotlightOpen ? " rotate-180" : "")
              }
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
          </button>
        </div>
      </div>
    </section>
  );
}

const BURST_PATH =
  "M46 0L54.2 9.9L66 4.6L69.1 17.1L82 17.3L79.3 29.9L90.8 35.8L83 46L90.8 56.2L79.3 62.1L82 74.7L69.1 74.9L66 87.4L54.2 82.1L46 92L37.8 82.1L26 87.4L22.9 74.9L10 74.7L12.7 62.1L1.2 56.2L9 46L1.2 35.8L12.7 29.9L10 17.3L22.9 17.1L26 4.6L37.8 9.9Z";

const formatRupee = (value: number): string =>
  `₹${Number(value).toLocaleString("en-IN")}`;

export function ProductsSection() {
  const app = useAdd8();
  const [activeGroup, setActiveGroup] = useState<AgeGroupId>(ageGroups[0].id);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [railIndex, setRailIndex] = useState(0);
  // The grid fades only when a tab is picked, never on first render.
  const [groupSwitched, setGroupSwitched] = useState(false);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const list = ageGroupProducts[activeGroup];

  function handleGroupChange(groupId: AgeGroupId) {
    setActiveGroup(groupId);
    setGroupSwitched(true);
    setRailIndex(0);
  }

  function handleRailScroll(rail: HTMLDivElement) {
    const first = rail.firstElementChild;
    if (!first) return;
    const step = first.getBoundingClientRect().width + 14;
    setRailIndex(
      Math.min(list.length - 1, Math.max(0, Math.round(rail.scrollLeft / step))),
    );
  }

  useEffect(() => {
    return () => clearTimeout(addedTimerRef.current);
  }, []);

  function handleAdd(product: CatalogProduct) {
    app.addCatalogProductToCart(product, 1);
    setAddedId(product.id);
    clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  }

  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="products-section py-10 lg:py-16 bg-brand-paper scroll-mt-20 overflow-x-clip reveal"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12">
        <header className="reveal-right text-center max-w-2xl mx-auto">
          <h2
            id="products-title"
            className="font-arco text-[clamp(1.625rem,2.6vw,2.125rem)] text-brand-blue"
          >
            Our bestselling products
          </h2>
          <p className="mt-3 hidden text-[19px] leading-[1.3] text-brand-brown sm:block">
            Crafted with clean-label superfoods and zero refined sugar for every
            growing stage.
          </p>
        </header>

        <div
          role="group"
          aria-label="Age group"
          className="mt-5 sm:mt-8 mx-auto flex w-fit rounded-full bg-brand-cream p-1.5"
        >
          {ageGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-pressed={activeGroup === group.id}
              onClick={() => handleGroupChange(group.id)}
              className="age-pill min-h-11 rounded-full px-5 sm:px-7 text-[17px] text-brand-brown"
            >
              {group.label}
            </button>
          ))}
        </div>

        <div
          id="products-grid"
          key={activeGroup}
          aria-live="polite"
          onScroll={(event) => handleRailScroll(event.currentTarget)}
          className={
            (groupSwitched ? "tab-content-enter " : "") +
            "age-grid no-scrollbar mt-5 -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 scroll-px-5 sm:mx-auto sm:mt-10 sm:grid sm:max-w-5xl sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-12 lg:gap-x-8"
          }
        >
          {list.map((p, idx) => {
            const isAdded = addedId === p.id;
            return (
              <article
                key={p.id}
                style={{ "--stagger": idx } as CSSProperties}
                className="product-card stagger-item flex w-[58%] shrink-0 snap-start flex-col items-center text-center sm:w-auto"
              >
                <div className="product-stage relative w-full rounded-[24px] bg-brand-cream p-2 sm:rounded-[28px] sm:p-3">
                  {idx === 0 && (
                    <span className="product-burst absolute -top-2 -left-1 z-10 grid place-items-center w-16 h-16 sm:w-[84px] sm:h-[84px] text-brand-custard">
                      <svg
                        className="absolute inset-0 w-full h-full fill-brand-berry"
                        viewBox="0 0 92 92"
                        aria-hidden="true"
                      >
                        <path d={BURST_PATH} />
                      </svg>
                      <span className="relative -rotate-[8deg] text-[13px] leading-none sm:text-[15px]">
                        Most
                        <br />
                        loved
                      </span>
                    </span>
                  )}
                  <img
                    src={p.image}
                    alt={`add8 ${p.name}, ${p.subtitle}`}
                    width={320}
                    height={230}
                    loading="lazy"
                    className="w-full aspect-[32/23] object-contain"
                  />
                </div>

                <h3 className="mt-3 text-[20px] leading-[1.15] text-brand-blue sm:mt-4 sm:text-[22px]">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.2] text-brand-brown">
                  {p.subtitle}
                </p>
                <p className="mt-1.5 mb-2.5 flex flex-wrap items-baseline justify-center gap-x-2 sm:mt-2 sm:mb-3.5 sm:gap-x-2.5">
                  <span className="text-[22px] text-brand-blue">
                    {formatRupee(p.price)}
                  </span>
                  <s className="text-base text-brand-brown">
                    {formatRupee(p.mrp)}
                  </s>
                  <span className="text-base text-brand-brown">
                    {p.discount}
                  </span>
                </p>

                <button
                  type="button"
                  data-add-product={p.id}
                  aria-label={`Add ${p.name}, ${p.subtitle} to cart`}
                  onClick={() => handleAdd(p)}
                  className={
                    "product-add-btn mt-auto w-full max-w-[260px] min-h-12 px-6 rounded-full text-[19px] press" +
                    (isAdded ? " is-added" : "")
                  }
                >
                  <span className="label-swap">
                    <span data-shown={!isAdded} aria-hidden={isAdded}>
                      Add to cart
                    </span>
                    <span data-shown={isAdded} aria-hidden={!isAdded}>
                      Added to cart ✓
                    </span>
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        <div aria-hidden="true" className="mt-3 flex justify-center gap-[7px] sm:hidden">
          {list.map((p, idx) => (
            <i
              key={p.id}
              className={
                "size-2 rounded-full " +
                (idx === railIndex ? "bg-brand-blue" : "bg-brand-cream")
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type ScoopBenefit =
  | "nutrition"
  | "growth"
  | "immunity"
  | "energy"
  | "learning"
  | "happiness"
  | "care";

type ScoopBenefitSticker = {
  key: ScoopBenefit;
  label: string;
  tilt: number;
};

type ScoopIngredientCard = {
  key: ScoopKey;
  pillar: "Superfood" | "Cognitive" | "Digestive" | "Immunity";
  name: string;
  img: string;
  alt: string;
  copy: string;
  dose: string;
  supports: readonly ScoopBenefit[];
};

// Each sticker carries its essential's colour disc, the same as the 7 Essentials beads (tone-* classes).
const scoopBenefits: readonly ScoopBenefitSticker[] = [
  { key: "nutrition", label: "Nutrition", tilt: -4 },
  { key: "growth", label: "Growth", tilt: 5 },
  { key: "immunity", label: "Immunity", tilt: -3 },
  { key: "energy", label: "Energy", tilt: 4 },
  { key: "learning", label: "Learning", tilt: -5 },
  { key: "happiness", label: "Happiness", tilt: 3 },
  { key: "care", label: "Care", tilt: -4 },
];

const scoopIngredientCards: readonly ScoopIngredientCard[] = [
  {
    key: "moringa",
    pillar: "Superfood",
    name: "Moringa & Amla",
    img: "/assets/ing-moringa-amla.png",
    alt: "Fresh green moringa leaves and Indian amla gooseberries",
    copy: "Indian plant superfoods rich in natural vitamin C, iron and gentle antioxidants for everyday immunity.",
    dose: "250 mg per sachet",
    supports: ["nutrition", "immunity", "energy"],
  },
  {
    key: "dha",
    pillar: "Cognitive",
    name: "Algal DHA (Omega-3)",
    img: "/assets/ing-algal-dha.png",
    alt: "Plant-based microalgae Omega-3 DHA",
    copy: "100% vegetarian microalgae Omega-3 crafted to support growing focus, memory and brain development.",
    dose: "40 mg per sachet",
    supports: ["learning", "growth"],
  },
  {
    key: "probiotics",
    pillar: "Digestive",
    name: "Prebiotics + Probiotics",
    img: "/assets/ing-probiotics.png",
    alt: "Creamy probiotic cultures with prebiotic oat fibre",
    copy: "Dietary fibre paired with 1B kid-friendly active cultures for happy tummies and smooth nutrient absorption.",
    dose: "1.5 g fibre + 1B CFU",
    supports: ["nutrition", "happiness", "care"],
  },
  {
    key: "vitamins",
    pillar: "Immunity",
    name: "Vitamins & Minerals",
    img: "/assets/ing-vitamins-minerals.png",
    alt: "Natural whole food sources of vitamins and minerals",
    copy: "14 balanced micronutrients including vitamin D3, folic acid, calcium and zinc for steady daily growth.",
    dose: "14 vitamins & minerals",
    supports: ["immunity", "growth", "energy", "care"],
  },
];

const benefitList = new Intl.ListFormat("en", { type: "conjunction" });

const scoopCount = scoopIngredientCards.length;
const wrapScoop = (n: number) => ((n % scoopCount) + scoopCount) % scoopCount;
const SCOOP_SLOT_RANGE = [-2, -1, 0, 1, 2] as const;
const SCOOP_AUTOPLAY_MS = 3500;

type ScoopStep = -1 | 0 | 1;
type LeavingBadge = { turn: number; img: string; dir: ScoopStep };

/* Phones: the bowl turns a quarter per ingredient while a looping reel of cards slides beside it. */
function ScoopWheel() {
  const app = useAdd8();
  const [turn, setTurn] = useState(0);
  const [dir, setDir] = useState<ScoopStep>(0);
  const [leaving, setLeaving] = useState<LeavingBadge | null>(null);

  const activeIndex = Math.max(
    0,
    scoopIngredientCards.findIndex((card) => card.key === app.activeScoop),
  );
  // Follow selections made elsewhere (desktop boxes, modal) by the shortest way round.
  let drift = wrapScoop(activeIndex - turn);
  if (drift > scoopCount / 2) drift -= scoopCount;
  const shown = turn + drift;
  const active = scoopIngredientCards[activeIndex];

  const go = (delta: number) => {
    if (delta === 0) return;
    const next = shown + delta;
    const step: ScoopStep = delta > 0 ? 1 : -1;
    setLeaving({ turn: shown, img: active.img, dir: step });
    setDir(step);
    setTurn(next);
    app.setActiveScoop(scoopIngredientCards[wrapScoop(next)].key);
  };

  const goTo = (index: number) => {
    let delta = wrapScoop(index - shown);
    if (delta > scoopCount / 2) delta -= scoopCount;
    go(delta);
  };

  // Auto-play: step to the next ingredient while the wheel is on screen, until the visitor takes over.
  const wheelRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const [userTookOver, setUserTookOver] = useState(false);

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(wheel);
    return () => observer.disconnect();
  }, []);

  const autoPlaying = onScreen && !userTookOver && !app.overlay;
  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setTimeout(() => {
      if (document.visibilityState === "visible") go(1);
    }, SCOOP_AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
    // `go` reads the current turn; restarting on `shown` gives each ingredient its full time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaying, shown]);

  const takeOver = () => setUserTookOver(true);

  return (
    <div
      ref={wheelRef}
      onPointerDownCapture={takeOver}
      onKeyDownCapture={takeOver}
      className="scoop-wheel md:hidden"
      style={{ "--turn": shown } as CSSProperties}
      aria-roledescription="carousel"
      aria-label="Ingredients in every sachet"
    >
      <div className="scoop-wheel-col" aria-hidden="true">
        <div className="scoop-wheel-disc">
          <img
            src="/assets/scoop-blend-overhead.png"
            alt=""
            width={760}
            height={760}
            loading="lazy"
            className="scoop-wheel-bowl"
          />
          {leaving && (
            <div
              key={`out-${leaving.turn}`}
              className="scoop-wheel-badge is-out"
              style={{ "--to": `${leaving.dir * -50}deg` } as CSSProperties}
              onAnimationEnd={() => setLeaving(null)}
            >
              <img src={leaving.img} alt="" width={120} height={120} />
            </div>
          )}
          <div
            key={`in-${shown}`}
            className={"scoop-wheel-badge" + (dir === 0 ? "" : " is-in")}
            style={{ "--from": `${dir * 50}deg` } as CSSProperties}
          >
            <img src={active.img} alt="" width={120} height={120} />
          </div>
        </div>
      </div>

      <div className="scoop-wheel-reel">
        <ol>
          {SCOOP_SLOT_RANGE.map((offset) => {
            const k = shown + offset;
            const card = scoopIngredientCards[wrapScoop(k)];
            const isActive = offset === 0;
            const isNeighbour = Math.abs(offset) === 1;
            return (
              <li
                key={k}
                className="scoop-wheel-slot"
                data-offset={offset}
                style={{ "--o": offset } as CSSProperties}
                aria-hidden={!isActive}
                onClick={isNeighbour ? () => go(offset) : undefined}
              >
                <h3 className="font-arco text-[20px] uppercase leading-none text-brand-blue [text-wrap:balance]">
                  <span className="mb-1.5 block font-hand text-[15px] normal-case text-brand-muted">
                    {card.pillar} pillar
                  </span>
                  {card.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-[17px] leading-[1.3] text-brand-brown">
                  {card.copy}
                </p>
                <button
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  onClick={(event) => {
                    if (!isActive) return;
                    event.stopPropagation();
                    app.openScoopModal(card.key);
                  }}
                  className="min-h-[40px] text-[17px] text-brand-blue underline decoration-brand-green decoration-2 underline-offset-4"
                >
                  Know more<span className="sr-only"> about {card.name}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="scoop-wheel-nav">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous ingredient"
          className="scoop-wheel-arrow"
        >
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 4.5 7 10l5.5 5.5" />
          </svg>
        </button>
        <div className="flex">
          {scoopIngredientCards.map((card, index) => (
            <button
              key={card.key}
              type="button"
              onClick={() => goTo(index)}
              aria-label={card.name}
              aria-current={index === activeIndex}
              className="scoop-wheel-dot"
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next ingredient"
          className="scoop-wheel-arrow"
        >
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7.5 4.5 13 10l-5.5 5.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function ScoopScience() {
  const app = useAdd8();
  const active =
    scoopIngredientCards.find((card) => card.key === app.activeScoop) ??
    scoopIngredientCards[0];
  const supported = new Set<ScoopBenefit>(active.supports);
  const supportedLabels = scoopBenefits
    .filter((benefit) => supported.has(benefit.key))
    .map((benefit) => benefit.label.toLowerCase());

  const renderCard = (card: ScoopIngredientCard, index: number) => {
    const isActive = card.key === active.key;
    return (
      <article
        key={card.key}
        className={
          "scoop-pillar relative grid content-start gap-x-4 gap-y-2.5 rounded-[24px] p-3.5 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-5 lg:p-6 " +
          (isActive
            ? "bg-brand-blue text-brand-cream"
            : "bg-brand-cream text-brand-brown hover:bg-brand-milk")
        }
      >
        <span className="relative w-fit sm:row-span-2">
          <img
            src={card.img}
            alt={card.alt}
            width={120}
            height={120}
            loading="lazy"
            className="h-12 w-12 rounded-full bg-brand-paper object-cover sm:h-14 sm:w-14"
          />
          <span
            aria-hidden="true"
            className={
              "absolute -left-1 -top-1 grid h-6 w-6 place-items-center rounded-full font-arco text-[11px] " +
              (isActive
                ? "bg-brand-custard text-brand-blue"
                : "bg-brand-blue text-brand-custard")
            }
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </span>
        <h3
          className={
            "font-arco text-[15px] leading-[1.1] sm:self-center sm:text-[19px] lg:text-[20px] " +
            (isActive ? "text-brand-custard" : "text-brand-blue")
          }
        >
          <button
            type="button"
            aria-pressed={isActive}
            onClick={() => app.setActiveScoop(card.key)}
            className="scoop-pillar-select text-left uppercase"
          >
            <span
              className={
                "mb-1 block font-hand text-[15px] normal-case " +
                (isActive ? "text-brand-green" : "text-brand-muted")
              }
            >
              {card.pillar} pillar
            </span>
            {card.name}
          </button>
        </h3>
        <div
          className={
            "gap-2 sm:col-start-2 " + (isActive ? "grid" : "hidden sm:grid")
          }
        >
          <p className="text-[16px] leading-[1.3] sm:text-[17px] lg:text-[18px]">
            {card.copy}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="rounded-full bg-brand-green px-3 py-[7px] text-[15px] leading-none text-brand-blue">
              {card.dose}
            </span>
            <button
              type="button"
              onClick={() => app.openScoopModal(card.key)}
              className={
                "relative z-10 min-h-[44px] text-[16px] underline decoration-brand-green decoration-2 underline-offset-4 transition-colors " +
                (isActive ? "hover:text-brand-custard" : "hover:text-brand-blue")
              }
            >
              Know more<span className="sr-only"> about {card.name}</span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="scoop-science"
      aria-labelledby="scoop-science-title"
      className="scoop-science py-14 lg:py-14 bg-brand-paper scroll-mt-20 overflow-x-clip reveal"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-12">
        <header
          id="ingredients"
          className="reveal-right mx-auto grid max-w-3xl justify-items-center gap-3 text-center scroll-mt-24 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:justify-items-start lg:gap-x-12 lg:text-left"
        >
          <span className="rounded-full bg-brand-milk px-3.5 py-[7px] text-[16px] leading-none lg:col-start-1">
            Reviewed by our paediatrician-led council
          </span>
          <h2
            id="scoop-science-title"
            className="font-arco text-[clamp(1.75rem,3.2vw,2.5rem)] text-brand-blue [text-wrap:balance] lg:col-start-1"
          >
            What&apos;s inside every{" "}
            <span className="text-brand-green">add8 sachet</span>
          </h2>
          <p className="text-[19px] leading-[1.3] text-brand-muted [text-wrap:balance] lg:col-start-2 lg:row-start-1 lg:max-w-[34ch] lg:justify-self-end lg:text-right">
            Four pillars of daily nutrition, and the essentials each one
            supports.
          </p>
          <button
            id="open-scoop-ingredients-btn"
            type="button"
            onClick={() => app.openInfo("nutrition")}
            className="btn-arrow mt-1 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brand-green px-8 lg:col-start-2 lg:row-start-2 lg:mt-0 lg:justify-self-end text-[19px] text-brand-blue transition-colors hover:bg-brand-blue hover:text-brand-custard"
          >
            <span>Explore the full label</span>
            <svg
              className="w-4 h-4"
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
        </header>

        <ScoopWheel />

        <div className="mt-10 hidden gap-7 md:grid lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div className="scoop-orbit-stage lg:order-2">
            <div className="scoop-orbit">
              <img
                src="/assets/scoop-blend-overhead.png"
                alt="A bowl of add8 chocolate superfood drink mix"
                width={760}
                height={760}
                loading="lazy"
              />
              <ul aria-label="What every sachet supports">
                {scoopBenefits.map((benefit, index) => (
                  <li
                    key={benefit.key}
                    className={
                      "scoop-sticker " +
                      (supported.has(benefit.key) ? "is-on" : "is-off")
                    }
                    style={
                      {
                        "--a": `${(360 / scoopBenefits.length) * index}deg`,
                        "--tilt": `${benefit.tilt}deg`,
                      } as CSSProperties
                    }
                  >
                    <span className={`scoop-sticker-icon tone-${benefit.key}`}>
                      <EssentialIcon id={benefit.key} />
                    </span>
                    {benefit.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 items-start gap-3 sm:gap-3.5 lg:contents">
            <div className="contents lg:order-1 lg:grid lg:gap-4">
              {scoopIngredientCards.slice(0, 2).map(renderCard)}
            </div>
            <div className="contents lg:order-3 lg:grid lg:gap-4">
              {scoopIngredientCards.slice(2).map((card, index) => renderCard(card, index + 2))}
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {`${active.name} supports ${benefitList.format(supportedLabels)}.`}
        </p>
      </div>
    </section>
  );
}
