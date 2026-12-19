"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { compositions, type CompositionName } from "./presets";
import type { Stats } from "./renderer";

/**
 * The signature pixel-light surface. Decorative only (aria-hidden).
 *
 * - Nothing is created until the element comes within reach of the viewport, and
 *   the WebGL code itself is loaded on demand, so it never blocks the first render.
 * - The canvas fades in once its first frame is drawn.
 * - If WebGL is unavailable or the context is lost, `fallback` is shown instead.
 * - Reduced motion renders a single still frame.
 */
export function SignatureField({
  composition = "hero",
  className = "absolute inset-0",
  fallback = null,
  seed,
  freezeAt,
  level,
  onStats,
}: {
  composition?: CompositionName;
  className?: string;
  fallback?: ReactNode;
  seed?: number;
  freezeAt?: number;
  level?: 0 | 1 | 2;
  onStats?: (s: Stats) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const statsRef = useRef(onStats);
  useEffect(() => {
    statsRef.current = onStats;
  }, [onStats]);

  // start only when within ~one screen of the viewport
  useEffect(() => {
    const host = hostRef.current;
    if (!host || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(host);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!near || !canvas) return;
    let disposed = false;
    let renderer: { dispose: () => void } | null = null;
    setState("loading");

    import("./renderer").then(
      ({ createRenderer }) => {
        if (disposed) return;
        renderer = createRenderer(canvas, compositions[composition], {
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          seed,
          freezeAt,
          level,
          onStats: (s) => statsRef.current?.(s),
          onFirstFrame: () => !disposed && setState("ready"),
          onLost: () => !disposed && setState("failed"),
        });
        if (!renderer) setState("failed");
      },
      () => !disposed && setState("failed"),
    );

    return () => {
      disposed = true;
      renderer?.dispose();
    };
  }, [near, composition, seed, freezeAt, level]);

  return (
    <div ref={hostRef} aria-hidden="true" className={className}>
      {state === "failed" ? (
        fallback
      ) : (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ease-[var(--ease-out-soft)] ${
            state === "ready" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
