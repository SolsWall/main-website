import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { CtaPanel } from "@/components/sections";
import { Eyebrow, TextLink } from "@/components/ui";
import { articles, getArticle } from "@/content/insights";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.excerpt, path: `/insights/${a.slug}` });
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: Params) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.published,
          url: `${site.url}/insights/${article.slug}`,
          publisher: { "@id": `${site.url}/#organization`, "@type": "Organization", name: site.name },
        }}
      />
      <article className="container-x pt-16">
        <div className="mx-auto max-w-3xl">
          <TextLink href="/insights" arrow="right" className="text-[0.8rem]">
            All insights
          </TextLink>
          <Eyebrow className="mt-12">{article.topic}</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4rem)]">{article.title}</h1>
          <p className="mt-6 text-sm text-muted">
            <time dateTime={article.published}>{dateFmt.format(new Date(article.published))}</time> · {article.readingMinutes} min
            read
          </p>
          <div className="mt-14 space-y-6 text-[1.075rem] leading-[1.75] text-fg-soft">
            {article.body.map((para, i) =>
              para.startsWith("## ") ? (
                <h2 key={i} className="pt-6 font-display text-[1.6rem] font-normal tracking-tight text-fg">
                  {para.slice(3)}
                </h2>
              ) : (
                <p key={i}>{para}</p>
              ),
            )}
          </div>
        </div>
      </article>
      <div className="container-x mt-24">
        <CtaPanel seed={7} />
      </div>
    </>
  );
}
