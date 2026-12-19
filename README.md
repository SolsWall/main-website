# Solswall website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4. No other runtime dependencies.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Structure

```
src/
  app/                    routes (one folder per page), API route, sitemap, robots, OG image
    api/enquiry/route.ts  contact form handler
  components/
    PixelField.tsx        canvas pixel-grid light forms (arc, horizon, ribbon, beam, drift)
    Header.tsx, Footer.tsx, Logo.tsx, EnquiryForm.tsx
    sections.tsx          PageHeader, CtaPanel, ProcessTrack, DeviceShot
    home/HeroSlides.tsx
  content/                ← all site copy and facts live here
    site.ts               verified company facts (email, address, markets)
    services.ts           the eight services and their detail-page copy
    work.ts               projects and case studies
    process.ts            the five-stage process
    insights.ts           articles (empty until real articles exist)
  lib/                    enquiry validation, email delivery, metadata helper
```

Design tokens (colours, fonts, panel/tile/button styles, motion) are in `src/app/globals.css`.

## Adding content

- **Project:** add an entry to `src/content/work.ts`. Include `caseStudy` only when there is enough verified detail. A case-study page and sitemap entry appear automatically.
- **Article:** add an entry to `src/content/insights.ts`. It appears on `/insights`, at `/insights/<slug>` and in the sitemap.
- **Service copy:** edit `src/content/services.ts`.

Only publish real, verified information: no invented clients, results, statistics or testimonials.

## Enquiry form: to make it live

The form posts to `/api/enquiry`, which validates input, filters spam (honeypot + timing check), rate-limits per IP and sends a plain-text email through [Resend](https://resend.com).

Until `RESEND_API_KEY` is set, the API returns `503 not_configured`. The form then tells the visitor it can't send yet and offers a pre-filled email to hello@solswall.com. It never shows a false success.

1. Create a Resend account and add the domain `solswall.com`. Add the DNS records Resend shows you (SPF, DKIM) at the domain's DNS provider.
2. Create an API key.
3. In Vercel → Project → Settings → Environment Variables, add the following (see `.env.example`):
   - `RESEND_API_KEY`
   - `ENQUIRY_TO_EMAIL` (default `hello@solswall.com`)
   - `ENQUIRY_FROM_EMAIL`, e.g. `Solswall Website <website@solswall.com>`. It must use the verified domain.
4. Redeploy, then send a test enquiry.

## Redirects

`next.config.ts` permanently redirects the previous site's URLs (`/en/...`, `/ar`, `/hi`, `/contact`, …) to the closest new page.
