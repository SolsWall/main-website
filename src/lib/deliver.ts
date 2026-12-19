// Server-side only: imported solely by app/api/enquiry/route.ts.
import { site } from "@/content/site";
import { labelFor, type Enquiry } from "./enquiry";

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "provider_error" };

export function deliveryConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120);

/** Sends an enquiry to the studio inbox via Resend's HTTP API. Plain text only. */
export async function deliverEnquiry(e: Enquiry): Promise<DeliveryResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, reason: "not_configured" };

  const to = process.env.ENQUIRY_TO_EMAIL || site.email;
  const from = process.env.ENQUIRY_FROM_EMAIL || `Solswall Website <website@solswall.com>`;

  const text = [
    `New project enquiry from the Solswall website`,
    ``,
    `Name:     ${e.name}`,
    `Email:    ${e.email}`,
    `Company:  ${e.company || "Not given"}`,
    `Service:  ${labelFor.service(e.service)}`,
    `Budget:   ${labelFor.budget(e.budget)}`,
    ``,
    `Project description:`,
    e.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: e.email,
        subject: oneLine(`New enquiry: ${labelFor.service(e.service)} from ${e.name}`),
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[enquiry] provider responded", res.status, await res.text().catch(() => ""));
      return { ok: false, reason: "provider_error" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return { ok: false, reason: "provider_error" };
  }
}
