"use client";

import { useAdd8 } from "./add8-state";

export function ShopBanner() {
  const app = useAdd8();

  return (
    <section className="cta-band-wrap relative pt-6 sm:pt-10 lg:pt-20 bg-[#FAF8F0] reveal">
      <svg
        className="lg:hidden absolute inset-x-0 bottom-0 h-[96%] w-full pointer-events-none select-none"
        viewBox="0 0 390 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ctaWaveHaloMob"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#A3D6D9" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#DFDEEF" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#A3D6D9" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient
            id="ctaWaveBodyMob"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#4B42A4" />
            <stop offset="50%" stopColor="#3D3494" />
            <stop offset="100%" stopColor="#342C80" />
          </linearGradient>
        </defs>
        <path
          d="M0,26 C115,-4 275,-4 390,26 L390,240 L0,240 Z"
          fill="url(#ctaWaveHaloMob)"
        />
        <path
          d="M0,34 C115,4 275,4 390,34 L390,240 L0,240 Z"
          fill="url(#ctaWaveBodyMob)"
        />
        <path
          d="M0,34 C115,4 275,4 390,34"
          fill="none"
          stroke="rgba(253,244,155,0.55)"
          strokeWidth="2.5"
        />
      </svg>

      <svg
        className="hidden lg:block absolute inset-x-0 bottom-0 h-[82%] w-full pointer-events-none select-none"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ctaWaveHalo" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A3D6D9" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#DFDEEF" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#A3D6D9" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient
            id="ctaWaveBody"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#4B42A4" />
            <stop offset="50%" stopColor="#3D3494" />
            <stop offset="100%" stopColor="#342C80" />
          </linearGradient>
        </defs>
        <path
          d="M0,104 C135,16 320,12 490,40 C650,66 805,74 960,34 C1120,-8 1295,12 1440,56 L1440,220 L0,220 Z"
          fill="url(#ctaWaveHalo)"
        />
        <path
          d="M0,124 C140,34 325,28 495,54 C655,78 810,84 965,44 C1125,4 1295,24 1440,68 L1440,220 L0,220 Z"
          fill="url(#ctaWaveBody)"
        />
        <path
          d="M0,124 C140,34 325,28 495,54 C655,78 810,84 965,44 C1125,4 1295,24 1440,68"
          fill="none"
          stroke="rgba(253,244,155,0.55)"
          strokeWidth="3"
        />
      </svg>

      <img
        src="/assets/leaf-sprig-branch.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-16 sm:w-20 lg:w-24 h-auto object-contain absolute -left-3 sm:-left-2 bottom-2 pointer-events-none select-none z-20 drop-shadow-md"
      />
      <img
        src="/assets/leaf-cluster.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-16 sm:w-20 lg:w-24 h-auto object-contain absolute -left-3 -bottom-2 pointer-events-none select-none z-30 drop-shadow-md"
      />

      <img
        src="/assets/leaf-sprig-branch.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-16 sm:w-20 lg:w-24 h-auto object-contain -scale-x-100 absolute -right-3 sm:-right-2 bottom-2 pointer-events-none select-none z-20 drop-shadow-md"
      />
      <img
        src="/assets/leaf-cluster.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-16 sm:w-20 lg:w-24 h-auto object-contain -scale-x-100 absolute -right-3 -bottom-2 pointer-events-none select-none z-30 drop-shadow-md"
      />

      <img
        src="/assets/leaf-single.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="hidden lg:block w-11 h-11 object-contain absolute left-[63%] -bottom-1.5 -rotate-12 pointer-events-none select-none z-30 drop-shadow-sm"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-4 relative z-10">
        <div className="reveal-left lg:col-span-5 text-center pb-1 lg:pb-8 pt-12 sm:pt-14 lg:pt-0">
          <h2 className="font-arco text-[19px] sm:text-[22px] lg:text-[24px] xl:text-[28px] leading-[1.2] text-[#FDF49B] drop-shadow-[0_2px_8px_rgba(33,28,84,0.35)] max-w-[520px] mx-auto">
            Adding goodness
            <br className="hidden sm:inline" /> to growing years.
          </h2>
        </div>

        <div className="reveal-scale lg:col-span-3 flex justify-center pb-2 lg:pb-9">
          <button
            type="button"
            data-open-shop=""
            onClick={() => app.openShop()}
            className="cta-glass-btn btn-sheen btn-arrow relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[#342C80] font-display text-[15px] lg:text-[17px] press whitespace-nowrap"
          >
            <span>Shop add8 Now</span>
            <svg
              className="w-4 h-4 relative z-10"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </button>
        </div>

        <div className="reveal-right lg:col-span-4 flex justify-center lg:justify-end items-end relative">
          <svg
            className="sparkle-twinkle w-7 h-7 sm:w-8 sm:h-8 absolute left-[10%] sm:left-[22%] lg:left-[2%] top-[16%] text-[#FDF49B] z-20 pointer-events-none"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M22 6L12 3M20 15H8M22 24L12 27"
              stroke="#FDF49B"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <img
            src="/assets/cta-kids-cutout.png"
            alt="Smiling kids cheering with add8"
            loading="lazy"
            className="kid-bounce-soft w-[290px] sm:w-[340px] lg:w-[360px] xl:w-[400px] h-auto object-contain block -mt-4 lg:-mt-14 relative z-20 drop-shadow-[0_8px_18px_rgba(33,28,84,0.3)]"
          />
        </div>
      </div>
    </section>
  );
}
