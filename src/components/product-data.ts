import type { TrackLoop } from "../lib/utils/infinity-track";

export const ADD8_FEATURES = {
  categories: false,
  placeOrder: false,
} as const;

export const FREE_SHIPPING_THRESHOLD = 999;
export const BUNDLE_DISCOUNT_THRESHOLD = 1799;
export const BUNDLE_DISCOUNT_RATE = 0.05;
export const STANDARD_SHIPPING_FEE = 49;
export const EXPRESS_SHIPPING_FEE = 79;
export const COD_HANDLING_FEE = 29;

// The 7 essentials from the Company Profile (p.6): brand symbolism for what a growing child needs, not claims
export const essentialsData = {
  nutrition: {
    title: "Nutrition",
    badge: "Everyday nourishment",
    desc: "The everyday goodness a growing body runs on, from greens, fruit and Indian superfoods like moringa and amla.",
  },
  growth: {
    title: "Growth",
    badge: "Healthy development",
    desc: "Vitamin D3, K2, calcium and magnesium to support healthy bones and development, at their own pace.",
  },
  immunity: {
    title: "Immunity",
    badge: "Immune-system support",
    desc: "Vitamins C, D, A and E with zinc and selenium, to support normal immune function all through the school term.",
  },
  energy: {
    title: "Energy",
    badge: "Active childhood",
    desc: "B vitamins that help turn food into usable energy for school, sport and play.",
  },
  learning: {
    title: "Learning",
    badge: "Cognitive development",
    desc: "Vegetarian algal DHA, B vitamins and iodine for curious, growing minds.",
  },
  happiness: {
    title: "Happiness",
    badge: "Emotional wellbeing",
    desc: "A treat-like taste and a small daily ritual they look forward to.",
  },
  care: {
    title: "Care",
    badge: "Everyday protection",
    desc: "Prebiotic fibre, three probiotic strains and a clean label with no refined sugar.",
  },
} as const;

export type EssentialKey = keyof typeof essentialsData;

// The Company Profile's order (1–7); the dot row, the arrows and the first-view tour follow it
export const essentialsArcOrder: readonly EssentialKey[] = [
  "nutrition",
  "growth",
  "immunity",
  "energy",
  "learning",
  "happiness",
  "care",
];

export interface CatalogProduct {
  id: string;
  name: string;
  subtitle: string;
  audience: string;
  avatar: "boy" | "toddler" | "girl" | "mom";
  price: number;
  mrp: number;
  discount: string;
  category: string;
  group: string;
  image: string;
}

export const ageGroups = [
  { id: "3-7", label: "3–7 years", serve: "10 g sachet", audience: "Kids • 3–7 Yrs" },
  { id: "8-12", label: "8–12 years", serve: "15 g sachet", audience: "Kids • 8–12 Yrs" },
] as const;

export type AgeGroupId = (typeof ageGroups)[number]["id"];

const flavours = [
  { id: "chocolate", name: "Chocolate", image: "/assets/prod-superfood-choco.svg" },
  { id: "vanilla", name: "Vanilla", image: "/assets/prod-superfood-vanilla.svg" },
  { id: "strawberry", name: "Strawberry", image: "/assets/prod-superfood-strawberry.svg" },
] as const;

export const agePricing: Record<AgeGroupId, { price: number; mrp: number; discount: string; pack: string }> = {
  "3-7": { price: 749, mrp: 849, discount: "12% off", pack: "15 Sachets" },
  "8-12": { price: 1299, mrp: 1499, discount: "13% off", pack: "30 Sachets" },
};

export const ageGroupProducts: Record<AgeGroupId, CatalogProduct[]> = Object.fromEntries(
  ageGroups.map((group) => [
    group.id,
    flavours.map((flavour): CatalogProduct => ({
      id: `add8-superfood-${flavour.id}-${group.id}`,
      name: "Superfood Drink Mix",
      subtitle: `${flavour.name} • ${group.serve} • ${agePricing[group.id].pack}`,
      audience: group.audience,
      avatar: group.id === "3-7" ? "toddler" : "boy",
      price: agePricing[group.id].price,
      mrp: agePricing[group.id].mrp,
      discount: agePricing[group.id].discount,
      category: "superfood-mix",
      group: group.id,
      image: flavour.image,
    })),
  ]),
) as Record<AgeGroupId, CatalogProduct[]>;

function chocolatePack<K extends "15" | "30">(packKey: K, group: AgeGroupId) {
  const product = ageGroupProducts[group][0];
  return {
    id: product.id,
    packKey,
    name: product.name,
    subtitle: product.subtitle,
    price: product.price,
    mrp: product.mrp,
    img: product.image,
  };
}

/* The quick-shop packs are the chocolate SKUs from the products grid, so both add the same cart line. */
export const packs = {
  "15": chocolatePack("15", "3-7"),
  "30": chocolatePack("30", "8-12"),
};

export type PackKey = keyof typeof packs;

export interface CouponDefinition {
  code: "ADD8FIRST" | "SUPER150" | "GROW20";
  type: "percent" | "flat";
  value: number;
  maxDiscount?: number;
  minOrder: number;
  label: string;
  desc: string;
}

export const COUPONS: Record<CouponDefinition["code"], CouponDefinition> = {
  ADD8FIRST: {
    code: "ADD8FIRST",
    type: "percent",
    value: 10,
    maxDiscount: 250,
    minOrder: 699,
    label: "First Order Offer",
    desc: "10% off orders ₹699+ (up to ₹250)",
  },
  SUPER150: {
    code: "SUPER150",
    type: "flat",
    value: 150,
    minOrder: 1199,
    label: "Superfood Saver",
    desc: "Flat ₹150 off orders ₹1,199+",
  },
  GROW20: {
    code: "GROW20",
    type: "percent",
    value: 20,
    maxDiscount: 500,
    minOrder: 1999,
    label: "Family Pack Deal",
    desc: "20% off orders ₹1,999+ (up to ₹500)",
  },
};

export const scoopIngredientsData = {
  moringa: {
    title: "Moringa & Amla — Plant Superfoods",
    tag: "250 mg per sachet · Immunity",
    img: "/assets/ing-moringa-amla.png",
    summary:
      "Whole-leaf Indian moringa paired with natural amla extract brings everyday vitamin C, plant iron, and gentle antioxidants in every serving.",
    highlights: [
      "Supports natural daily immunity and healthy energy metabolism",
      "Sourced from clean Indian botanicals with zero synthetic dyes",
      "Blends smoothly into rich cocoa without any bitter aftertaste",
    ],
  },
  dha: {
    title: "Algal DHA (Omega-3) — Brain Support",
    tag: "40 mg per sachet · Brain focus",
    img: "/assets/ing-algal-dha.png",
    summary:
      "100% vegetarian microalgae-derived Omega-3 DHA designed to nourish memory, attention, and early learning years without fishy taste or odor.",
    highlights: [
      "Clean plant-based DHA from fermented microalgae",
      "Supports cognitive focus, school readiness, and vision",
      "Kid-approved creamy chocolate flavour with zero aftertaste",
    ],
  },
  probiotics: {
    title: "Prebiotics + Probiotics — Gentle Gut Care",
    tag: "1.5 g fibre + 1B CFU · Gut health",
    img: "/assets/ing-probiotics.png",
    summary:
      "Prebiotic dietary fibers work alongside 1 billion CFU of hardy kid-friendly probiotic cultures to support digestion and smooth nutrient uptake.",
    highlights: [
      "Helps keep growing tummies comfortable and regular every day",
      "Nourishes beneficial gut flora for better mineral absorption",
      "Calm, easy-to-digest formula with zero artificial thickeners",
    ],
  },
  vitamins: {
    title: "Vitamins & Minerals — 14 Essentials",
    tag: "14 micronutrients · Daily growth",
    img: "/assets/ing-vitamins-minerals.png",
    summary:
      "Thoughtfully calibrated Vitamin D3, Folic Acid, B-complex, Calcium, Iron, and Zinc help bridge everyday nutrition gaps for active kids and picky eaters.",
    highlights: [
      "Vitamin D3 & Calcium partner to support strong bones & teeth",
      "Zinc, Iron & Folic Acid aid healthy growth and cell renewal",
      "Zero refined white sugar, maltodextrin, or preservatives",
    ],
  },
} as const;

export type ScoopKey = keyof typeof scoopIngredientsData;

/** An amount per sachet; null means it is still being confirmed after testing. */
type PerSachet = Record<AgeGroupId, string | null>;

export interface LabelRow {
  nutrient: string;
  amount: PerSachet;
  /** One short line under the nutrient name. */
  note?: string;
}

export interface LabelPillar {
  name: "Superfood" | "Cognitive" | "Digestive" | "Immunity";
  /** The ingredient card in "What's inside" this pillar belongs to. */
  ingredient: ScoopKey;
  /** The 7 Essentials colour disc the pillar wears (tone-* class). */
  tone: EssentialKey;
  rows: readonly LabelRow[];
  /** The pillar's ingredients, from the proposed formula. */
  ingredients: string;
}

/* The full label (Company Profile v4, pp. 2, 7, 8). The formula is proposed: amounts are the figures
   the site already publishes per sachet, shown for both sachet sizes until testing confirms each one. */
export const labelServing: Record<
  AgeGroupId,
  { sachet: string; ages: string }
> = {
  "3-7": { sachet: "10 g", ages: "3 to 7" },
  "8-12": { sachet: "15 g", ages: "8 to 12" },
};

export const labelBasics: readonly LabelRow[] = [
  { nutrient: "Refined sugar", amount: { "3-7": "0 g", "8-12": "0 g" } },
];

export const labelPillars: readonly LabelPillar[] = [
  {
    name: "Superfood",
    ingredient: "moringa",
    tone: "nutrition",
    rows: [
      {
        nutrient: "Moringa & amla blend",
        amount: { "3-7": "250 mg", "8-12": "250 mg" },
      },
    ],
    ingredients:
      "Moringa, amla, spirulina, chlorella, wheatgrass, barley and oat grass, kale, broccoli, beetroot, blueberry, pomegranate and more.",
  },
  {
    name: "Cognitive",
    ingredient: "dha",
    tone: "learning",
    rows: [
      {
        nutrient: "Algal DHA (omega-3)",
        amount: { "3-7": "40 mg", "8-12": "40 mg" },
      },
    ],
    ingredients:
      "Algal DHA (vegetarian omega-3), vitamins B6 and B12, folate, thiamin, riboflavin, niacin, biotin and iodine.",
  },
  {
    name: "Digestive",
    ingredient: "probiotics",
    tone: "care",
    rows: [
      {
        nutrient: "Prebiotic fibre",
        amount: { "3-7": "1.5 g", "8-12": "1.5 g" },
      },
      {
        nutrient: "Probiotics",
        amount: { "3-7": "1B CFU", "8-12": "1B CFU" },
        note: "Three strains",
      },
    ],
    ingredients:
      "Chicory-root inulin, apple fibre, L. acidophilus, L. rhamnosus and B. lactis.",
  },
  {
    name: "Immunity",
    ingredient: "vitamins",
    tone: "immunity",
    rows: [
      {
        nutrient: "Vitamins & minerals",
        amount: { "3-7": null, "8-12": null },
        note: "14 in all, set against ICMR-NIN daily needs",
      },
    ],
    ingredients:
      "Amla, vitamins C, D3, A and E, zinc and selenium, with calcium, magnesium, K2 and more.",
  },
];

export const labelFlavours = [
  { name: "Chocolate", detail: "real cocoa" },
  {
    name: "Vanilla",
    detail: "natural vanilla, with an optional light cardamom note",
  },
  { name: "Strawberry", detail: "strawberry with beetroot for a natural pink" },
] as const;

// The two loops of the 8 (Company Profile p.5: body + mind), approved by the brand on 2026-12-10
export const essentialsByLoop = {
  body: ["nutrition", "growth", "immunity", "care"],
  mind: ["energy", "learning", "happiness"],
} as const satisfies Record<TrackLoop, readonly EssentialKey[]>;

// The sachet ingredient each essential leads to in "What's inside" (matches its supports lists)
export const essentialIngredient: Record<EssentialKey, ScoopKey> = {
  nutrition: "moringa",
  growth: "vitamins",
  immunity: "vitamins",
  energy: "vitamins",
  learning: "dha",
  happiness: "probiotics",
  care: "probiotics",
};

export const categoriesData = {
  "superfood-mix": {
    title: "Superfood Mix",
    badge: "Ages 2–14 • Bestseller",
    desc: "Rich chocolate everyday nutrition powered by moringa, amla, algal DHA, prebiotics, and probiotics — with zero refined sugar.",
    img: "/assets/cat-superfood-mix.svg",
    shopPack: "30" as PackKey,
  },
  "kids-gummies": {
    title: "Kids Gummies",
    badge: "Coming Soon • Immunity & Zinc",
    desc: "Chewy fruit-flavored daily multivitamin gummies crafted with clean plant pectin and zero artificial colors for picky eaters.",
    img: "/assets/cat-kids-gummies.svg",
    comingSoon: "You're on the Early Access list for add8 Kids Gummies!",
  },
  "choco-spread": {
    title: "Choco Spread",
    badge: "Coming Soon • Clean Breakfast",
    desc: "Creamy roasted hazelnut and dark cocoa superfood spread sweetened naturally with zero palm oil and zero refined sugar.",
    img: "/assets/cat-choco-spread.svg",
    comingSoon: "You're on the Early Access list for add8 Choco Spread!",
  },
  "active-kids": {
    title: "Active Kids",
    badge: "Coming Soon • Stamina & Focus",
    desc: "Balanced plant energy, electrolytes, and B-vitamins formulated for sporty school days, practice, and active play.",
    img: "/assets/cat-active-kids.svg",
    comingSoon: "You're on the Early Access list for add8 Active Kids!",
  },
  "growth-protein": {
    title: "Growth Protein",
    badge: "Coming Soon • Bone & Muscle",
    desc: "Easy-to-digest milk and plant protein blend enriched with bioavailable calcium and vitamin D3 for steady growth spurts.",
    img: "/assets/cat-growth-protein.svg",
    comingSoon: "You're on the Early Access list for add8 Growth Protein!",
  },
  "moms-care": {
    title: "Moms Care",
    badge: "Coming Soon • Maternal Wellness",
    desc: "Thoughtful iron, folate, protein, and traditional botanical support crafted by Dr. Monisha for busy & expecting moms.",
    img: "/assets/cat-moms-care.svg",
    comingSoon: "You're on the Early Access list for add8 Moms Care!",
  },
  hydration: {
    title: "Hydration",
    badge: "Coming Soon • Citrus Electrolytes",
    desc: "Refreshing kid-safe electrolyte sachets with real citrus extracts and essential minerals for sunny outdoor play.",
    img: "/assets/cat-hydration.svg",
    comingSoon: "You're on the Early Access list for add8 Hydration!",
  },
  "junior-packs": {
    title: "Junior Packs",
    badge: "Ages 2–6 • 15-Day Trial",
    desc: "Gentle starter sachets calibrated for toddlers and young kids so families can taste-test our superfood blend with ease.",
    img: "/assets/cat-junior-packs.svg",
    shopPack: "15" as PackKey,
  },
} as const;

export type CategoryKey = keyof typeof categoriesData;

export const searchRoutes = [
  {
    keys: [
      "product",
      "products",
      "buy",
      "price",
      "choco",
      "chocolate",
      "starter",
    ],
    target: "#products",
  },
  {
    keys: [
      "category",
      "categories",
      "gummies",
      "spread",
      "protein",
      "hydration",
      "moms",
      "active",
      "junior",
    ],
    target: ADD8_FEATURES.categories ? "#categories" : "#products",
  },
  {
    keys: [
      "essential",
      "dha",
      "folic",
      "prebiotic",
      "probiotic",
      "vitamin",
      "mineral",
      "7",
    ],
    target: "#essentials",
  },
  { keys: ["ingredient", "moringa", "amla", "omega"], target: "#ingredients" },
  { keys: ["sugar", "preservative"], target: "#home" },
  { keys: ["why", "immunity", "energy", "growth"], target: "#essentials" },
  { keys: ["monisha", "founder", "story"], target: "#our-story" },
  { keys: ["scoop", "stir", "how", "ritual", "milk"], target: "#how-it-works" },
  { keys: ["faq", "contact", "support"], target: "#faqs" },
] as const;
