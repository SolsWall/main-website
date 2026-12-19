"use client";

import { useEffect, useRef } from "react";

/**
 * Halftone pixel-grid light forms, drawn on canvas.
 *
 * Each variant is a scalar field: for every grid cell it returns a brightness
 * (0–1), a colour position on the blue→white ramp and an optional red tint.
 * Cells are drawn as small squares whose size and opacity follow brightness,
 * over a soft glow layer rendered once per resize.
 *
 * The composition is drawn once per size. When `animate` is set, the brightest
 * cells are also drawn to a second canvas whose opacity "breathes" via a CSS
 * animation: compositor-only, no per-frame JavaScript, paused off-screen and
 * disabled for reduced motion.
 */

export type PixelVariant = "arc" | "horizon" | "ribbon" | "beam" | "drift";

type Props = {
  variant: PixelVariant;
  className?: string;
  /** Grid pitch in CSS pixels. */
  cell?: number;
  /** Overall brightness multiplier. */
  intensity?: number;
  animate?: boolean;
};

type Sample = { b: number; c: number; red: number };
type Ctx = { W: number; H: number };
type Glow = { draw: (g: CanvasRenderingContext2D, k: Ctx) => void };

const BLUE: [number, number, number] = [46, 108, 255];
const ICE: [number, number, number] = [150, 192, 255];
const WHITE: [number, number, number] = [240, 246, 255];
const RED: [number, number, number] = [235, 38, 62];
const RED_SOFT: [number, number, number] = [255, 120, 130];

const STEPS = 18;

function mix(a: number[], b: number[], t: number) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
}

/** Palette: STEPS blue→white entries, then STEPS red entries. */
const PALETTE: string[] = (() => {
  const out: string[] = [];
  for (let i = 0; i < STEPS; i++) {
    const t = i / (STEPS - 1);
    const rgb = t < 0.55 ? mix(BLUE, ICE, t / 0.55) : mix(ICE, WHITE, (t - 0.55) / 0.45);
    out.push(`rgb(${rgb.join(",")})`);
  }
  for (let i = 0; i < STEPS; i++) {
    const rgb = mix(RED, RED_SOFT, i / (STEPS - 1));
    out.push(`rgb(${rgb.join(",")})`);
  }
  return out;
})();

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const gauss = (d: number, w: number) => Math.exp(-(d * d) / (2 * w * w));
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** Geometry for each composition, recomputed on resize. */
function geometry(variant: PixelVariant, { W, H }: Ctx) {
  const portrait = H > W * 0.95;
  switch (variant) {
    case "arc": {
      // A sphere sitting off the right edge; its left limb is the light form.
      // Landscape: a C-shaped limb, brightest beside the headline at ~(0.71W, 0.29H),
      // reaching furthest left (~0.57W) low in the frame.
      const R = portrait ? W * 0.85 : W * 0.55;
      const cx = portrait ? W * 1.1 : W * 1.2;
      const cy = portrait ? H * 1.2 : H * 0.78;
      // Horizon: a flatter arc low in the frame with a crimson core.
      const R2 = portrait ? W * 2.2 : W * 1.15;
      const hx = portrait ? W * 0.5 : W * 0.78;
      const hy = H + R2 - H * (portrait ? 0.2 : 0.1);
      // Angle (radians) where the limb is brightest.
      const peak = portrait ? -2.1 : -2.4;
      return { R, cx, cy, R2, hx, hy, peak };
    }
    case "horizon": {
      const R = W * 1.35;
      return { R, cx: W * 0.7, cy: H + R - H * 0.24 };
    }
    default:
      return {};
  }
}

function sampler(variant: PixelVariant, k: Ctx): { sample: (x: number, y: number) => Sample; glow: Glow } {
  const { W, H } = k;
  const g = geometry(variant, k) as Record<string, number>;

  if (variant === "arc") {
    const { R, cx, cy, R2, hx, hy, peak } = g;
    const rim = Math.max(7, Math.min(W, H) * 0.02);
    const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
    // Angle along the horizon where it is crimson (around x ≈ 0.55W).
    const redAt = -Math.PI / 2 - (hx - W * 0.55) / R2;
    return {
      sample(x, y) {
        const d = Math.hypot(x - cx, y - cy);
        const da = wrap(Math.atan2(y - cy, x - cx) - peak);
        const shoulder = 0.16 + 0.84 * gauss(da, 0.42);
        const inside = d < R ? smooth(R * 0.7, R, d) * 0.24 : 0;
        const edge = gauss(d - R, rim) + gauss(d - R, rim * 3) * 0.22;
        let b = edge * shoulder + inside * (0.35 + 0.65 * shoulder);
        let c = clamp(0.28 + edge * shoulder);
        let red = 0;

        const u = x / W;
        const d2 = Math.hypot(x - hx, y - hy);
        const hEdge = gauss(d2 - R2, rim * 0.55) + gauss(d2 - R2, rim * 2) * 0.16;
        const hb = hEdge * smooth(0.22, 0.5, u) * (1 - smooth(0.96, 1.12, u)) * 0.95;
        if (hb > b * 0.7) {
          red = gauss(u - 0.55, 0.085);
          c = clamp(0.45 + hb * 0.6);
        }
        b = Math.max(b, hb);
        return { b, c, red };
      },
      glow: {
        draw(ctx) {
          const m = Math.min(W, H);
          glowArc(ctx, cx, cy, R, m * 0.11, [45, 110, 255, 0.38], peak - 0.9, peak + 0.9);
          glowArc(ctx, cx, cy, R, m * 0.03, [200, 222, 255, 0.3], peak - 0.5, peak + 0.5);
          glowArc(ctx, hx, hy, R2, m * 0.06, [230, 38, 62, 0.6], redAt - 0.18, redAt + 0.14);
          glowArc(ctx, hx, hy, R2, m * 0.05, [120, 170, 255, 0.5], redAt + 0.14, redAt + 0.5);
        },
      },
    };
  }

  if (variant === "horizon") {
    const { R, cx, cy } = g;
    const rim = Math.max(8, H * 0.03);
    return {
      sample(x, y) {
        const d = Math.hypot(x - cx, y - cy);
        const edge = gauss(d - R, rim) + gauss(d - R, rim * 3) * 0.3;
        const inside = d < R ? smooth(R - H * 0.5, R, d) * 0.28 : 0;
        const fade = smooth(0.3, 0.75, x / W);
        const b = (edge + inside) * fade;
        const red = gauss(x / W - 0.6, 0.08) * 0.8 * (edge > 0.3 ? 1 : 0);
        return { b, c: clamp(0.4 + edge * 0.7), red };
      },
      glow: {
        draw(ctx) {
          glowArc(ctx, cx, cy, R, H * 0.12, [58, 120, 255, 0.45], -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.6);
          glowArc(ctx, cx, cy, R, H * 0.07, [225, 35, 62, 0.35], -Math.PI / 2 - 0.25, -Math.PI / 2 - 0.02);
        },
      },
    };
  }

  if (variant === "ribbon") {
    // A folded ribbon of light crossing the frame, crimson on its underside.
    const curve = (u: number) => 0.86 - 0.72 * u + 0.13 * Math.sin(u * Math.PI * 2.1 + 0.4);
    return {
      sample(x, y) {
        const u = x / W;
        const v = y / H;
        const cv = curve(u);
        const twist = Math.abs(Math.sin(u * Math.PI * 1.15 + 0.5));
        const width = 0.012 + 0.07 * twist;
        const dv = v - cv;
        const top = gauss(dv, width * 0.45) + gauss(dv + width, width * 0.25) * 0.8;
        const under = dv > 0 && dv < width * 3.2 ? (1 - dv / (width * 3.2)) * (1 - twist) * 0.95 : 0;
        const fade = smooth(-0.05, 0.2, u) * (1 - smooth(0.92, 1.02, u));
        const b = Math.max(top, under) * fade;
        const red = under > top && u < 0.6 ? 0.9 : 0;
        return { b, c: clamp(0.55 + top * 0.5), red };
      },
      glow: {
        draw(ctx) {
          const pts: [number, number][] = [];
          for (let i = 0; i <= 40; i++) pts.push([(i / 40) * W, curve(i / 40) * H]);
          glowPath(ctx, pts, Math.min(W, H) * 0.14, [70, 130, 255, 0.4]);
        },
      },
    };
  }

  if (variant === "beam") {
    // A diagonal shaft of light entering from the right edge.
    const ax = W * 0.6,
      ay = H * 1.15,
      bx = W * 1.05,
      by = -H * 0.1;
    const lx = bx - ax,
      ly = by - ay;
    const len = Math.hypot(lx, ly);
    return {
      sample(x, y) {
        const t = ((x - ax) * lx + (y - ay) * ly) / (len * len);
        const px = ax + lx * t,
          py = ay + ly * t;
        const d = Math.hypot(x - px, y - py) / Math.min(W, H);
        const along = smooth(0.15, 0.75, t);
        const b = (gauss(d, 0.11) * 0.9 + gauss(d, 0.03) * 0.4) * along * smooth(0.35, 0.8, x / W);
        return { b, c: clamp(0.3 + b * 0.8), red: 0 };
      },
      glow: {
        draw(ctx) {
          glowPath(
            ctx,
            [
              [ax + lx * 0.4, ay + ly * 0.4],
              [bx, by],
            ],
            Math.min(W, H) * 0.3,
            [58, 120, 255, 0.35],
          );
        },
      },
    };
  }

  // drift: quiet dotted field gathering toward the right edge.
  return {
    sample(x, y) {
      const u = x / W;
      const v = y / H;
      const wave = 0.5 + 0.5 * Math.sin(v * Math.PI * 1.4 + u * 3.2);
      const b = smooth(0.45, 1.05, u) * (0.35 + 0.45 * wave) * 0.85;
      return { b, c: clamp(0.25 + b * 0.6), red: 0 };
    },
    glow: {
      draw(ctx) {
        const grd = ctx.createRadialGradient(W * 1.02, H * 0.5, 0, W * 1.02, H * 0.5, Math.max(W * 0.4, H));
        grd.addColorStop(0, "rgba(58,120,255,0.22)");
        grd.addColorStop(1, "rgba(58,120,255,0)");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      },
    },
  };
}

type RGBA = [number, number, number, number];

/**
 * Soft glow along a polyline, built from overlapping radial gradients.
 * (Shadow-based glows are skipped by some browsers for off-canvas shapes.)
 */
function glowPath(ctx: CanvasRenderingContext2D, pts: [number, number][], radius: number, [r, g, b, a]: RGBA) {
  if (pts.length < 2 || radius <= 0) return;
  const step = radius * 0.35;
  const peak = a / 2.5; // overlapping blobs add up
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const blob = (x: number, y: number) => {
    const grd = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grd.addColorStop(0, `rgba(${r},${g},${b},${peak})`);
    grd.addColorStop(0.35, `rgba(${r},${g},${b},${peak * 0.45})`);
    grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grd;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  };
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    let t = carry;
    while (t <= len) {
      blob(x0 + ((x1 - x0) * t) / len, y0 + ((y1 - y0) * t) / len);
      t += step;
    }
    carry = t - len;
  }
  ctx.restore();
}

function glowArc(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, radius: number, color: RGBA, a0: number, a1: number) {
  const n = 48;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  glowPath(ctx, pts, radius, color);
}

export function PixelField({ variant, className, cell = 7, intensity = 1, animate = false }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLCanvasElement>(null);
  const glintRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = baseRef.current;
    if (!wrap || !canvas) return;
    let lastSize = "";

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(1, Math.round(rect.width));
      const H = Math.max(1, Math.round(rect.height));
      const size = `${W}x${H}`;
      if (size === lastSize) return;
      lastSize = size;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const glint = glintRef.current;
      const layers = glint ? [canvas, glint] : [canvas];
      for (const c of layers) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }
      const ctx = canvas.getContext("2d");
      const gctx = glint?.getContext("2d") ?? null;
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      const k = { W, H };
      const { sample, glow } = sampler(variant, k);
      glow.draw(ctx, k);

      // Group cells by colour so fillStyle changes rarely. Bright cells also go
      // to the glint layer, whose opacity is animated in CSS.
      const groups: number[][] = PALETTE.map(() => []);
      const bright: number[] = [];
      const cols = Math.ceil(W / cell);
      const rows = Math.ceil(H / cell);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const s = sample(i * cell + cell / 2, j * cell + cell / 2);
          const n = hash(i, j);
          const b = clamp(s.b * intensity * (0.72 + 0.4 * n));
          // Dither: low-brightness cells survive only sometimes.
          if (b < 0.04 || (b < 0.18 && n > b * 5.5)) continue;
          const idx =
            s.red > 0.25
              ? STEPS + Math.round(clamp(1 - s.red + b * 0.3) * (STEPS - 1))
              : Math.round(clamp(s.c) * (STEPS - 1));
          groups[idx].push(i * cell, j * cell, b);
          if (gctx && b > 0.42 && n > 0.25) bright.push(i * cell, j * cell, b, s.red > 0.25 ? 1 : 0);
        }
      }
      groups.forEach((g, idx) => {
        if (!g.length) return;
        ctx.fillStyle = PALETTE[idx];
        for (let n = 0; n < g.length; n += 3) {
          const b = g[n + 2];
          const sz = Math.max(1, cell * (0.22 + 0.5 * b));
          const off = (cell - sz) / 2;
          ctx.globalAlpha = Math.min(1, 0.12 + b);
          ctx.fillRect(g[n] + off, g[n + 1] + off, sz, sz);
        }
      });
      ctx.globalAlpha = 1;

      if (gctx) {
        for (let n = 0; n < bright.length; n += 4) {
          const b = bright[n + 2];
          const sz = Math.max(1, cell * 0.78);
          const off = (cell - sz) / 2;
          gctx.fillStyle = bright[n + 3] ? "rgb(255,140,150)" : "rgb(236,244,255)";
          gctx.globalAlpha = Math.min(1, (b - 0.42) * 1.7);
          gctx.fillRect(bright[n] + off, bright[n + 1] + off, sz, sz);
        }
        gctx.globalAlpha = 1;
      }
    };

    build();

    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 150);
    });
    ro.observe(canvas);

    // Pause the CSS glint animation while off-screen.
    const io = new IntersectionObserver(([e]) => wrap.toggleAttribute("data-visible", e.isIntersecting));
    io.observe(wrap);

    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
    };
  }, [variant, cell, intensity, animate]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={className ?? "absolute inset-0"}>
      <canvas ref={baseRef} className="absolute inset-0 h-full w-full" />
      {animate && <canvas ref={glintRef} className="pixel-glint absolute inset-0 h-full w-full" />}
    </div>
  );
}
