import Link from "next/link";
import { ArrowUpRight, ServiceIcon } from "@/components/icons";
import { CtaPanel, PageHeader, ProcessTrack } from "@/components/sections";
import { Eyebrow, PillLink, RedDot } from "@/components/ui";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Solswall services: web development, software development, mobile apps, AI and machine learning, SEO/AEO/GEO, digital marketing, UI/UX design, and photo and video editing.",
  path: "/services",
});

const combinations = [
  {
    title: "Launching a product",
    text: "UI/UX design shapes it, software and mobile development build it, and search and marketing bring the first users in.",
    slugs: ["ui-ux-design", "software-development", "mobile-app-development", "digital-marketing"],
  },
  {
    title: "Rebuilding a website",
    text: "A new site designed and engineered together, with search visibility protected through the move and imagery prepared to match.",
    slugs: ["web-development", "ui-ux-design", "seo-aeo-geo", "photo-video-editing"],
  },
  {
    title: "Automating a process",
    text: "Custom software replaces the spreadsheets, and AI takes on the reading and sorting that used to need a person.",
    slugs: ["software-development", "ai-machine-learning"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        signature="services"
        title={
          <>
            Eight disciplines,
            <br />
            <strong>one team</strong>
            <RedDot />
          </>
        }
        intro="Strategy, design, engineering and growth under one roof. Engage us for a single discipline, or bring several together and skip the handoffs between agencies."
      >
        <PillLink href="/contact">Start a project</PillLink>
      </PageHeader>

      {/* Index */}
      <section aria-labelledby="index-title" className="container-x mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <h2 id="index-title" className="eyebrow">
            What we do
          </h2>
          <p className="text-sm text-muted">{services.length} services</p>
        </div>
        <ol>
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-line" data-reveal>
              <Link
                href={`/services/${s.slug}`}
                className="group arrow-host grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-5 gap-y-2 py-7 transition-colors sm:grid-cols-[3.5rem_2.25rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] sm:py-9"
              >
                <span className="font-display text-sm text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <ServiceIcon name={s.icon} className="hidden text-muted transition-colors group-hover:text-blue-bright sm:block" />
                <h3 className="font-display text-[clamp(1.5rem,2.8vw,2.4rem)] font-light tracking-[-0.03em] text-fg transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-1.5">
                  {s.name}
                </h3>
                <p className="col-start-2 text-[0.95rem] leading-relaxed text-muted sm:col-start-auto">{s.summary}</p>
                <span className="row-span-2 flex h-11 w-11 items-center justify-center self-center rounded-full border border-line-strong transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-void sm:row-span-1">
                  <ArrowUpRight />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* How services combine */}
      <section aria-labelledby="combine-title" className="container-x mt-28">
        <div className="max-w-2xl">
          <Eyebrow>Working together</Eyebrow>
          <h2 id="combine-title" className="display mt-6 text-[clamp(2rem,4vw,3.2rem)]">
            Most projects need <strong>more than one</strong>
            <RedDot />
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            A website needs design, engineering and search. A product needs design, software and a launch plan. Because
            these disciplines sit in one studio, the details line up.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {combinations.map((c, i) => (
            <article key={c.title} className="panel p-7 sm:p-8" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <h3 className="font-display text-[1.35rem] font-normal tracking-tight">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.slugs.map((slug) => {
                  const s = services.find((x) => x.slug === slug)!;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 text-xs text-fg-soft transition-colors hover:border-blue-bright/60 hover:text-fg"
                      >
                        <ServiceIcon name={s.icon} width={14} height={14} />
                        {s.shortName}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="container-x mt-28">
        <div className="panel p-7 sm:p-10 lg:p-14">
          <Eyebrow>How we work</Eyebrow>
          <h2 id="process-title" className="display mt-6 text-[clamp(2rem,4vw,3.2rem)]">
            The same five stages, <strong>every time</strong>
            <RedDot />
          </h2>
          <div className="mt-14">
            <ProcessTrack />
          </div>
        </div>
      </section>

      <div className="container-x mt-4">
        <CtaPanel seed={2} />
      </div>
    </>
  );
}
