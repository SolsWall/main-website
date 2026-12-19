"use client";

import { useCallback, useEffect, useState } from "react";
import { RedDot } from "@/components/ui";
import { SignatureField } from "@/components/signature/SignatureField";
import { compositions, type CompositionName } from "@/components/signature/presets";
import type { Stats } from "@/components/signature/renderer";

const names = Object.keys(compositions) as CompositionName[];

/** Review stage for the signature visual. Query: ?c=hero&t=12 (freeze at t) &level=0|1|2 &ui=0 &text=1 */
export function LabView() {
  const [composition, setComposition] = useState<CompositionName>("hero");
  const [freezeAt, setFreezeAt] = useState<number | undefined>();
  const [level, setLevel] = useState<0 | 1 | 2 | undefined>();
  const [ui, setUi] = useState(true);
  const [text, setText] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("c") as CompositionName | null;
    if (c && names.includes(c)) setComposition(c);
    if (q.has("t")) setFreezeAt(Number(q.get("t")));
    if (q.has("level")) setLevel(Number(q.get("level")) as 0 | 1 | 2);
    if (q.get("ui") === "0") setUi(false);
    if (q.get("text") === "1") setText(true);
  }, []);

  const onStats = useCallback((s: Stats) => setStats(s), []);

  return (
    <div className="container-x pt-2 pb-10">
      <div className="panel relative h-[max(38rem,calc(100svh-6.5rem))] lg:max-h-[58rem]">
        <SignatureField composition={composition} freezeAt={freezeAt} level={level} onStats={onStats} />
        {text && (
          <div className="pointer-events-none relative px-6 pt-16 sm:px-12 sm:pt-24 lg:px-16 lg:pt-28">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_65%_at_12%_40%,rgba(6,7,10,0.85),transparent_75%)]" />
            <p className="display text-[clamp(2.9rem,6vw,6.25rem)] text-fg">
              Technology
              <br />
              with <strong>character</strong>
              <RedDot />
            </p>
            <p className="mt-7 max-w-[30rem] text-[1.05rem] leading-relaxed text-fg-soft sm:text-[1.15rem]">
              We design, engineer and grow digital experiences for ambitious businesses.
            </p>
          </div>
        )}
      </div>

      {ui && (
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.8rem] text-muted">
          <label className="flex items-center gap-2">
            Composition
            <select className="field !h-9 !w-auto !py-0" value={composition} onChange={(e) => setComposition(e.target.value as CompositionName)}>
              {names.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2">
            Quality
            <select
              className="field !h-9 !w-auto !py-0"
              value={level ?? "auto"}
              onChange={(e) => setLevel(e.target.value === "auto" ? undefined : (Number(e.target.value) as 0 | 1 | 2))}
            >
              <option value="auto">auto</option>
              <option value="0">full</option>
              <option value="1">reduced</option>
              <option value="2">minimal</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={text} onChange={(e) => setText(e.target.checked)} /> Hero text overlay
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={freezeAt !== undefined} onChange={(e) => setFreezeAt(e.target.checked ? 12 : undefined)} /> Freeze
          </label>
          {stats && (
            <span className="font-display tabular-nums text-subtle">
              {stats.fps ? `${stats.fps.toFixed(0)} fps · ` : ""}
              {stats.instances.toLocaleString()} squares · {stats.width}×{stats.height}px @{stats.dpr}x · level {stats.level}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
