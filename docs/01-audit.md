# Solswall rebuild — Stage 1 audit

Audit date: 2026-12-19. Source: live crawl of https://www.solswall.com (every URL in the sitemap index, plus links found on pages), the production JS/CSS bundles, and the public `/api/contact` endpoint (probed with an empty payload only; no enquiry was sent).

Local project folder `SolsWall/` was empty at the time of the audit. **No source code was available.**

---

## 1. What currently exists

### Stack and hosting
| Item | Finding |
|---|---|
| Framework | Next.js (App Router, Turbopack build), React, TypeScript, Tailwind CSS (the site states this itself on `/en/services/web-development`) |
| Hosting | Vercel (`Server: Vercel`, edge region `bom1`), pages prerendered and cached |
| Forms | One shared form component posting JSON to `POST /api/contact`. Server-side validation is live (`422 {"error":"validation"}` on an empty body). Anti-spam: hidden honeypot field `website` + submit-timing check (`elapsed`). Delivery target (email provider / inbox / DB) is **not visible from outside** |
| Analytics | None detected |
| i18n | `/en` (full), `/ar` and `/hi` (only home, contact, products/orgvia, privacy policy; all other locale URLs 404). hreflang + `og:locale` alternates in place |
| robots.txt | `Allow: /`, `Disallow: /api/`, points to sitemap index |
| Sitemap | Sitemap index with 10 child sitemaps |

### Information architecture (English, indexable URLs)
| Section | URLs | Notes |
|---|---|---|
| Company (about, legal, contact, FAQ, forms) | 13 | About + 6 sub-pages (approach, company profile, design approach, engineering principles, how we work, working with Solswall) |
| Services | 30 | 5 primary services + ~24 long-form sub-service guides (e-commerce, CMS, MVP, API, technical SEO, AEO, GEO, UI/UX, product design, design systems, maintenance, redesign, …) |
| Industries | 30 | 29 industry pages |
| Solutions | 30 | 29 solution types (CRM, ERP, HRMS, payroll, portals, …) |
| Technology | 25 | 24 technology explainers (Next.js, React, PostgreSQL, Python, Three.js, …) |
| Markets | 45 | 6 markets + country/regulation guides (DPDP, UK GDPR, CCPA, ADA, PDPA, RTL, …) |
| Work | 3 | Index, Orgvia case study, Hunnar.tech |
| Products | 12 | Orgvia + feature pages, tour, FAQ, buyer's guide, enquiry form |
| Resources | 20 | Templates, checklists, glossary, engagement models |
| Insights | 35 | 29 articles + 6 category pages. All "By Solswall", dated reviews, no fake authors |
| **Total** | **~243** | Plus the Arabic and Hindi pages |

This is a deliberately built **SEO/AEO content site**, not a brochure site. Most of the URLs are long-tail search and answer-engine pages.

### Brand
- **Wordmark is typeset, not an image:** uppercase `SOLSWALL`, display face (Inter Tight), semibold, `tracking: 0.2em`, followed by a red square sized `0.32em`. This matches the approved reference exactly and can be reproduced pixel-accurately.
- App icon: "S" + red square on near-black, rounded square (`icon.png`, `apple-icon.png`, `favicon.ico`).
- Current theme is **light** (paper `#F7F5F2`, ink `#211D1E`, night `#171416`, burgundy `#35131B`), red `#B42336` / bright red `#EF4655`.
- Fonts: Inter Tight (display), Inter (body), Instrument Serif + italic (accents), plus Arabic and Devanagari faces.

### Verified company facts (safe to use)
- Name: Solswall. Email: **hello@solswall.com**
- Business address (old site): Sector-Tech Zone IV, Tech Zone IV, Amrapali Leisure Valley, Greater Noida, Uttar Pradesh 201318, India. **Corrected by Solswall (2026-12-19):** A1122, T2, Nx One Service Ln, Tech Zone IV, Amrapali Dream Valley, Greater Noida, Uttar Pradesh 201318, India
- Positioning: international software engineering, digital solutions and product development company, based in India, serving clients remotely
- Target markets: United States, United Kingdom, Middle East (UAE, KSA, Qatar, Kuwait, Bahrain, Oman), Australia, Singapore, India. **No offices abroad** (stated explicitly)
- Services (as listed on the site): Web development · Software development · SEO, AEO and GEO · UI/UX and product design · Photo editing · Video editing · Website maintenance
- Process: Discover → Strategy → Design → Engineering → Delivery (each with a one-line description)
- Products/work:
  - **Orgvia**: Solswall's own HRMS (employee, attendance, payroll). Web app for HR/managers, mobile app for employees, shared back end with role-based access. Live at `orgvia.rishabh.codes`. One real screenshot (light UI, demo data, which the site labels as such). No customer metrics published, by design.
  - **Hunnar.tech**: a mobile application built for a client. Not a Solswall product. No screenshots or details approved yet.
- No phone number, social links, team/leadership profiles, founding date, client logos, testimonials or statistics are published. The site says leadership profiles "will be published once confirmed".

### Existing assets
| Asset | Use |
|---|---|
| `orgvia-dashboard.png` (1672×941, light UI, demo data) | Keep. The only real product visual |
| `phone.webp` (hero phone frame) | Low value in the new direction |
| `icon.png`, `apple-icon.png`, `favicon.ico` | Keep |
| OG image | **Missing.** `/opengraph-image` redirects, and no `og:image` is set |

---

## 2. Worth keeping
- **All verified facts above**, and the site's honest tone ("we do not promise outcomes we cannot control", "no ranking guarantees"). It already avoids invented content, which matches this brief.
- The **URL structure and the content in it**: ~243 indexed pages of original long-form copy. These are the site's search and AI-answer footprint.
- The form's field set and spam protection (honeypot + timing), and the server-side `/api/contact` design.
- JSON-LD `Organization`/`ProfessionalService` (all fields verified), hreflang setup, sitemap index, canonical URLs.
- The wordmark, icon, red accent, and the 29 Insights articles (real, dated, no fake authors).

## 3. Needs rewriting or restructuring
- **Homepage**: currently light-themed and long (11 sections). Restructure into the approved dark bento composition.
- **Visual system**: light paper → dark. Keep the red, add electric blue, and reduce three type families to one coherent system.
- **Copy**: the hero changes from "Technology built around what comes next." to the approved "Technology with character." Section copy needs tightening for the bento layout.
- **Four near-duplicate conversion pages** (`/contact`, `/start-a-project`, `/request-a-quote`, `/book-a-consultation`) plus `/products/orgvia/enquire` render the identical form. Consolidate around one primary "Start a project" flow; the others can become preset variants or redirects.
- Footer navigation is the only route to Industries, Solutions, Technology, Markets and Resources. They need a deliberate place in the new IA ("Explore" or a library hub).

## 4. Should be removed
- The hero "chat on a phone" mock (`phone.webp` and its fake conversation). It doesn't fit the new direction and simulates a product interaction that doesn't exist.
- Instrument Serif accents (they conflict with the approved typographic direction).
- The FAQ answer "Confirm exact ownership wording with Solswall before relying on it" on the Orgvia case study: an internal note that leaked into production copy.

## 5. Functionality to rebuild
- Start-a-project / contact form with validation, loading, success and error states, honeypot, timing check and server-side handler.
- Language switcher + RTL support for Arabic (only if `ar`/`hi` are kept).
- Sitemap index, robots, canonical + hreflang, JSON-LD, per-page metadata, plus a **new OG image** set.
- Breadcrumbs, related-content blocks, and FAQ accordions (these appear on nearly every content page).

---

## 6. Conflicts between the approved reference and verified facts
| Reference shows | Reality | Proposed handling |
|---|---|---|
| Service tile **"AI / ML"** | Not offered anywhere on the current site | Exclude unless confirmed |
| Brief lists **Mobile App Development** | Not a listed service, though Hunnar.tech (client mobile app) and Orgvia's mobile app exist | Needs confirmation |
| Brief lists **Digital Marketing** | Not offered | Exclude unless confirmed |
| "Photo & Video Editing" as one tile | Two separate services with separate pages | Combine in the tile, keep two pages |
| UI/UX & product design, website maintenance | Listed services, missing from the reference | Keep: they are verified |
| **Orgvia** panel with a dark "Connect. Collaborate. Grow." UI and people photos | Invented mockup. The real UI is light with demo data | Use the real screenshot, art-directed (device frame, dark stage, crop), keeping the "demonstration data" note |
| "**Watch our work**" (play button) | No showreel/video exists | Use "Explore our work" unless a video is supplied |
| Hero slides **01 / 02 / 03** | No content defined for slides 2–3 | Single hero, or slides built only from real items (e.g. Studio / Orgvia / Services) |
| Nav: Services, Work, About, Insights | Current nav also has **Products** | Keep Products, or fold Orgvia into Work |
| Process: Discover, Strategize, Design, Build, Launch | Site uses Discover, Strategy, Design, Engineering, Delivery | Adopt the approved labels, reuse the existing descriptions |
| "Insights" empty state | 29 real articles exist | Build a real editorial index; no empty state needed |

## 7. Missing information that needs confirmation
1. **Access to the existing source repository.** It decides whether we rebuild inside it (keeping the content layer and the working `/api/contact`) or from scratch.
2. Where `/api/contact` delivers enquiries (email provider such as Resend/Postmark/SMTP, Slack, database?), and the credentials if rebuilding from scratch.
3. Whether AI/ML, mobile app development and digital marketing are real, offered services.
4. Whether all ~243 content pages are kept, consolidated or retired (SEO impact).
5. Whether the Arabic and Hindi locales are kept (currently only ~4 pages each).
6. Orgvia: confirmed public URL (`orgvia.rishabh.codes` is a personal subdomain), ownership wording, and any additional or dark-mode screenshots.
7. Hunnar.tech: whether the client has approved showing it, and whether any visuals exist.
8. Any showreel or video for "Watch our work".
9. Phone/WhatsApp number (the form offers WhatsApp and phone as contact channels but none is published) and social profiles.
