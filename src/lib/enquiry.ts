import { services } from "@/content/services";

/** Shared by the form (client) and the API route (server). */

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "other", label: "Something else / not sure yet" },
];

export const budgetOptions = [
  { value: "", label: "Prefer not to say" },
  { value: "under-5k", label: "Under USD 5,000" },
  { value: "5k-15k", label: "USD 5,000 – 15,000" },
  { value: "15k-50k", label: "USD 15,000 – 50,000" },
  { value: "50k-plus", label: "Over USD 50,000" },
  { value: "unsure", label: "Not sure yet" },
];

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateEnquiry(input: unknown): { ok: true; data: Enquiry } | { ok: false; errors: EnquiryErrors } {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data: Enquiry = {
    name: str(o.name),
    email: str(o.email),
    company: str(o.company),
    service: str(o.service),
    budget: str(o.budget),
    message: str(o.message),
  };
  const errors: EnquiryErrors = {};

  if (!data.name) errors.name = "Please tell us your name.";
  else if (data.name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!data.email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(data.email) || data.email.length > 200) errors.email = "Please enter a valid email address.";

  if (data.company.length > 120) errors.company = "Please keep this under 120 characters.";

  if (!serviceOptions.some((s) => s.value === data.service)) errors.service = "Please choose what you need help with.";

  if (!budgetOptions.some((b) => b.value === data.budget)) errors.budget = "Please choose a budget range.";

  if (data.message.length < 20) errors.message = "Please describe your project in a little more detail (at least 20 characters).";
  else if (data.message.length > 5000) errors.message = "Please keep your description under 5,000 characters.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export const labelFor = {
  service: (v: string) => serviceOptions.find((s) => s.value === v)?.label ?? v,
  budget: (v: string) => budgetOptions.find((b) => b.value === v)?.label ?? "Not given",
};
