import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * The site is prerendered at build time and never revalidates (no ISR), so
 * prerendered pages are served straight from Workers static assets — no R2 or KV
 * needed. Cache interception answers those requests before Next.js is loaded.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
