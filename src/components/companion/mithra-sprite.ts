import type { CompanionState } from "@/services/types";

/**
 * Mithra's original pixel companion, drawn live on a 40 × 40 grid.
 *
 * Mithra is a tiny lamp-sprite: a soft round body, stubby feet, a flame tuft
 * that leans with their mood, and a little spark on their chest. The sprite is
 * procedural (shapes rasterised to pixels each frame) so every pose stays sharp
 * at any display size and the eyes can follow the pointer.
 *
 * Painter's order matters: things further back are painted first, and each
 * shape's 1px outline trims whatever sits behind it.
 */

export const MITHRA_SPRITE_SIZE = 40;

export type MithraTone = "dark" | "light";

export interface MithraDrawOptions {
  state: CompanionState;
  tone: MithraTone;
  /** Milliseconds on an animation clock; pass 0 for a still frame. */
  time: number;
  /** Pointer offset in [-1, 1] relative to the canvas centre. */
  lookX?: number;
  lookY?: number;
  blink?: boolean;
  /** Whole-pixel lift from a greeting hop (0–3). */
  hopLift?: number;
  /** Forces the cheerful pose (hop / keyboard greeting). */
  cheer?: boolean;
  /** 1 = resting size. Values around 0.94–1.12 drive the breathing exercise. */
  breathScale?: number;
}

type RGBA = readonly [number, number, number, number];
type Mask = Uint8Array;

const N = MITHRA_SPRITE_SIZE;

/* Design tokens only: ink, paper, tertiary gray and the single orange accent. */
const INK: RGBA = [35, 35, 35, 255];
const PAPER: RGBA = [241, 238, 231, 255];
const ORANGE: RGBA = [255, 145, 0, 255];

let frame: ImageData | null = null;

function beginFrame(): ImageData {
  if (!frame) frame = new ImageData(N, N);
  frame.data.fill(0);
  return frame;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/* ------------------------------------------------------------------ */
/* Pixel helpers                                                       */
/* ------------------------------------------------------------------ */

function px(data: Uint8ClampedArray, x: number, y: number, color: RGBA): void {
  if (x < 0 || y < 0 || x >= N || y >= N) return;
  const i = (y * N + x) * 4;
  data[i] = color[0];
  data[i + 1] = color[1];
  data[i + 2] = color[2];
  data[i + 3] = color[3];
}

function rect(
  data: Uint8ClampedArray,
  x: number,
  y: number,
  width: number,
  height: number,
  color: RGBA,
): void {
  for (let yy = y; yy < y + height; yy += 1) {
    for (let xx = x; xx < x + width; xx += 1) {
      px(data, xx, yy, color);
    }
  }
}

function ellipse(cx: number, cy: number, rx: number, ry: number): Mask {
  const mask = new Uint8Array(N * N);
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const dx = (x + 0.5 - cx) / rx;
      const dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1) mask[y * N + x] = 1;
    }
  }
  return mask;
}

/** Squarer than an ellipse: gives the body a soft lantern/bun silhouette. */
function bun(cx: number, cy: number, rx: number, ry: number, power = 2.7): Mask {
  const mask = new Uint8Array(N * N);
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const dx = Math.abs(x + 0.5 - cx) / rx;
      const dy = Math.abs(y + 0.5 - cy) / ry;
      if (Math.pow(dx, power) + Math.pow(dy, power) <= 1) mask[y * N + x] = 1;
    }
  }
  return mask;
}

function union(...masks: Mask[]): Mask {
  const result = new Uint8Array(N * N);
  for (const mask of masks) {
    for (let i = 0; i < result.length; i += 1) {
      if (mask[i]) result[i] = 1;
    }
  }
  return result;
}

function intersect(a: Mask, b: Mask): Mask {
  const result = new Uint8Array(N * N);
  for (let i = 0; i < result.length; i += 1) {
    if (a[i] && b[i]) result[i] = 1;
  }
  return result;
}

/** Fills a mask, then wraps its outer edge in a 1px outline that trims layers behind it. */
function paint(
  data: Uint8ClampedArray,
  mask: Mask,
  fill: RGBA,
  outline: RGBA,
  outlineMask?: Mask,
): void {
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      if (mask[y * N + x]) px(data, x, y, fill);
    }
  }

  const edge = outlineMask ?? mask;
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      if (mask[y * N + x]) continue;
      const touching =
        (x > 0 && edge[y * N + x - 1]) ||
        (x < N - 1 && edge[y * N + x + 1]) ||
        (y > 0 && edge[(y - 1) * N + x]) ||
        (y < N - 1 && edge[(y + 1) * N + x]);
      if (touching) px(data, x, y, outline);
    }
  }
}

/* ------------------------------------------------------------------ */
/* The companion                                                       */
/* ------------------------------------------------------------------ */

export function drawMithra(ctx: CanvasRenderingContext2D, options: MithraDrawOptions): void {
  const {
    state,
    tone,
    time,
    lookX = 0,
    lookY = 0,
    blink = false,
    hopLift = 0,
    cheer = false,
    breathScale = 1,
  } = options;

  const image = beginFrame();
  const data = image.data;

  const dark = tone === "dark";
  const bodyColor: RGBA = dark ? INK : PAPER;
  const lineColor: RGBA = dark ? INK : PAPER;
  const featureColor: RGBA = dark ? PAPER : INK;
  const shadowColor: RGBA = dark ? [35, 35, 35, 56] : [241, 238, 231, 50];

  const excited = cheer || state === "happy";
  const thinking = !excited && state === "thinking";
  const listening = !excited && state === "listening";
  const breathing = !excited && state === "breathing";
  const calm = !excited && state === "calm";
  const idle = !excited && !thinking && !listening && !breathing && !calm;

  /* --- Breathing geometry ------------------------------------------ */
  const scale = breathing ? clamp(breathScale, 0.86, 1.2) : 1;
  const bodyRx = 11.2 * scale;
  const bodyRy = 9.9 * scale;

  /* --- Gentle idle lift, stepping one pixel at a time --------------- */
  let bobLift = 0;
  if (time > 0) {
    if (idle) bobLift = Math.sin(time / 620 + 0.5) > 0.45 ? 1 : 0;
    else if (listening) bobLift = Math.sin(time / 700) > 0.5 ? 1 : 0;
    else if (calm) bobLift = Math.sin(time / 1150) > 0.25 ? 1 : 0;
    else if (excited) bobLift = Math.floor(time / 170) % 2 === 0 ? 1 : 0;
  }
  const lift = excited ? Math.max(hopLift, bobLift) : bobLift;

  const cx = 20;
  const bodyCy = 35 - bodyRy - lift;
  const bodyTop = bodyCy - bodyRy;

  /* --- Ground shadow (checkerboard dither of the background) -------- */
  const shadowRx = 10.8 * Math.min(scale, 1.14) * (1 - 0.07 * lift);
  const shadowRy = 1.7 * (1 - 0.09 * lift);
  const shadow = ellipse(cx, 37.4, shadowRx, shadowRy);
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      if (shadow[y * N + x] && (x + y) % 2 === 0) px(data, x, y, shadowColor);
    }
  }

  /* --- Flame tuft (painted first so the head overlaps its root) ----- */
  let flameScale = 1;
  let flameDx = 0;
  if (thinking) {
    flameScale = 0.95;
    flameDx = -1.1;
  } else if (listening) {
    flameScale = 1.1;
    flameDx = 0.5;
  } else if (excited) {
    flameScale = 1.08;
    flameDx = 0.2;
  } else if (calm) {
    flameScale = 0.92;
  } else if (breathing) {
    flameScale = 0.86 + 0.12 * scale;
  }

  const flicker = thinking || breathing || time === 0 ? 0 : Math.floor(time / 260) % 2 === 0 ? 0.4 : -0.4;
  const fs = flameScale;
  const fx = cx + flameDx;
  const fy = bodyTop - 5.2 * fs;

  const flameOuter = union(
    ellipse(fx + 0.4, fy + 1.0 * fs, 3.0 * fs, 4.2 * fs),
    ellipse(fx + 1.4 + flicker * 0.7, fy - 2.0 * fs, 1.7 * fs - flicker * 0.2, 3.1 * fs),
    ellipse(fx - 1.7, fy + 0.3 * fs, 1.4 * fs, 2.3 * fs),
  );
  const flameCore = intersect(
    union(
      ellipse(fx + 0.5, fy + 2.0 * fs, 1.3 * fs, 2.1 * fs),
      ellipse(fx + 1.0, fy + 0.5 * fs, 0.7 * fs, 1.3 * fs),
    ),
    flameOuter,
  );

  paint(data, flameOuter, bodyColor, lineColor);
  for (let i = 0; i < flameCore.length; i += 1) {
    if (flameCore[i]) px(data, i % N, Math.floor(i / N), ORANGE);
  }

  /* --- Feet, tucked under the body ---------------------------------- */
  const footOff = 4.9 * Math.sqrt(scale);
  const footRx = 3.2 * (0.92 + 0.08 * scale);
  const feet = union(
    ellipse(cx - footOff, 35.8 - lift, footRx, 2.0),
    ellipse(cx + footOff, 35.8 - lift, footRx, 2.0),
  );
  paint(data, feet, bodyColor, lineColor);

  /* --- Arms behind the body (resting pose) -------------------------- */
  const armOff = listening ? 12.3 * scale : calm || breathing ? 11.5 * scale : 11.9 * scale;
  const armY = bodyCy + (listening ? 1.2 : calm || breathing ? 2.1 : 1.6);
  const restArm = (side: -1 | 1) =>
    ellipse(cx + side * armOff, armY, 2.7, 2.05);

  if (!excited) {
    const backLeft = restArm(-1);
    if (thinking) {
      paint(data, backLeft, bodyColor, lineColor);
    } else {
      paint(data, union(backLeft, restArm(1)), bodyColor, lineColor);
    }
  }

  /* --- Body ---------------------------------------------------------- */
  paint(data, bun(cx, bodyCy, bodyRx, bodyRy), bodyColor, lineColor);

  /* --- Raised paws (cheering, or a thinking hand on the right) --------
     Kept one transparent column away from the body outline so they read as
     little hands rather than ears, on both ink and paper tones. */
  const raisedPaw = (side: -1 | 1) =>
    union(
      ellipse(cx + side * 15.7, bodyCy - 2.4, 1.9, 2.7),
      ellipse(cx + side * 15.2, bodyCy + 0.4, 1.7, 1.7),
    );

  if (excited) {
    paint(data, union(raisedPaw(-1), raisedPaw(1)), bodyColor, lineColor);
  } else if (thinking) {
    paint(data, raisedPaw(1), bodyColor, lineColor);
  }

  /* --- Face ---------------------------------------------------------- */
  const eyeY = Math.round(bodyCy - 2.4 * scale);
  const eyeGap = 4.9 * scale;
  const eyePositions = [Math.round(cx - eyeGap), Math.round(cx + eyeGap)] as const;

  let lookDx = 0;
  let lookDy = 0;
  if (listening || idle || calm) {
    lookDx = Math.abs(lookX) > 0.35 ? Math.sign(lookX) : 0;
    lookDy = calm ? 0 : Math.abs(lookY) > 0.35 ? Math.sign(lookY) : 0;
  } else if (thinking) {
    lookDx = 1;
    lookDy = -1;
  }

  const glintOn =
    !thinking && !blink && !calm && !breathing && Math.floor(time / 1400) % 4 !== 3;

  for (const ex of eyePositions) {
    if (excited) {
      // Happy arcs: ^ ^
      px(data, ex - 2, eyeY + 1, featureColor);
      px(data, ex - 1, eyeY, featureColor);
      px(data, ex, eyeY - 1, featureColor);
      px(data, ex + 1, eyeY, featureColor);
      px(data, ex + 2, eyeY + 1, featureColor);
    } else if (breathing) {
      // Soft closed eyes: shallow downward arcs.
      px(data, ex - 2, eyeY, featureColor);
      px(data, ex - 1, eyeY + 1, featureColor);
      px(data, ex, eyeY + 1, featureColor);
      px(data, ex + 1, eyeY + 1, featureColor);
      px(data, ex + 2, eyeY, featureColor);
    } else if (blink) {
      rect(data, ex - 1 + lookDx, eyeY + 1, 3, 1, featureColor);
    } else if (calm) {
      rect(data, ex - 1 + lookDx, eyeY, 3, 2, featureColor);
    } else {
      const height = listening ? 5 : 4;
      const top = eyeY - 2 + lookDy;
      rect(data, ex - 1 + lookDx, top, 3, height, featureColor);
      if (glintOn) px(data, ex - 1 + lookDx, top, ORANGE);
    }
  }

  /* --- Cheeks -------------------------------------------------------- */
  if (!thinking && !breathing) {
    const cheekY = Math.round(bodyCy + 2.3 * scale);
    const cheekGap = 7.7 * scale;
    rect(data, Math.round(cx - cheekGap) - 1, cheekY, 2, 1, ORANGE);
    rect(data, Math.round(cx + cheekGap), cheekY, 2, 1, ORANGE);
  }

  /* --- Mouth --------------------------------------------------------- */
  const mx = cx;
  const my = Math.round(bodyCy + 3.2 * scale);

  if (excited) {
    rect(data, mx - 1, my - 1, 3, 1, featureColor);
    rect(data, mx - 2, my, 5, 1, featureColor);
    rect(data, mx - 1, my + 1, 3, 1, featureColor);
  } else if (thinking) {
    rect(data, mx + 1, my, 2, 1, featureColor);
  } else if (listening) {
    rect(data, mx - 1, my - 1, 2, 2, featureColor);
  } else if (breathing) {
    rect(data, mx - 1, my, 3, 1, featureColor);
  } else if (calm) {
    rect(data, mx - 1, my, 3, 1, featureColor);
    px(data, mx - 2, my - 1, featureColor);
    px(data, mx + 2, my - 1, featureColor);
  } else {
    // Soft resting smile.
    rect(data, mx - 1, my, 3, 1, featureColor);
    px(data, mx - 2, my - 1, featureColor);
    px(data, mx + 2, my - 1, featureColor);
  }

  /* --- Chest spark (pinned below the mouth so poses never collide) --- */
  const sx = cx;
  const sy = my + 4;
  px(data, sx, sy - 1, featureColor);
  px(data, sx - 1, sy, featureColor);
  px(data, sx + 1, sy, featureColor);
  px(data, sx, sy + 1, featureColor);
  px(data, sx, sy, ORANGE);
  if (listening) {
    px(data, sx - 1, sy - 1, ORANGE);
    px(data, sx + 1, sy - 1, ORANGE);
    px(data, sx - 1, sy + 1, ORANGE);
    px(data, sx + 1, sy + 1, ORANGE);
  }

  /* --- Ambient pixels: thoughts, listening and cheering sparkles ----- */
  const addSparkle = (x: number, y: number, big: boolean) => {
    if (!big) {
      px(data, x, y, ORANGE);
      return;
    }
    px(data, x, y - 1, featureColor);
    px(data, x - 1, y, featureColor);
    px(data, x + 1, y, featureColor);
    px(data, x, y + 1, featureColor);
    px(data, x, y, ORANGE);
  };

  if (thinking) {
    const activeDot = time === 0 ? 2 : Math.floor(time / 360) % 3;
    const dots = [
      [31, 8],
      [34, 5],
      [37, 2],
    ] as const;
    dots.forEach(([x, y], index) => {
      if (index === activeDot) rect(data, x - 1, y - 1, 3, 3, ORANGE);
      else rect(data, x, y, 2, 2, bodyColor);
    });
  } else if (listening) {
    const phase = time === 0 ? 0 : Math.floor(time / 340) % 2;
    addSparkle(5, 7, phase === 0);
    addSparkle(35, 17, phase === 1);
  } else if (excited) {
    const phase = time === 0 ? 0 : Math.floor(time / 160) % 2;
    addSparkle(5, 8, phase === 0);
    addSparkle(35, 8, phase === 1);
    px(data, 8, 15, ORANGE);
    px(data, 32, 15, ORANGE);
  }

  ctx.clearRect(0, 0, N, N);
  ctx.putImageData(image, 0, 0);
}
