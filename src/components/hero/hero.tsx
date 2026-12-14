"use client";

import type { CSSProperties } from "react";
import { scallopPath } from "../../lib/utils/scallop";
import { useAdd8 } from "../add8-state";
import { CloudEdge } from "../cloud-edge";
import { agePricing } from "../product-data";

const MEDIA = "/media/nutrition-hero";
const DISC_PATH = scallopPath(20);
const STICKER_PATH = scallopPath(10);
const ARROW_PATH = "M4 6Q13 39 60 20m-12-5 14 4-7 12";

const HERO_CLAIMS = [
  "Zero refined sugar",
  "Zero preservatives",
  "Clean-label nutrition",
  "Zero additive",
  "No mess no measuring",
] as const;

const LEFT_OUT = ["refined sugar", "preservatives"] as const;

/** Facts from the Company Profile (pp. 3–4) only: nothing that still waits on testing or FSSAI. */
const HERO_TRUST = [
  { mark: "years", lead: "Years of expertise", line: "on our Governing Council" },
  // Hidden on client feedback (2026-12-12); uncomment to bring them back.
  // { mark: "check", lead: "Paediatrician-led", line: "council checks every formula" },
  // { mark: "founder", lead: "Doctor-founded", line: "by Dr. Monisha Bakthavatsalam" },
] as const;

type TrustMark = "years" | "check" | "founder";

function TrustMedallion({ mark }: { mark: TrustMark }) {
  const base = "w-[44px] h-[44px] shrink-0 rounded-full bg-brand-custard text-brand-blue";
  if (mark === "founder") {
    return (
      <img
        src={`${MEDIA}/founder-96.webp`}
        alt=""
        width={96}
        height={111}
        decoding="async"
        className={`${base} object-cover object-[50%_12%]`}
      />
    );
  }
  if (mark === "years") {
    return (
      <span className={`${base} grid place-items-center font-arco text-[12px]`}>
        130+
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`${base} grid place-items-center`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

interface Sticker {
  label: string;
  /** Ingredient photo; without one, these lines are set inside the sticker. */
  lines?: readonly string[];
  image?: string;
  fill: string;
  /** Position in % of the stage, tilt in degrees, entrance delay in seconds. */
  x: number;
  y: number;
  tilt: number;
  delay: number;
  desktopOnly?: boolean;
}

const STICKERS: readonly Sticker[] = [
  { label: "Amla", image: "sticker-amla-128.webp", fill: "#A3D6D9", x: -3, y: 2, tilt: -6, delay: 0 },
  { label: "Moringa", image: "sticker-moringa-128.webp", fill: "#D5BBDA", x: 77, y: -2, tilt: 5, delay: 0.12 },
  { label: "Algal DHA", lines: ["Algal", "DHA"], fill: "#DFDEEF", x: 79, y: 66, tilt: -4, delay: 0.24 },
  { label: "Probiotics", lines: ["Pro-", "biotics"], fill: "#EDE2B8", x: -2, y: 67, tilt: 5, delay: 0.36 },
  { label: "Chocolatey", image: "sticker-chocolate-128.webp", fill: "#F2613B", x: 38, y: -8, tilt: -3, delay: 0.48, desktopOnly: true },
];

const stickerStyle = (s: Sticker): CSSProperties =>
  ({
    left: `${s.x}%`,
    top: `${s.y}%`,
    rotate: `${s.tilt}deg`,
    color: s.fill,
    "--d": `${s.delay}s`,
  }) as CSSProperties;

function HeroSticker({ sticker }: { sticker: Sticker }) {
  return (
    <span
      aria-hidden="true"
      className={`hero-sticker absolute z-[3] w-[clamp(70px,20%,116px)] ${sticker.desktopOnly ? "hidden md:block" : "block"}`}
      style={stickerStyle(sticker)}
    >
      <span className="relative grid place-items-center aspect-square">
        <svg viewBox="-110 -110 220 220" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path d={STICKER_PATH} fill="currentColor" />
        </svg>
        {sticker.image ? (
          <img
            src={`${MEDIA}/${sticker.image}`}
            alt=""
            width={128}
            height={128}
            decoding="async"
            className="relative w-[74%] h-[74%] object-contain"
          />
        ) : (
          <span className="relative font-arco text-brand-blue text-center text-[clamp(11px,1.3vw,17px)] leading-none max-w-[70%]">
            {(sticker.lines ?? [sticker.label]).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        )}
      </span>
      {sticker.image && (
        <span className="absolute left-1/2 -bottom-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-blue text-brand-custard font-display text-[15px] leading-[26px] px-2.5">
          {sticker.label}
        </span>
      )}
    </span>
  );
}

function HeroArrow({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 70 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`absolute z-[3] hidden md:block w-[13%] text-brand-custard ${className}`}
    >
      <path d={ARROW_PATH} />
    </svg>
  );
}

export function Hero() {
  const app = useAdd8();
  const starter = agePricing["3-7"];

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative -mt-[78px] lg:-mt-[82px] bg-brand-blue text-brand-cream"
    >
      <div className="hero-grid max-w-[1360px] mx-auto px-[22px] md:px-12 pt-[96px] lg:pt-[120px] pb-6 md:pb-4">
        <p className="hero-anim [--d:0.05s] [grid-area:badge] justify-self-start inline-flex items-center gap-2 min-h-[34px] px-4 rounded-full bg-brand-custard text-brand-blue font-display text-[18px] leading-tight">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-brand-green" />
          Superfood drink mix for kids 3–12
        </p>

        <h1
          id="hero-title"
          className="hero-anim [--d:0.12s] [grid-area:title] font-arco uppercase text-[clamp(34px,9.4vw,40px)] md:text-[clamp(44px,4.6vw,64px)] leading-[0.98] text-balance"
        >
          One sachet. <span className="text-brand-green whitespace-nowrap">7 essentials.</span> One happy
          glass.
        </h1>

        <div className="[grid-area:stage] relative justify-self-center w-full max-w-[330px] md:max-w-[600px] aspect-square">
          <svg
            viewBox="-110 -110 220 220"
            aria-hidden="true"
            className="absolute inset-[4%] w-[92%] h-[92%] text-brand-custard"
          >
            <path d={DISC_PATH} fill="currentColor" />
          </svg>
          <img
            src={`${MEDIA}/pouch-glass-480.webp`}
            srcSet={`${MEDIA}/pouch-glass-480.webp 480w, ${MEDIA}/pouch-glass-768.webp 768w, ${MEDIA}/pouch-glass-1200.webp 1200w`}
            sizes="(min-width: 768px) 520px, 300px"
            alt="add8 Superfood Drink Mix pouch beside a glass of chocolate milk"
            width={1200}
            height={1200}
            fetchPriority="high"
            decoding="async"
            style={{ left: "15%" }}
            className="absolute top-[11%] w-[82%] h-auto z-[2]"
          />
          {STICKERS.map((sticker) => (
            <HeroSticker key={sticker.label} sticker={sticker} />
          ))}
          <HeroArrow className="left-[2%] top-[27%] rotate-[50deg]" />
          <HeroArrow className="left-[80%] top-[22%] -rotate-[60deg] -scale-x-100" />
        </div>

        <div className="hero-anim [--d:0.2s] [grid-area:buy] flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            data-open-shop=""
            onClick={() => app.openShop()}
            className="min-h-[54px] px-[30px] rounded-full bg-brand-green text-brand-blue font-display text-[21px] hover:bg-brand-custard press transition"
          >
            Shop add8
          </button>
          <p className="font-display text-[19px] leading-[1.15]">
            From <span className="text-brand-custard text-[23px]">₹{starter.price}</span>
            <br />
            {starter.pack.toLowerCase()}
          </p>
        </div>

        <p className="hero-anim [--d:0.28s] [grid-area:sub] max-w-[38ch] font-display text-[20px] md:text-[23px] leading-[1.3] text-pretty">
          Moringa, amla, algal DHA, probiotics and 14 vitamins &amp; minerals in one sachet. Stir into
          milk.
        </p>

        <ul
          aria-label="What add8 leaves out"
          className="hero-anim [--d:0.34s] [grid-area:out] flex flex-wrap gap-2"
        >
          {LEFT_OUT.map((item, i) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full bg-brand-paper text-brand-blue font-display text-[17px]"
              style={{ rotate: i % 2 ? "2deg" : "-3deg" }}
            >
              <span className="sr-only">Zero {item}</span>
              <span aria-hidden="true" className="font-arco text-[13px] text-brand-berry">
                Zero
              </span>
              <s aria-hidden="true" className="hero-strike no-underline">
                {item}
              </s>
            </li>
          ))}
        </ul>

        <ul
          aria-label="Why parents can trust add8"
          className="hero-anim [--d:0.4s] [grid-area:trust] grid gap-3"
        >
          {HERO_TRUST.map((item) => (
            <li key={item.mark} className="flex items-center gap-3">
              <TrustMedallion mark={item.mark} />
              <span className="leading-[1.15]">
                <span className="block font-arco uppercase text-[14px] md:text-[15px] text-brand-custard">
                  {item.lead}
                </span> 
                <span className="block font-display text-[17px]">{item.line}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <CloudEdge className="block w-full h-[34px] md:h-[56px] -mb-px" />
      <div className="bg-brand-paper text-brand-blue overflow-clip pt-1 pb-4">
        <div className="hero-belt">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-label={duplicate ? undefined : "add8 promises"}
              aria-hidden={duplicate || undefined}
              className="flex shrink-0 font-display text-[19px] md:text-[21px] leading-[1.3] whitespace-nowrap"
            >
              {HERO_CLAIMS.map((claim) => (
                <li key={claim} className="min-w-[250px] px-8 py-1.5 border-r border-brand-line">
                  {claim}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
