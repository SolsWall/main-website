import type { MetadataRoute } from "next";
import { articles } from "@/content/insights";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { caseStudies } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  const staticRoutes: [string, number][] = [
    ["/", 1],
    ["/services", 0.9],
    ["/work", 0.8],
    ["/about", 0.8],
    ["/insights", 0.6],
    ["/contact", 0.9],
    ["/privacy", 0.2],
  ];
  return [
    ...staticRoutes.map(([path, priority]) => ({ url: u(path), priority })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), priority: 0.8 })),
    ...caseStudies.map((p) => ({ url: u(`/work/${p.slug}`), priority: 0.7 })),
    ...articles.map((a) => ({ url: u(`/insights/${a.slug}`), lastModified: a.published, priority: 0.6 })),
  ];
}
