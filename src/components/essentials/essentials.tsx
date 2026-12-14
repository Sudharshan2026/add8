"use client";

import type { CSSProperties, ReactElement } from "react";
import { useEffect, useRef } from "react";
import type { Point } from "../../lib/utils/catmull-rom";
import type { TrackLoop } from "../../lib/utils/infinity-track";
import { loopPath, pointsAlongLoop } from "../../lib/utils/infinity-track";
import { scallopPath } from "../../lib/utils/scallop";
import { useAdd8 } from "../add8-state";
import { CloudEdge } from "../cloud-edge";
import { EssentialIcon } from "../essential-icons";
import type { EssentialKey } from "../product-data";
import {
  essentialsArcOrder,
  essentialsByLoop,
  essentialsData,
} from "../product-data";

/*
 * "The infinite 8" (docs/essentials-redesign-plan.md, approved 2026-12-10).
 * The seven essentials ride the two loops of an 8 with the child at the crossing.
 * Phones stand the 8 upright; from 1024 px it lies on its side as ∞.
 */

// Wide (∞) track: viewBox 1000 × 380. Tall (8) track: viewBox 360 × 540.
const toWide = ([u, v]: Point): Point => [500 + 450 * u, 190 + 470 * v];
const toTall = ([u, v]: Point): Point => [180 + 400 * v, 270 + 245 * u];

const LOOPS: readonly TrackLoop[] = ["body", "mind"];
const LOOP_LABEL: Record<TrackLoop, string> = { body: "Body", mind: "Mind" };
// Where each bead sits along its loop, leaving the crossing clear for the child.
const BEAD_FRACTIONS: Record<TrackLoop, readonly number[]> = {
  body: [0.2, 0.4, 0.6, 0.8],
  mind: [0.25, 0.5, 0.75],
};

const pct = (n: number, of: number): string => `${((n / of) * 100).toFixed(2)}%`;

const BEADS = LOOPS.flatMap((loop) => {
  const keys = essentialsByLoop[loop];
  return pointsAlongLoop(loop, BEAD_FRACTIONS[loop]).map((point, i) => {
    const [wx, wy] = toWide(point);
    const [tx, ty] = toTall(point);
    return {
      key: keys[i] as EssentialKey,
      loop,
      // On the wide track, beads above the middle carry their label above them.
      above: point[1] < -0.05,
      place: {
        "--wx": pct(wx, 1000),
        "--wy": pct(wy, 380),
        "--tx": pct(tx, 360),
        "--ty": pct(ty, 540),
        "--i": essentialsArcOrder.indexOf(keys[i]),
      } as CSSProperties,
    };
  });
});

const TRACKS = [
  { className: "ess8-track-tall", viewBox: "0 0 360 540", map: toTall },
  { className: "ess8-track-wide", viewBox: "0 0 1000 380", map: toWide },
].map((track) => {
  const loops = LOOPS.map((loop) => ({ loop, d: loopPath(loop, track.map) }));
  return { ...track, loops, spark: loops.map((l) => l.d).join(" ") };
});

const LABEL_PLACE: Record<TrackLoop, CSSProperties> = {
  body: { "--wx": "22%", "--wy": "50%", "--tx": "50%", "--ty": "22%" } as CSSProperties,
  mind: { "--wx": "78%", "--wy": "50%", "--tx": "50%", "--ty": "78%" } as CSSProperties,
};

const RING_PATH = scallopPath(20);

// PLACEHOLDER: AI-generated child photo, to be replaced with real photography
// before launch (tracked in docs/essentials-redesign-plan.md, "Placeholders to replace").
const CHILD_PHOTO = "/media/webp/essentials-boy-cutout.webp";

function loopOf(key: EssentialKey): TrackLoop {
  return (essentialsByLoop.body as readonly EssentialKey[]).includes(key) ? "body" : "mind";
}

function Chevron({ flip = false }: { flip?: boolean }): ReactElement {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={"h-5 w-5" + (flip ? " -scale-x-100" : "")}
    >
      <path d="M12.5 4.5 7 10l5.5 5.5" />
    </svg>
  );
}

export function Essentials(): ReactElement {
  const app = useAdd8();
  const stageRef = useRef<HTMLDivElement>(null);
  const activeLoop = loopOf(app.essentialKey);

  // The beads bob only while the stage is on screen, and never on reduced motion or low-memory phones.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (reduce || (memory !== undefined && memory <= 2)) return;
    const observer = new IntersectionObserver(([entry]) => {
      stage.dataset.idle = entry.isIntersecting ? "on" : "off";
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const step = (delta: number) => {
    const count = essentialsArcOrder.length;
    const index = essentialsArcOrder.indexOf(app.essentialKey);
    app.selectEssential(essentialsArcOrder[(index + delta + count) % count]);
  };

  return (
    <section
      id="essentials"
      aria-labelledby="essentials-title"
      className="ess8 reveal relative scroll-mt-20 overflow-x-clip bg-brand-blue text-brand-cream"
    >
      <CloudEdge flip className="block h-[28px] w-full md:h-[48px]" />

      <div className="mx-auto max-w-[1240px] px-4 pb-10 pt-8 sm:px-6 lg:px-10 lg:pb-14 lg:pt-10">
        <div className="grid gap-5 text-center lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-end lg:gap-12 lg:text-left">
          <h2 id="essentials-title" className="ess8-title font-arco uppercase text-brand-custard">
            <span className="stagger-item block" style={{ "--stagger": 0 } as CSSProperties}>
              <span className="ess8-num text-brand-green">7</span> Essentials.
            </span>
            <span className="stagger-item block" style={{ "--stagger": 2 } as CSSProperties}>
              <span className="ess8-num">1</span> Extraordinary Child.
            </span>
            <span className="stagger-item block text-brand-green" style={{ "--stagger": 4 } as CSSProperties}>
              Infinite Possibilities.
            </span>
          </h2>
          <div className="grid justify-items-center gap-4 lg:justify-items-end lg:text-right">
            <p className="max-w-[26em] text-[19px] leading-[1.3] lg:text-[21px]">
              Seven everyday essentials in one daily sachet, and the eighth element
              they all serve: your child.
            </p>
            <button
              id="open-discover-nutrition-btn"
              type="button"
              onClick={() => app.openInfo("nutrition")}
              className="btn-arrow press inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-green px-6 py-3 font-display text-[18px] text-brand-blue transition hover:bg-brand-custard lg:text-[19px]"
            >
              <span>Discover more</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="ess8-stage"
          data-loop={activeLoop}
          data-idle="off"
          onMouseEnter={app.pauseArcTourOnHover}
          onMouseLeave={app.resumeArcTourOnLeave}
          onFocusCapture={app.pauseArcTourOnHover}
          onBlurCapture={app.resumeArcTourOnLeave}
        >
          {TRACKS.map((track) => (
            <svg
              key={track.className}
              className={`ess8-track ${track.className}`}
              viewBox={track.viewBox}
              aria-hidden="true"
            >
              {track.loops.map(({ loop, d }) => (
                <path key={loop} className="ess8-loop" data-loop={loop} d={d} pathLength={1} />
              ))}
              <path className="ess8-spark" d={track.spark} pathLength={1} />
            </svg>
          ))}

          {LOOPS.map((loop) => (
            <p
              key={loop}
              className="ess8-loop-label"
              data-loop={loop}
              style={LABEL_PLACE[loop]}
              aria-hidden="true"
            >
              <span className="ess8-loop-dot" />
              {LOOP_LABEL[loop]}
            </p>
          ))}

          <div className="ess8-child">
            <svg viewBox="-110 -110 220 220" aria-hidden="true">
              <path d={RING_PATH} />
            </svg>
            <span className="ess8-photo">
              <img
                src={CHILD_PHOTO}
                alt="A smiling child, the eighth element the seven essentials serve"
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </span>
          </div>

          <ul className="ess8-beads" aria-label="The seven essentials">
            {BEADS.map((bead) => (
              <li
                key={bead.key}
                className="ess8-spot"
                data-above={bead.above}
                style={bead.place}
              >
                <button
                  type="button"
                  data-essential={bead.key}
                  aria-pressed={app.essentialKey === bead.key}
                  onClick={() => app.selectEssential(bead.key)}
                  className="ess8-bead press"
                >
                  <span className={`ess8-bead-dot tone-${bead.key}`}>
                    <EssentialIcon id={bead.key} />
                  </span>
                  <span className="ess8-bead-label">{essentialsData[bead.key].title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-2 max-w-[760px] lg:mt-4">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous essential"
              className="ess8-arrow press"
            >
              <Chevron />
            </button>
            <ol className="ess8-dots" aria-hidden="true">
              {essentialsArcOrder.map((key) => (
                <li
                  key={key}
                  className={`ess8-dot tone-${key}` + (app.essentialKey === key ? " is-active" : "")}
                />
              ))}
              <li className="ess8-dot ess8-dot-child">
                <span className="ess8-photo">
                  <img src={CHILD_PHOTO} alt="" width={600} height={600} loading="lazy" decoding="async" />
                </span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next essential"
              className="ess8-arrow press"
            >
              <Chevron flip />
            </button>
          </div>

          <div
            key={app.essentialRevision}
            id="essential-detail"
            aria-live="polite"
            className={
              "ess8-panel mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2 rounded-[28px] bg-brand-cream p-5 text-left text-brand-brown sm:p-6" +
              (app.essentialRevision > 0 ? " detail-animate" : "")
            }
          >
            <span
              id="essential-icon-wrap"
              className={`ess8-panel-icon tone-${app.essentialKey}`}
            >
              <EssentialIcon id={app.essentialKey} />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h3
                  id="essential-title"
                  className="font-arco text-[22px] uppercase leading-none text-brand-blue sm:text-[26px]"
                >
                  {app.essential.title}
                </h3>
                <span
                  id="essential-badge"
                  className="rounded-full bg-brand-milk px-3 py-1 text-[16px] leading-none text-brand-blue"
                >
                  {app.essential.badge}
                </span>
              </div>
              <p id="essential-desc" className="mt-2 text-[18px] leading-[1.3]">
                {app.essential.desc}
              </p>
              <button
                type="button"
                onClick={() => app.exploreEssentialIngredient(app.essentialKey)}
                className="ess8-link press mt-3 text-[18px] text-brand-blue"
              >
                See what&apos;s inside
              </button>
            </div>
          </div>
        </div>
      </div>

      <CloudEdge className="block h-[28px] w-full md:h-[48px] -mb-px" />
    </section>
  );
}
