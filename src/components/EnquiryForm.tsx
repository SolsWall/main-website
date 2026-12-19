"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { budgetOptions, serviceOptions, validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry";
import { ArrowUpRight } from "./icons";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; name: string; email: string }
  | { kind: "error"; reason: "not_configured" | "network" | "rate_limited" | "server" };

const FIELD_ORDER: EnquiryField[] = ["name", "email", "company", "service", "budget", "message"];

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [values, setValues] = useState<Record<string, string>>({});
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const focusFirstError = (errs: EnquiryErrors) => {
    const first = FIELD_ORDER.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;
    setValues(payload);

    const check = validateEnquiry(payload);
    if (!check.ok) {
      setErrors(check.errors);
      focusFirstError(check.errors);
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, elapsed: Date.now() - startedAt.current }),
      });
      if (res.ok) {
        setStatus({ kind: "sent", name: check.data.name, email: check.data.email });
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: EnquiryErrors };
      if (res.status === 422 && body.fields) {
        setErrors(body.fields);
        setStatus({ kind: "idle" });
        focusFirstError(body.fields);
        return;
      }
      setStatus({
        kind: "error",
        reason: res.status === 503 ? "not_configured" : res.status === 429 ? "rate_limited" : "server",
      });
    } catch {
      setStatus({ kind: "error", reason: "network" });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[28rem] flex-col justify-center outline-none">
        <span aria-hidden="true" className="block h-3 w-3 bg-red" />
        <h2 className="display mt-8 text-[clamp(2rem,4vw,3rem)]">
          Thank you, <strong>{status.name.split(" ")[0]}</strong>.
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-fg-soft">
          Your brief has reached us. We&rsquo;ll read it properly and reply to <span className="text-fg">{status.email}</span>.
        </p>
      </div>
    );
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project enquiry${values.name ? ` from ${values.name}` : ""}`,
  )}&body=${encodeURIComponent(
    [
      values.name && `Name: ${values.name}`,
      values.company && `Company: ${values.company}`,
      values.service && `Service: ${serviceOptions.find((s) => s.value === values.service)?.label}`,
      values.message && `\n${values.message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  )}`;

  const errorCopy: Record<Exclude<Status, { kind: "idle" | "sending" | "sent" }>["reason"], string> = {
    not_configured: "Our online form isn't accepting messages yet.",
    rate_limited: "We've received several messages from you in a short time. Please wait a few minutes and try again.",
    network: "Your message couldn't be sent. Please check your connection and try again.",
    server: "Something went wrong on our side and your message wasn't sent.",
  };

  const describedBy = (f: EnquiryField, hint?: string) => [errors[f] ? `${f}-error` : "", hint ?? ""].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-6" aria-describedby="form-required-note">
      <p id="form-required-note" className="text-xs text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" required error={errors.name}>
          <input id="name" name="name" autoComplete="name" required maxLength={100} className="field" aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className="field" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
        </Field>
      </div>

      <Field id="company" label="Company" optional error={errors.company}>
        <input id="company" name="company" autoComplete="organization" maxLength={120} className="field" aria-invalid={!!errors.company} aria-describedby={describedBy("company")} />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="service" label="Service required" required error={errors.service}>
          <select id="service" name="service" required defaultValue={defaultService} className="field" aria-invalid={!!errors.service} aria-describedby={describedBy("service")}>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Estimated budget" optional error={errors.budget}>
          <select id="budget" name="budget" defaultValue="" className="field" aria-invalid={!!errors.budget} aria-describedby={describedBy("budget")}>
            {budgetOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Project description" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          className="field resize-y"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message", "message-hint")}
          placeholder="What are you building, who is it for, and what would a good outcome look like?"
        />
        <p id="message-hint" className="mt-2 text-xs text-subtle">
          Goals, timing and any links are all helpful.
        </p>
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-red/50 bg-red/[0.07] p-5 text-sm leading-relaxed outline-none">
          <p className="text-fg">{errorCopy[status.reason]}</p>
          <p className="mt-2 text-fg-soft">
            Please email us directly at{" "}
            <a href={mailto} className="text-fg underline underline-offset-4">
              {site.email}
            </a>
            {status.reason === "not_configured" ? ". The link opens your email app with your message already filled in." : "."}
          </p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-subtle">
          We use your details only to reply to this enquiry. See our{" "}
          <a href="/privacy" className="underline underline-offset-4 hover:text-fg">
            privacy notice
          </a>
          .
        </p>
        <button type="submit" className="btn btn-solid arrow-host justify-center disabled:opacity-60" disabled={status.kind === "sending"} aria-disabled={status.kind === "sending"}>
          {status.kind === "sending" ? (
            <>
              <span aria-hidden="true" className="h-3.5 w-3.5 animate-spin rounded-full border border-void/30 border-t-void" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowUpRight />
            </>
          )}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {status.kind === "sending" ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-1.5 text-sm text-fg-soft">
        {label}
        {required && (
          <span aria-hidden="true" className="text-red">
            *
          </span>
        )}
        {optional && <span className="text-xs text-subtle">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-xs text-[#ff8a96]">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-red" />
          {error}
        </p>
      )}
    </div>
  );
}
