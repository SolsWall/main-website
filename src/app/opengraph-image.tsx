import { ImageResponse } from "next/og";

export const alt = "Solswall: Technology with character.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Pixel-arc composition matching the site hero, rendered as squares. */
function pixels() {
  const out: { x: number; y: number; s: number; o: number; c: string }[] = [];
  const cell = 12;
  const cx = 1330,
    cy = 1000,
    R = 700;
  for (let y = 0; y < 630; y += cell) {
    for (let x = 700; x < 1200; x += cell) {
      const d = Math.hypot(x - cx, y - cy);
      const edge = Math.exp(-((d - R) ** 2) / (2 * 22 ** 2)) + 0.35 * Math.exp(-((d - R) ** 2) / (2 * 70 ** 2));
      const inside = d < R ? Math.max(0, 1 - (R - d) / 320) * 0.35 : 0;
      const b = Math.min(1, edge + inside);
      const n = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      if (b < 0.06 || (b < 0.2 && n > b * 5)) continue;
      const c = b > 0.7 ? "#eef4ff" : b > 0.35 ? "#96c0ff" : "#3a78ff";
      out.push({ x, y, s: Math.max(2, Math.round(cell * (0.25 + 0.5 * b))), o: Math.min(1, 0.15 + b), c });
    }
  }
  return out;
}

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#030405", position: "relative", color: "#eef2f8" }}>
        {pixels().map((p, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x + (12 - p.s) / 2,
              top: p.y + (12 - p.s) / 2,
              width: p.s,
              height: p.s,
              background: p.c,
              opacity: p.o,
            }}
          />
        ))}
        <div style={{ position: "absolute", left: 80, top: 72, display: "flex", alignItems: "flex-end", fontSize: 30, letterSpacing: 7, fontWeight: 600 }}>
          SOLSWALL
          <div style={{ width: 10, height: 10, background: "#e3263e", marginBottom: 6, marginLeft: -3 }} />
        </div>
        <div style={{ position: "absolute", left: 76, top: 250, display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>
          <div style={{ display: "flex" }}>Technology</div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            with character
            <div style={{ width: 16, height: 16, background: "#e3263e", marginLeft: 6, marginBottom: 14 }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 80, bottom: 70, fontSize: 26, color: "#9aa3b2", display: "flex" }}>
          Design · Engineering · Growth
        </div>
      </div>
    ),
    size,
  );
}
