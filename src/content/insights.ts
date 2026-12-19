/**
 * Insights articles. Publishing-ready structure: add an entry here (and its body)
 * and it appears on /insights and at /insights/[slug], and in the sitemap.
 * Only real articles written or approved by Solswall belong here.
 */
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  topic: (typeof topics)[number];
  /** ISO date, e.g. "2027-01-15" */
  published: string;
  readingMinutes: number;
  /** Paragraphs; "## " prefix renders a subheading. */
  body: string[];
};

export const topics = ["Engineering", "Design", "Search & AI", "Product", "Growth"] as const;

export const articles: Article[] = [];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
