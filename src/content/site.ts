/**
 * Verified company facts. Only add to this file what Solswall has confirmed.
 */
export const site = {
  name: "Solswall",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.solswall.com").replace(/\/$/, ""),
  email: "hello@solswall.com",
  tagline: "Technology with character.",
  description:
    "Solswall is a digital studio that designs, engineers and grows websites, software, mobile apps and AI-powered products for ambitious businesses.",
  address: {
    street: "A1122, T2, Nx One Service Ln, Tech Zone IV, Amrapali Dream Valley",
    locality: "Greater Noida",
    region: "Uttar Pradesh",
    postalCode: "201318",
    country: "India",
    countryCode: "IN",
  },
  /** Markets served remotely. Solswall has no offices outside India. */
  markets: ["United States", "United Kingdom", "Middle East", "Australia", "Singapore", "India"],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const addressLines = [
  site.address.street,
  `${site.address.locality}, ${site.address.region} ${site.address.postalCode}`,
  site.address.country,
];
