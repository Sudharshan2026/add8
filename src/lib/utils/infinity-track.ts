import type { Point } from "./catmull-rom";
import { catmullRomPath } from "./catmull-rom";

/** The two loops of the add8 "8": body on one side of the crossing, mind on the other. */
export type TrackLoop = "body" | "mind";

// Lemniscate of Bernoulli, normalised to x in [-1, 1] and y in about ±0.354, crossing at 0,0.
function lemniscate(t: number): Point {
  const sin = Math.sin(t);
  const cos = Math.cos(t);
  const d = 1 + sin * sin;
  return [cos / d, (sin * cos) / d];
}

// Each loop runs from the crossing, round its tip, and back to the crossing.
const LOOP_RANGE: Record<TrackLoop, readonly [number, number]> = {
  body: [Math.PI / 2, (3 * Math.PI) / 2],
  mind: [-Math.PI / 2, Math.PI / 2],
};

function sampleLoop(loop: TrackLoop, steps: number): Point[] {
  const [from, to] = LOOP_RANGE[loop];
  return Array.from({ length: steps + 1 }, (_, i) =>
    lemniscate(from + ((to - from) * i) / steps),
  );
}

/** A smooth SVG path for one loop, mapped from normalised track space into a viewBox. */
export function loopPath(loop: TrackLoop, map: (p: Point) => Point): string {
  return catmullRomPath(sampleLoop(loop, 32).map(map));
}

/**
 * Normalised points spread evenly by length along one loop.
 * `fractions` run 0 (leaving the crossing) to 1 (back at the crossing).
 */
export function pointsAlongLoop(
  loop: TrackLoop,
  fractions: readonly number[],
): Point[] {
  if (fractions.some((f) => f < 0 || f > 1)) {
    throw new Error(`pointsAlongLoop needs fractions in 0..1, got ${fractions.join(", ")}`);
  }
  const samples = sampleLoop(loop, 480);
  const lengths = [0];
  for (let i = 1; i < samples.length; i++) {
    const [x0, y0] = samples[i - 1];
    const [x1, y1] = samples[i];
    lengths.push(lengths[i - 1] + Math.hypot(x1 - x0, y1 - y0));
  }
  const total = lengths[lengths.length - 1];
  return fractions.map((fraction) => {
    const target = fraction * total;
    const i = Math.max(1, lengths.findIndex((length) => length >= target));
    const span = lengths[i] - lengths[i - 1] || 1;
    const k = (target - lengths[i - 1]) / span;
    const [x0, y0] = samples[i - 1];
    const [x1, y1] = samples[i];
    return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
  });
}
