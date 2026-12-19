import type { NextConfig } from "next";

/**
 * Redirects keep inbound links to the previous site's URL scheme (/en/..., /ar, /hi)
 * landing on the closest page of the new site instead of a 404.
 */
const legacy = (source: string, destination: string) => ({ source, destination, permanent: true });

const nextConfig: NextConfig = {
  // A package-lock.json in the user's home folder confuses root detection.
  outputFileTracingRoot: process.cwd(),
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      legacy("/en", "/"),
      legacy("/ar/:path*", "/"),
      legacy("/hi/:path*", "/"),
      legacy("/ar", "/"),
      legacy("/hi", "/"),
      legacy("/start-a-project", "/contact"),
      legacy("/en/contact", "/contact"),
      legacy("/en/request-a-quote", "/contact"),
      legacy("/en/book-a-consultation", "/contact"),
      legacy("/en/products/orgvia/enquire", "/contact"),
      legacy("/en/services/photo-editing", "/services/photo-video-editing"),
      legacy("/en/services/video-editing", "/services/photo-video-editing"),
      legacy("/en/services/:slug(web-development|software-development|seo-aeo-geo|ui-ux-design)", "/services/:slug"),
      legacy("/en/services/:path*", "/services"),
      legacy("/en/industries/:path*", "/services"),
      legacy("/en/solutions/:path*", "/services"),
      legacy("/en/technology/:path*", "/services"),
      legacy("/en/products/:path*", "/work/orgvia"),
      legacy("/en/products", "/work"),
      legacy("/en/work/orgvia", "/work/orgvia"),
      legacy("/en/work/:path*", "/work"),
      legacy("/en/about/:path*", "/about"),
      legacy("/en/markets/:path*", "/about"),
      legacy("/en/resources/:path*", "/insights"),
      legacy("/en/insights/:path*", "/insights"),
      legacy("/en/privacy-policy", "/privacy"),
      legacy("/en/:path*", "/"),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
