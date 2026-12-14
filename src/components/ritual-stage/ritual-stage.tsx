"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactElement, SVGProps } from "react";
import {
  DROP_COUNT,
  RAY_COUNT,
  RIPPLE_COUNT,
  RITUAL_BEATS,
  RITUAL_TEMPO,
  RITUAL_TOTAL,
  SACHET_BODY_D,
  SACHET_STRIP_D,
  SPECK_COUNT,
  applyFrame,
  computeFrame,
} from "./ritual-scene";

export type RitualStep = {
  title: string;
  copy: string;
};

type BeatIndex = 0 | 1 | 2;

const FINAL_FRAME = computeFrame(RITUAL_TOTAL);
const START_DELAY_MS = 300;

// A beat owns its end frame, so tapping a step settles with that step still active
const beatAt = (t: number): BeatIndex =>
  t <= RITUAL_BEATS[0].end ? 0 : t <= RITUAL_BEATS[1].end ? 1 : 2;

// Server markup is the final frame, so the scene is complete without JavaScript.
type PartProps = Omit<SVGProps<SVGElement>, "ref"> & { "data-part": string };

const part = (key: string): PartProps => ({
  "data-part": key,
  ...FINAL_FRAME[key]?.attrs,
  style: FINAL_FRAME[key]?.style,
});

const range = (count: number): number[] => Array.from({ length: count }, (_, i) => i);

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = (): boolean => window.matchMedia(REDUCED_MOTION).matches;
const subscribeReducedMotion = (onChange: () => void): (() => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function RitualStage({ steps }: { steps: readonly RitualStep[] }): ReactElement {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const partsRef = useRef<Map<string, SVGElement>>(new Map());
  const player = useRef({ t: RITUAL_TOTAL, to: RITUAL_TOTAL, playing: false, last: 0, raf: 0 });

  const [beat, setBeat] = useState<BeatIndex>(2);
  const [ended, setEnded] = useState(false);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  const show = useCallback((t: number): void => {
    player.current.t = t;
    applyFrame(partsRef.current, computeFrame(t));
    progressRef.current?.style.setProperty("--ritual-progress", String(t / RITUAL_TOTAL));
    setBeat(beatAt(t));
  }, []);

  const stop = useCallback((): void => {
    player.current.playing = false;
    cancelAnimationFrame(player.current.raf);
  }, []);

  const finish = useCallback((): void => {
    stop();
    show(RITUAL_TOTAL);
    setEnded(true);
  }, [show, stop]);

  const play = useCallback(
    (from: number, to: number): void => {
      stop();
      if (prefersReducedMotion()) {
        show(to);
        setEnded(to >= RITUAL_TOTAL);
        return;
      }
      const p = player.current;
      p.to = to;
      p.playing = true;
      p.last = performance.now();
      setEnded(false);
      show(from);
      const tick = (now: number): void => {
        const next = Math.min(p.to, p.t + (now - p.last) * RITUAL_TEMPO);
        p.last = now;
        if (next >= p.to) {
          stop();
          show(p.to);
          setEnded(p.to >= RITUAL_TOTAL);
          return;
        }
        show(next);
        p.raf = requestAnimationFrame(tick);
      };
      p.raf = requestAnimationFrame(tick);
    },
    [show, stop],
  );

  useEffect(() => {
    const svg = svgRef.current;
    const stage = stageRef.current;
    if (!svg || !stage) return;

    partsRef.current = new Map(
      [...svg.querySelectorAll<SVGElement>("[data-part]")].map((node) => [node.dataset.part ?? "", node]),
    );

    // Reset to the first frame as the stage nears the viewport; play once half of it is visible
    let primed = false;
    let started = false;
    let startTimer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !primed) {
          primed = true;
          if (!prefersReducedMotion()) show(0);
        }
        if (entry.intersectionRatio >= 0.5 && !started) {
          started = true;
          startTimer = window.setTimeout(() => play(0, RITUAL_TOTAL), START_DELAY_MS);
        } else if (!entry.isIntersecting && player.current.playing) {
          finish();
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(stage);

    const onVisibility = (): void => {
      if (document.hidden && player.current.playing) finish();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(startTimer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, [finish, play, show, stop]);

  // Reduced motion switched on mid-play: settle on the final frame
  useEffect(() => {
    if (reduced && player.current.playing) finish();
  }, [finish, reduced]);

  return (
    <div className="mt-5 grid gap-4 lg:mt-6 lg:grid-cols-[6fr_6fr] lg:items-center lg:gap-12">
      <div ref={stageRef} className="relative overflow-hidden rounded-[28px] bg-brand-paper">
        <svg
          ref={svgRef}
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="mx-auto block aspect-square max-h-[280px] w-full sm:max-h-[340px] lg:max-h-[420px]"
        >
          <defs>
            <clipPath id="ritual-spoon-clip">
              <rect {...part("spoonClip")} x="0" y="0" width="400" />
            </clipPath>
            <clipPath id="ritual-drink-clip">
              <path {...part("drinkClip")} />
            </clipPath>
          </defs>

          <circle {...part("disc")} className="fill-brand-custard" />
          <g {...part("rays")} className="stroke-brand-blue" strokeWidth={5} strokeLinecap="round">
            {range(RAY_COUNT).map((i) => (
              <line key={i} {...part(`ray-${i}`)} />
            ))}
          </g>

          <path {...part("glassBody")} className="fill-[#a3d6d94d]" />
          <path {...part("glassBase")} className="fill-[#cde8ea]" />

          <path {...part("drinkBody")} />
          <rect {...part("shade")} clipPath="url(#ritual-drink-clip)" />
          <ellipse {...part("surface")} />
          <g fill="none" strokeWidth={2}>
            {range(RIPPLE_COUNT).map((i) => (
              <ellipse key={i} {...part(`ripple-${i}`)} />
            ))}
          </g>
          <path
            {...part("swirl")}
            pathLength={1}
            fill="none"
            strokeLinecap="round"
            strokeDasharray="1"
            className="stroke-brand-cream"
          />
          <path {...part("pile")} className="fill-[#7a4a38]" />

          <path {...part("shine")} className="fill-white" />
          <path {...part("glassEdge")} fill="none" strokeWidth={3.5} strokeLinejoin="round" className="stroke-brand-blue" />
          <ellipse {...part("rim")} fill="none" strokeWidth={3.5} className="stroke-brand-blue" />

          <g {...part("measure")}>
            <line {...part("measureTick")} strokeWidth={3} strokeLinecap="round" className="stroke-brand-blue" />
            <g {...part("measureTag")}>
              <rect x="0" y="-14" width="96" height="28" rx="14" className="fill-brand-blue" />
              <text
                x="48"
                y="1"
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-brand-custard font-arco text-[13px]"
              >
                150–200 ml
              </text>
            </g>
          </g>

          <text
            {...part("reveal")}
            textAnchor="middle"
            dominantBaseline="central"
            strokeWidth={6}
            strokeLinejoin="round"
            className="fill-brand-custard stroke-[#5a3328] font-arco text-[40px] [paint-order:stroke]"
          >
            <tspan x="0" dy="-0.55em">Every</tspan>
            <tspan x="0" dy="1.1em">day.</tspan>
          </text>

          <g clipPath="url(#ritual-spoon-clip)">
            <g {...part("spoon")} className="fill-[#a9a7b8]">
              <ellipse cx="-5" cy="16" rx="11" ry="17" transform="rotate(-22 -5 16)" />
              <path d="M-2.8,-1.1 L64.5,-172.3 A6 6 0 0 1 75.5,-167.7 L2.8,1.1 Z" />
              <line x1="14" y1="-30" x2="58" y2="-142" strokeWidth={2.5} strokeLinecap="round" className="stroke-[#dddce6]" />
            </g>
          </g>

          <g>
            {range(DROP_COUNT).map((i) => (
              <circle key={i} {...part(`drop-${i}`)} r={3 + (i % 2)} />
            ))}
          </g>

          <path {...part("stream")} className="fill-[#7a4a38]" />
          <g className="fill-[#7a4a38]">
            {range(SPECK_COUNT).map((i) => (
              <circle key={i} {...part(`speck-${i}`)} r={1.4 + (i % 3) * 0.8} />
            ))}
          </g>

          <g {...part("sachet")}>
            <path d={SACHET_BODY_D} className="fill-brand-blue" />
            <rect x="-38" y="6" width="76" height="24" className="fill-brand-custard" />
            <circle cx="0" cy="-16" r="13" className="fill-brand-cream" />
            <g transform="rotate(25 0 -16)">
              <ellipse cx="0" cy="-16" rx="5" ry="7.5" className="fill-[#7a4a38]" />
              <path d="M-1.5,-22 Q2,-16 -1,-10" fill="none" strokeWidth={1.5} strokeLinecap="round" className="stroke-brand-cream" />
            </g>
            <rect x="-38" y="42" width="76" height="8" className="fill-[#241e5e]" />
            <ellipse {...part("mouth")} cx="0" cy="-40" rx="32" ry="4.5" className="fill-[#5a3328]" />
            <line {...part("tearLine")} x1="-38" y1="-40" x2="38" y2="-40" strokeWidth={2} strokeDasharray="4 4" className="stroke-brand-custard" />
            <g {...part("strip")}>
              <path d={SACHET_STRIP_D} className="fill-brand-blue" />
              <rect x="-38" y="-50" width="76" height="6" className="fill-[#241e5e]" />
            </g>
          </g>
        </svg>

        {(ended || reduced) && (
          <button
            type="button"
            onClick={() => play(0, RITUAL_TOTAL)}
            className="absolute bottom-3.5 right-3.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-blue px-4 text-[18px] text-brand-custard focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-brand-green"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-none stroke-current stroke-[2.5] [stroke-linecap:round]">
              <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
            </svg>
            Replay
          </button>
        )}
      </div>

      <div
        ref={progressRef}
        style={{ "--ritual-progress": 1 } as CSSProperties}
        className="lg:grid lg:grid-cols-[6px_1fr] lg:gap-6"
      >
        <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-brand-line lg:h-auto">
          <span className="block h-full w-[calc(var(--ritual-progress)*100%)] bg-brand-blue lg:h-[calc(var(--ritual-progress)*100%)] lg:w-full" />
        </div>

        <ol className="mt-3.5 grid grid-cols-3 gap-2 lg:mt-0 lg:grid-cols-1 lg:gap-5">
          {steps.map((step, index) => {
            const active = index === beat;
            return (
              <li key={step.title}>
                <button
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => play(RITUAL_BEATS[index].start, RITUAL_BEATS[index].end)}
                  className={
                    "grid min-h-11 w-full justify-items-center gap-1.5 px-1 py-1.5 text-center transition-opacity duration-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-brand-green lg:grid-cols-[52px_1fr] lg:justify-items-start lg:gap-x-4 lg:gap-y-1 lg:text-left " +
                    (active ? "opacity-100" : "opacity-45")
                  }
                >
                  <span
                    aria-hidden="true"
                    className={
                      "grid size-10 place-items-center rounded-full font-arco text-[20px] transition-[background-color,color,transform] duration-300 lg:row-span-2 lg:size-[52px] lg:text-[24px] " +
                      (active ? "scale-110 bg-brand-blue text-brand-custard" : "bg-brand-line text-brand-blue")
                    }
                  >
                    {index + 1}
                  </span>
                  <span className="font-arco text-[15px] leading-[1.1] text-brand-blue lg:self-end lg:text-[22px]">
                    {step.title}
                  </span>
                  <span className="sr-only text-[18px] leading-[1.2] text-brand-brown lg:not-sr-only">
                    {step.copy}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p aria-hidden="true" className="mt-3.5 min-h-[2.5em] text-center text-[18px] text-brand-brown lg:hidden">
          {steps[beat].copy}
        </p>
      </div>
    </div>
  );
}
