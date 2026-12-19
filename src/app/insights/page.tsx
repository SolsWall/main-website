import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { PixelField } from "@/components/PixelField";
import { PageHeader } from "@/components/sections";
import { Eyebrow, RedDot, TextLink } from "@/components/ui";
import { articles, topics } from "@/content/insights";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Insights",
  description: "Notes from Solswall on building websites, software, products and search visibility well.",
  path: "/insights",
});

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function InsightsPage() {
  const sorted = [...articles].sort((a, b) => b.published.localeCompare(a.published));

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={
          <>
            Notes on building <strong>well</strong>
            <RedDot />
          </>
        }
        intro="Practical writing on engineering, design, search and product decisions, from the people doing the work."
      />

      <section aria-label="Topics" className="container-x mt-10">
        <ul className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <li key={t} className="rounded-full border border-line-strong px-4 py-2 text-sm text-muted">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {sorted.length === 0 ? (
        <section aria-labelledby="empty-title" className="container-x mt-10">
          <div className="panel grid min-h-[24rem] items-end gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-70">
              <PixelField variant="drift" />
            </div>
            <div>
              <Eyebrow>In preparation</Eyebrow>
              <h2 id="empty-title" className="display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
                The first pieces are <strong>being written</strong>
                <RedDot />
              </h2>
            </div>
            <div>
              <p className="max-w-md leading-relaxed text-fg-soft">
                We&rsquo;d rather publish nothing than publish filler. When articles are ready, they&rsquo;ll appear here.
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                Is there a question about your website, software or search visibility you&rsquo;d like answered?
              </p>
              <TextLink href={`mailto:${site.email}?subject=${encodeURIComponent("A question for Solswall Insights")}`} className="mt-6">
                Send it to us
              </TextLink>
            </div>
          </div>
        </section>
      ) : (
        <section aria-label="Articles" className="container-x mt-10">
          <ol className="border-t border-line">
            {sorted.map((a) => (
              <li key={a.slug} className="border-b border-line" data-reveal>
                <Link
                  href={`/insights/${a.slug}`}
                  className="group arrow-host grid gap-4 py-9 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-10"
                >
                  <span className="text-sm text-subtle">
                    <time dateTime={a.published}>{dateFmt.format(new Date(a.published))}</time>
                    <span className="mt-1 block text-xs tracking-[0.14em] uppercase">{a.topic}</span>
                  </span>
                  <span>
                    <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-light tracking-[-0.025em] text-fg group-hover:text-white">
                      {a.title}
                    </h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-muted">{a.excerpt}</p>
                  </span>
                  <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-void sm:flex">
                    <ArrowUpRight />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
