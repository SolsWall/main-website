import type { Metadata } from "next";
import { site } from "@/content/site";

/** Per-page metadata with canonical URL and Open Graph defaults. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_GB",
      // Setting openGraph per page replaces the root's, so re-attach the shared image.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: Technology with character.` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: ["/opengraph-image"] },
  };
}
