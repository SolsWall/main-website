import { FRAG, VERT } from "./shaders";
import type { Composition, Layer } from "./presets";

export type Stats = { fps: number; instances: number; dpr: number; level: number; width: number; height: number };

export type RendererOptions = {
  reducedMotion: boolean;
  /** Render a single still frame at this time (seconds) instead of animating. */
  freezeAt?: number;
  /** Force a quality level: 0 = full, 1 = reduced, 2 = minimal. Otherwise chosen automatically. */
  level?: 0 | 1 | 2;
  /** Shifts every phase, so the same composition takes a different shape per placement. */
  seed?: number;
  onStats?: (s: Stats) => void;
  onFirstFrame?: () => void;
  onLost?: () => void;
};

export type Renderer = { dispose: () => void };

const FOV = (30 * Math.PI) / 180;
const DIST = 1 / Math.tan(FOV / 2); // camera distance at which the visible height at z = 0 is 2

/* quality ladder: device-pixel-ratio cap, instance budget, share of full density, glow stride (0 = no glow) */
const LEVELS = [
  { dpr: 2, budget: 90000, density: 1, glow: 2 },
  { dpr: 1.5, budget: 45000, density: 0.6, glow: 3 },
  { dpr: 1, budget: 22000, density: 0.35, glow: 0 },
] as const;

/* ───────── tiny column-major matrix helpers ───────── */
type M4 = Float32Array;
const mul = (a: M4, b: M4) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    o[c * 4 + r] = s;
  }
  return o;
};
const perspective = (fovy: number, aspect: number, near: number, far: number) => {
  const f = 1 / Math.tan(fovy / 2);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
};
const rotX = (a: number) => {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
};
const rotY = (a: number) => {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
};
const translateZ = (z: number) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, z, 1]);
const rotZ4 = (a: number) => {
  const c = Math.cos(a), s = Math.sin(a);
  return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
};
const euler3 = ([x, y, z]: [number, number, number]) => {
  const m = mul(mul(rotZ4(z), rotY(y)), rotX(x));
  return new Float32Array([m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]]);
};

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("[signature] shader:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

const UNIFORMS = [
  "uProj", "uView", "uCam", "uDist", "uRes", "uTime", "uGrid", "uStep", "uPx", "uGlow", "uRot", "uOffset", "uScale",
  "uArc", "uTwist", "uWaveA", "uWaveB", "uBend", "uLight", "uRed", "uTone", "uPointer",
] as const;

export function createRenderer(canvas: HTMLCanvasElement, comp: Composition, opts: RendererOptions): Renderer | null {
  const gl = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    premultipliedAlpha: true,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[signature] link:", gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  const U = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(prog, n)])) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

  const vao = gl.createVertexArray();
  const buf = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const weak = (navigator.hardwareConcurrency ?? 8) <= 4 || ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
  let level: number = opts.level ?? (coarse || weak ? 1 : 0);
  const autoLevel = opts.level === undefined;
  const usePointer = !coarse && !opts.reducedMotion && opts.freezeAt === undefined;

  type Prepared = { layer: Layer; cols: number; rows: number; rot: Float32Array; offset: [number, number, number]; px: number };
  let prepared: Prepared[] = [];
  let cssW = 0, cssH = 0, dpr = 1, aspect = 1, instances = 0;

  function layout() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(1, Math.round(rect.width));
    cssH = Math.max(1, Math.round(rect.height));
    const L = LEVELS[level];
    dpr = Math.min(window.devicePixelRatio || 1, L.dpr);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    aspect = cssW / cssH;

    const layers = comp.layers(aspect);
    const pxPerWorld = cssH / 2;
    // squares per layer from the target pitch, then scaled down to fit the budget
    let want = layers.map((l) => {
      const len = Math.abs(l.arc[2] - l.arc[1]) * l.arc[0] * l.scale * pxPerWorld;
      const wid = l.arc[3] * l.scale * pxPerWorld;
      return { cols: Math.max(8, len / l.pitch), rows: Math.max(4, wid / l.pitch) };
    });
    const total = want.reduce((s, w) => s + w.cols * w.rows, 0);
    const k = Math.sqrt(Math.min(1, L.budget / total) * L.density);
    want = want.map((w) => ({ cols: Math.round(w.cols * k), rows: Math.round(w.rows * k) }));
    instances = want.reduce((s, w) => s + w.cols * w.rows, 0);

    prepared = layers.map((l, i) => ({
      layer: l,
      cols: want[i].cols,
      rows: want[i].rows,
      rot: euler3(l.rot),
      offset: [l.anchor[0] * aspect, l.anchor[1], l.anchor[2]],
      px: (l.pitch / k) * 0.62 * dpr,
    }));
  }

  /* pointer, smoothed so the surface follows slowly rather than chasing */
  const target = { x: 0, y: 0, a: 0 };
  const ptr = { x: 0, y: 0, a: 0 };
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    target.x = Math.max(-1.2, Math.min(1.2, ((e.clientX - r.left) / r.width) * 2 - 1));
    target.y = Math.max(-1.2, Math.min(1.2, -(((e.clientY - r.top) / r.height) * 2 - 1)));
    target.a = 1;
  };
  const onLeave = () => (target.a = 0);
  if (usePointer) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
  }

  function draw(time: number) {
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.enable(gl!.BLEND);
    gl!.blendFunc(gl!.ONE, gl!.ONE);
    gl!.useProgram(prog);
    gl!.bindVertexArray(vao);

    const cam = comp.camera;
    const yaw = cam.drift * Math.sin(time * 0.05) + ptr.x * ptr.a * cam.pointer;
    const pitch = cam.drift * 0.6 * Math.sin(time * 0.037 + 1.3) - ptr.y * ptr.a * cam.pointer * 0.6;
    const view = mul(mul(translateZ(-DIST), rotX(pitch)), rotY(yaw));
    // camera position = inverse rotation applied to (0, 0, DIST)
    const cy = Math.cos(-yaw), sy = Math.sin(-yaw), cp = Math.cos(-pitch), sp = Math.sin(-pitch);
    const camPos = [DIST * cp * sy, -DIST * sp, DIST * cp * cy];

    gl!.uniformMatrix4fv(U.uProj, false, perspective(FOV, aspect, 0.1, 40));
    gl!.uniformMatrix4fv(U.uView, false, view);
    gl!.uniform3f(U.uCam, camPos[0], camPos[1], camPos[2]);
    gl!.uniform1f(U.uDist, DIST);
    gl!.uniform2f(U.uRes, canvas.width, canvas.height);
    gl!.uniform1f(U.uTime, time);
    gl!.uniform3f(U.uPointer, ptr.x * aspect, ptr.y, ptr.a);

    const glowStep = LEVELS[level].glow;
    for (const p of prepared) {
      const l = p.layer;
      gl!.uniformMatrix3fv(U.uRot, false, p.rot);
      gl!.uniform3f(U.uOffset, p.offset[0], p.offset[1], p.offset[2]);
      gl!.uniform1f(U.uScale, l.scale);
      gl!.uniform4fv(U.uArc, l.arc);
      gl!.uniform4fv(U.uTwist, l.twist);
      gl!.uniform4fv(U.uWaveA, l.waveA);
      gl!.uniform4fv(U.uWaveB, l.waveB);
      gl!.uniform4fv(U.uBend, l.bend);
      gl!.uniform4fv(U.uLight, l.light);
      gl!.uniform4fv(U.uRed, l.red);
      gl!.uniform4f(U.uTone, l.tone[0], l.tone[1], l.tone[2] + (opts.seed ?? 0), l.tone[3]);
      gl!.uniform2i(U.uGrid, p.cols, p.rows);
      gl!.uniform1f(U.uPx, p.px);

      if (glowStep) {
        gl!.uniform1i(U.uStep, glowStep);
        gl!.uniform1f(U.uGlow, 1);
        gl!.drawArraysInstanced(gl!.TRIANGLE_STRIP, 0, 4, Math.ceil(p.cols / glowStep) * Math.ceil(p.rows / glowStep));
      }
      gl!.uniform1i(U.uStep, 1);
      gl!.uniform1f(U.uGlow, 0);
      gl!.drawArraysInstanced(gl!.TRIANGLE_STRIP, 0, 4, p.cols * p.rows);
    }
    gl!.bindVertexArray(null);
  }

  /* ───────── loop: runs only while on screen, visible and motion is allowed ───────── */
  // still = one frame only: reduced motion, a frozen review frame, or a device too slow even at the lowest level
  let still = opts.reducedMotion || opts.freezeAt !== undefined;
  let clock = opts.freezeAt ?? 12; // 12s in is a well-composed moment for every composition
  let raf = 0, last = 0, onScreen = true, firstDone = false, disposed = false;
  let statStart = 0, statFrames = 0, slowWindows = 0;

  function frame(now: number) {
    raf = 0;
    if (disposed) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    clock += dt;
    const s = 1 - Math.exp(-dt * 2.2);
    ptr.x += (target.x - ptr.x) * s;
    ptr.y += (target.y - ptr.y) * s;
    ptr.a += (target.a - ptr.a) * s;
    draw(clock);
    if (!firstDone) { firstDone = true; opts.onFirstFrame?.(); }

    // frame rate from real elapsed time; step down when consistently below ~40fps
    if (!statStart) statStart = now;
    statFrames++;
    const elapsed = (now - statStart) / 1000;
    if (elapsed >= 1) {
      const fps = statFrames / elapsed;
      statStart = now;
      statFrames = 0;
      if (autoLevel) {
        slowWindows = fps < 40 ? slowWindows + 1 : 0;
        if (slowWindows >= 2) {
          slowWindows = 0;
          if (level < 2) {
            level++;
            layout();
          } else {
            still = true; // lightest fallback: hold a single still frame
            renderStill();
            return;
          }
        }
      }
      opts.onStats?.({ fps, instances, dpr, level, width: canvas.width, height: canvas.height });
    }
    schedule();
  }
  function schedule() {
    if (!raf && !still && onScreen && !document.hidden && !disposed) raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    statStart = 0;
    statFrames = 0;
  }
  function renderStill() {
    draw(clock);
    if (!firstDone) { firstDone = true; opts.onFirstFrame?.(); }
    opts.onStats?.({ fps: 0, instances, dpr, level, width: canvas.width, height: canvas.height });
  }

  let resizeTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      layout();
      if (still) renderStill();
    }, firstDone ? 120 : 0);
  });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen) schedule();
    else stop();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden ? stop() : schedule());
  document.addEventListener("visibilitychange", onVis);
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    opts.onLost?.();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  layout();
  if (still) renderStill();
  else schedule();

  return {
    dispose() {
      disposed = true;
      stop();
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      if (usePointer) {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      }
      gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
