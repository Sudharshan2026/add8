// Daily Ritual stage: a pure frame function. computeFrame(t) returns the SVG
// attributes and styles of every scene part at timeline time t (ms). The server
// renders the final frame; the client applies later frames straight to the DOM.

export const RITUAL_TOTAL = 5200;
export const RITUAL_TEMPO = 0.75;
export const RITUAL_BEATS = [
  { start: 400, end: 1900 },
  { start: 1900, end: 3400 },
  { start: 3400, end: RITUAL_TOTAL },
] as const;

export const RIPPLE_COUNT = 3;
export const SPECK_COUNT = 9;
export const RAY_COUNT = 10;
const SPLASH_EVENTS = [1330, 2120] as const;
const SPLASH_DIRECTIONS = [-1, -0.4, 0.4, 1] as const;
export const DROP_COUNT = SPLASH_EVENTS.length * SPLASH_DIRECTIONS.length;

type AttrName =
  | "d" | "cx" | "cy" | "r" | "rx" | "ry" | "x" | "y" | "width" | "height"
  | "x1" | "y1" | "x2" | "y2" | "transform" | "stroke";

export type PartState = {
  attrs?: Partial<Record<AttrName, string>>;
  style?: { opacity?: string; fill?: string; strokeDashoffset?: string; strokeWidth?: string };
};
export type Frame = Record<string, PartState>;

// Glass geometry (SVG units, viewBox 400 x 400)
const CX = 200;
const RIM_R = 72;
const BASE_R = 56;
const HEIGHT = 210;
const FILL = 0.78;
const BASE_THICK = 14;
const INSET = 3;
const SIDE_ANGLE = 15;
const TOP_ZOOM = 1.75;

const MILK = { body: "#f4f2fa", surface: "#ffffff", shade: "#dcd9ea", ripple: "#d3d0dc" };
const COCOA = { body: "#8a5a44", surface: "#9e6a50", shade: "#6f4434", ripple: "#ede2b8" };
const POWDER = "#7a4a38";

const clamp = (v: number): number => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
const seg = (t: number, a: number, b: number): number => clamp((t - a) / (b - a));
const outExpo = (k: number): number => (k === 1 ? 1 : 1 - Math.pow(2, -10 * k));
const outBack = (k: number): number => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const inOut = (k: number): number => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const rad = (deg: number): number => (deg * Math.PI) / 180;
const f = (n: number): string => n.toFixed(1);
const hex = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number): string => {
  const x = hex(a);
  const y = hex(b);
  return `rgb(${x.map((c, i) => Math.round(lerp(c, y[i], k))).join(",")})`;
};

const crimp = (fromX: number, toX: number, y: number, depth: number): string => {
  let d = "";
  for (let i = 0; i <= 12; i++) d += ` L${f(lerp(fromX, toX, i / 12))},${f(y + (i % 2 ? depth : 0))}`;
  return d;
};
export const SACHET_BODY_D = `M-38,-40 L38,-40 L38,50${crimp(38, -38, 50, 4)} Z`;
export const SACHET_STRIP_D = `M-38,-40 L-38,-52${crimp(-38, 38, -52, -4)} L38,-40 Z`;

// Spiral in unit space; the centre stays empty for the reveal text
const SPIRAL = Array.from({ length: 121 }, (_, i) => {
  const k = i / 120;
  return { a: k * Math.PI * 2 * 2.2, r: lerp(0.92, 0.45, k) };
});
const swirlPath = (cx: number, cy: number, rx: number, ry: number, spinDeg: number): string =>
  "M" +
  SPIRAL.map(({ a, r }) => {
    const ang = a + rad(spinDeg);
    return `${f(cx + Math.cos(ang) * r * rx)},${f(cy + Math.sin(ang) * r * ry)}`;
  }).join("L");

const op = (v: number): string => v.toFixed(3);

export function computeFrame(t: number): Frame {
  const frame: Frame = {};

  // Camera: angle, zoom and centre move together in beat 3
  const cam = inOut(seg(t, 3400, 4600));
  const theta = rad(lerp(SIDE_ANGLE, 90, cam));
  const zoom = lerp(1, TOP_ZOOM, cam);
  const cy = lerp(215, 200, cam);
  const sin = Math.sin(theta);
  const cos = Math.cos(theta);
  const side = clamp(cos / 0.25); // 1 in side view, 0 straight overhead

  const r = RIM_R * zoom;
  const rb = BASE_R * zoom;
  const h = HEIGHT * zoom;
  const radAt = (z: number): number => lerp(rb, r, z / h);
  const yAt = (z: number): number => cy + (h / 2 - z) * cos;
  const yTop = yAt(h);
  const yBot = yAt(0);

  frame.disc = { attrs: { cx: f(CX), cy: f(cy), r: f(lerp(150, 182, cam)) } };

  // Glass
  const outline = `M${f(CX - r)},${f(yTop)} L${f(CX - rb)},${f(yBot)} A${f(rb)} ${f(rb * sin)} 0 0 0 ${f(CX + rb)},${f(yBot)} L${f(CX + r)},${f(yTop)}`;
  frame.glassBody = { attrs: { d: `${outline} A${f(r)} ${f(r * sin)} 0 0 0 ${f(CX - r)},${f(yTop)} Z` } };
  frame.glassEdge = { attrs: { d: outline }, style: { opacity: op(side) } };
  frame.rim = { attrs: { cx: f(CX), cy: f(yTop), rx: f(r), ry: f(r * sin) } };

  const zb = BASE_THICK * zoom;
  const rz = radAt(zb);
  const yz = yAt(zb);
  frame.glassBase = {
    attrs: {
      d: `M${f(CX - rz)},${f(yz)} L${f(CX - rb)},${f(yBot)} A${f(rb)} ${f(rb * sin)} 0 0 0 ${f(CX + rb)},${f(yBot)} L${f(CX + rz)},${f(yz)} A${f(rz)} ${f(rz * sin)} 0 0 1 ${f(CX - rz)},${f(yz)} Z`,
    },
    style: { opacity: op(side) },
  };

  const zs0 = h * 0.14;
  const zs1 = h * 0.9;
  frame.shine = {
    attrs: {
      d: `M${f(CX - radAt(zs1) * 0.8)},${f(yAt(zs1))} L${f(CX - radAt(zs1) * 0.64)},${f(yAt(zs1))} L${f(CX - radAt(zs0) * 0.64)},${f(yAt(zs0))} L${f(CX - radAt(zs0) * 0.8)},${f(yAt(zs0))} Z`,
    },
    style: { opacity: op(0.8 * side) },
  };

  // Drink
  const zl = FILL * h;
  const rl = radAt(zl) - INSET * zoom;
  const yl = yAt(zl);
  const ryl = rl * sin;
  const lb = rz - INSET * zoom;
  const drinkD = `M${f(CX - rl)},${f(yl)} L${f(CX - lb)},${f(yz)} A${f(lb)} ${f(lb * sin)} 0 0 0 ${f(CX + lb)},${f(yz)} L${f(CX + rl)},${f(yl)} A${f(rl)} ${f(ryl)} 0 0 1 ${f(CX - rl)},${f(yl)} Z`;
  const colour = inOut(seg(t, 2200, 3200));
  frame.drinkBody = { attrs: { d: drinkD }, style: { fill: mix(MILK.body, COCOA.body, colour) } };
  frame.drinkClip = { attrs: { d: drinkD } };
  frame.shade = {
    attrs: { x: f(CX + rl * 0.42), y: "0", width: "400", height: "400" },
    style: { fill: mix(MILK.shade, COCOA.shade, colour) },
  };
  frame.surface = {
    attrs: { cx: f(CX), cy: f(yl), rx: f(rl), ry: f(ryl) },
    style: { fill: mix(MILK.surface, COCOA.surface, colour) },
  };

  // Fill line at the milk level, labelled with the serving quantity
  const edgeX = CX + radAt(zl);
  const tagIn = outBack(seg(t, 1950, 2250));
  frame.measure = { style: { opacity: op(seg(t, 1950, 2100) * (1 - seg(t, 3250, 3400)) * side) } };
  frame.measureTick = { attrs: { x1: f(edgeX - 12), y1: f(yl), x2: f(edgeX + 10), y2: f(yl) } };
  frame.measureTag = { attrs: { transform: `translate(${f(edgeX + 14 + 10 * (1 - tagIn))} ${f(yl)})` } };

  // Ripples: soft while the powder lands, steady while stirring
  const rippleAmt = Math.max(
    seg(t, 1300, 1400) * (1 - seg(t, 1700, 1900)) * 0.6,
    seg(t, 2150, 2300) * (1 - seg(t, 3150, 3400)),
  );
  const rippleColour = mix(MILK.ripple, COCOA.ripple, colour);
  for (let i = 0; i < RIPPLE_COUNT; i++) {
    const k = (t / 700 + i / RIPPLE_COUNT) % 1;
    frame[`ripple-${i}`] = {
      attrs: { cx: f(CX), cy: f(yl), rx: f(rl * lerp(0.25, 0.92, k)), ry: f(ryl * lerp(0.25, 0.92, k)), stroke: rippleColour },
      style: { opacity: op(rippleAmt * (1 - k)) },
    };
  }

  // Swirl: draws during the stir, keeps turning while the camera rises
  const swirlDraw = outExpo(seg(t, 2300, 3300));
  frame.swirl = {
    attrs: { d: swirlPath(CX, yl, rl * 0.85, ryl * 0.85, lerp(0, 160, seg(t, 2300, RITUAL_TOTAL))) },
    style: {
      strokeDashoffset: op(1 - swirlDraw),
      opacity: swirlDraw > 0 ? "1" : "0",
      strokeWidth: f(lerp(4, 6, cam)),
    },
  };

  // Powder pile: builds while pouring, dissolves as the stir starts
  const pile = outExpo(seg(t, 1350, 1750)) * (1 - inOut(seg(t, 2150, 2600)));
  const pw = 26 * pile;
  const ph = 14 * pile;
  const px = CX + 8;
  frame.pile = {
    attrs: { d: `M${f(px - pw)},${f(yl)} Q${f(px - pw * 0.4)},${f(yl - ph * 1.6)} ${f(px)},${f(yl - ph)} Q${f(px + pw * 0.5)},${f(yl - ph * 1.5)} ${f(px + pw)},${f(yl)} Z` },
  };

  // Sachet: drops in, tears, tips, pours, leaves
  const enter = outBack(seg(t, 400, 850));
  const exit = inOut(seg(t, 1700, 1900));
  const tip = inOut(seg(t, 1050, 1320));
  const sx = lerp(336, 300, enter) + 120 * exit;
  const sy = lerp(-90, 72, enter) - 110 * exit;
  const rot = lerp(lerp(12, 0, enter), -118, tip);
  frame.sachet = {
    attrs: { transform: `translate(${f(sx)} ${f(sy)}) rotate(${f(rot)})` },
    style: { opacity: op(t < 400 ? 0 : 1 - exit) },
  };
  const tear = outExpo(seg(t, 820, 1080));
  frame.strip = {
    attrs: { transform: `translate(${f(46 * tear)} ${f(-50 * tear + 40 * tear * tear)}) rotate(${f(55 * tear)})` },
    style: { opacity: op(1 - seg(t, 1000, 1200)) },
  };
  frame.tearLine = { style: { opacity: op(1 - seg(t, 800, 840)) } };
  frame.mouth = { style: { opacity: op(seg(t, 820, 900)) } };

  // Powder stream: the head runs down from the mouth, the tail follows at the end
  const mouthX = sx + 42 * Math.sin(rad(rot));
  const mouthY = sy - 42 * Math.cos(rad(rot));
  const head = seg(t, 1250, 1380);
  const tail = seg(t, 1620, 1780);
  const ax = lerp(mouthX, px, tail);
  const ay = lerp(mouthY, yl - 4, tail);
  const bx = lerp(mouthX, px, head);
  const by = lerp(mouthY, yl - 4, head);
  const w0 = lerp(6, 3, tail);
  const w1 = lerp(6, 3, head);
  frame.stream = {
    attrs: { d: `M${f(ax - w0)},${f(ay)} L${f(ax + w0)},${f(ay)} L${f(bx + w1)},${f(by)} L${f(bx - w1)},${f(by)} Z` },
    style: { opacity: head > 0 && tail < 1 ? "1" : "0" },
  };
  const pouring = seg(t, 1250, 1350) * (1 - seg(t, 1650, 1800));
  for (let i = 0; i < SPECK_COUNT; i++) {
    const k = (t / 450 + i / SPECK_COUNT) % 1;
    const drift = ((i * 37) % 13) - 6;
    frame[`speck-${i}`] = {
      attrs: { cx: f(lerp(mouthX, px, k) + drift * k), cy: f(lerp(mouthY, yl, k)) },
      style: { opacity: op(pouring * (1 - k * 0.5)) },
    };
  }

  // Splash droplets when the powder lands and when the spoon goes in
  SPLASH_EVENTS.forEach((at, e) => {
    SPLASH_DIRECTIONS.forEach((dir, i) => {
      const k = seg(t, at, at + 420);
      const lift = 28 + (i % 2) * 14;
      frame[`drop-${e * SPLASH_DIRECTIONS.length + i}`] = {
        attrs: { cx: f(px + dir * 30 * k), cy: f(yl - lift * Math.sin(Math.PI * k)) },
        style: {
          opacity: op(k > 0 && k < 1 ? 1 - k * 0.4 : 0),
          fill: e === 0 ? POWDER : mix(MILK.surface, COCOA.surface, colour),
        },
      };
    });
  });

  // Spoon: dips in, stirs 2.5 turns with a slight sway, lifts out
  const spoonIn = outExpo(seg(t, 1950, 2200));
  const spoonOut = inOut(seg(t, 3150, 3400));
  const turn = inOut(seg(t, 2150, 3150)) * Math.PI * 2 * 2.5;
  const dipX = CX + Math.cos(turn) * rl * 0.42;
  const dipY = yl + Math.sin(turn) * ryl * 0.42;
  const lift = -150 * (1 - spoonIn) - 170 * spoonOut;
  frame.spoon = {
    attrs: { transform: `translate(${f(dipX)} ${f(dipY + lift)}) rotate(${f(Math.sin(turn) * 6)})` },
    style: { opacity: op(seg(t, 1950, 2000) * (1 - seg(t, 3330, 3400))) },
  };
  frame.spoonClip = { attrs: { height: f(Math.max(0, dipY)) } };

  // Reveal: a burst of rays, then "Every day." in the drink
  const burst = outBack(seg(t, 4450, 4850));
  frame.rays = { style: { opacity: op(seg(t, 4450, 4500)) } };
  for (let i = 0; i < RAY_COUNT; i++) {
    const a = (i / RAY_COUNT) * Math.PI * 2 + 0.2;
    const r0 = r + 14 + 6 * (1 - burst);
    const r1 = r0 + 22 * burst;
    frame[`ray-${i}`] = {
      attrs: {
        x1: f(CX + Math.cos(a) * r0), y1: f(cy + Math.sin(a) * r0 * sin),
        x2: f(CX + Math.cos(a) * r1), y2: f(cy + Math.sin(a) * r1 * sin),
      },
    };
  }
  const reveal = outBack(seg(t, 4550, RITUAL_TOTAL));
  const s = lerp(0.6, 1, reveal) * (zoom / TOP_ZOOM);
  frame.reveal = {
    attrs: { transform: `translate(${f(CX)} ${f(yl)}) scale(${s.toFixed(3)} ${(s * sin).toFixed(3)})` },
    style: { opacity: op(seg(t, 4550, 4750)) },
  };

  return frame;
}

export function applyFrame(parts: ReadonlyMap<string, SVGElement>, frame: Frame): void {
  for (const [key, state] of Object.entries(frame)) {
    const node = parts.get(key);
    if (!node) continue;
    if (state.attrs) {
      for (const [name, value] of Object.entries(state.attrs)) node.setAttribute(name, value);
    }
    if (state.style) {
      const { opacity, fill, strokeDashoffset, strokeWidth } = state.style;
      if (opacity !== undefined) node.style.opacity = opacity;
      if (fill !== undefined) node.style.fill = fill;
      if (strokeDashoffset !== undefined) node.style.strokeDashoffset = strokeDashoffset;
      if (strokeWidth !== undefined) node.style.strokeWidth = strokeWidth;
    }
  }
}
