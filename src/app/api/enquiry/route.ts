import { NextResponse } from "next/server";
import { deliverEnquiry } from "@/lib/deliver";
import { validateEnquiry } from "@/lib/enquiry";

const MAX_BODY = 20_000;
const MIN_FILL_MS = 2500;

/**
 * Best-effort per-IP rate limit. In-memory, so it resets per server instance;
 * swap for a shared store (e.g. Upstash) if abuse appears.
 */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "unsupported_media_type" }, { status: 415 });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  // Spam traps: a filled hidden field or an implausibly fast submission.
  // Respond as if accepted so bots learn nothing; nothing is sent.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 0;
  if ((typeof body.website === "string" && body.website.trim() !== "") || elapsed < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const result = validateEnquiry(body);
  if (!result.ok) return NextResponse.json({ error: "validation", fields: result.errors }, { status: 422 });

  const delivered = await deliverEnquiry(result.data);
  if (!delivered.ok) {
    return NextResponse.json(
      { error: delivered.reason },
      { status: delivered.reason === "not_configured" ? 503 : 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
