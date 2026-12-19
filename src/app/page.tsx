import Link from "next/link";
import type { ReactNode } from "react";
import { HeroSlides } from "@/components/home/HeroSlides";
import { ArrowUpRight, ServiceIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { PixelField } from "@/components/PixelField";
import { SignatureField } from "@/components/signature/SignatureField";
import { CtaPanel, DeviceShot, ProcessTrack } from "@/components/sections";
import { Eyebrow, RedDot, TextLink } from "@/components/ui";
import { articles } from "@/content/insights";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { getProject, projects } from "@/content/work";

/** Editorial section opener: hairline rule, eyebrow, section index and an optional link. */
function SectionHead({ index, eyebrow, link }: { index: string; eyebrow: string; link?: { href: string; label: string } }) {
  return (
    <div className="flex items-center justify-between gap-6 border-t border-line pt-6">
      <div className="flex items-center gap-5">
        <span className="font-display text-[0.75rem] text-subtle tabular-nums">{index}</span>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      {link && (
        <TextLink href={link.href} className="shrink-0 text-[0.8125rem]">
          {link.label}
        </TextLink>
      )}
    </div>
  );
}

function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`container-x py-20 sm:py-24 lg:py-28 ${className}`}>
      {children}
    </section>
  );
}

export default function HomePage() {
  const orgvia = getProject("orgvia")!;
  const otherProjects = projects.filter((p) => p.slug !== orgvia.slug);
  const latest = [...articles].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${site.url}/#organization`,
          name: site.name,
          url: site.url,
          logo: `${site.url}/icon.png`,
          email: site.email,
          description: site.description,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.locality,
            addressRegion: site.address.region,
            postalCode: site.address.postalCode,
            addressCountry: site.address.countryCode,
          },
        }}
      />

      {/* ───────── 02 Hero ───────── */}
      <section aria-label="Introduction" className="container-x pt-2">
        <div className="panel flex min-h-[40rem] flex-col sm:min-h-[max(38rem,calc(100svh-6.5rem))] lg:max-h-[58rem]">
          <div aria-hidden="true" className="enter-fade absolute inset-0 -z-10">
            <SignatureField composition="hero" fallback={<PixelField variant="arc" />} />
            <div className="absolute inset-0 bg-[radial-gradient(60%_65%_at_12%_40%,rgba(6,7,10,0.92),transparent_75%)]" />
            {/* keeps the slide controls legible over the visual on small screens */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-950 to-transparent sm:hidden" />
          </div>
          <div className="flex flex-1 flex-col px-6 pt-16 pb-9 sm:px-12 sm:pt-24 lg:px-16 lg:pt-28 lg:pb-12">
            <HeroSlides />
          </div>
        </div>
      </section>

      {/* ───────── 03 About ───────── */}
      <Section id="about-title">
        <SectionHead index="01" eyebrow="About Solswall" />
        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20" data-reveal>
          <div>
            <h2 id="about-title" className="display text-[clamp(2.4rem,5vw,4.25rem)]">
              A digital studio
              <br />
              built for what&rsquo;s <strong>next</strong>
              <RedDot />
            </h2>
            <p className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-fg-soft sm:text-lg">
              Designers, engineers and specialists who work as one team, building the websites, software and products that
              help businesses grow, and running a product of our own.
            </p>
            <TextLink href="/about" className="mt-10">
              Learn more about us
            </TextLink>
          </div>
          <div aria-hidden="true" className="relative mx-2 aspect-[16/9] sm:mx-3 lg:aspect-[4/3]">
            <span className="crosshair -top-[7px] -left-[7px]" />
            <span className="crosshair -top-[7px] -right-[7px]" />
            <span className="crosshair -bottom-[7px] -left-[7px]" />
            <span className="crosshair -right-[7px] -bottom-[7px]" />
            <div className="absolute inset-0 overflow-hidden rounded-md border border-line bg-ink-950">
              <SignatureField composition="about" fallback={<PixelField variant="ribbon" cell={6} />} />
            </div>
          </div>
        </div>
      </Section>

      {/* ───────── 04 Services ───────── */}
      <Section id="services-title">
        <SectionHead index="02" eyebrow="Services" link={{ href: "/services", label: "Explore all services" }} />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8 lg:mt-16" data-reveal>
          <h2 id="services-title" className="display text-[clamp(2.4rem,5vw,4.25rem)]">
            Eight disciplines,
            <br />
            <strong>one team</strong>
            <RedDot />
          </h2>
          <p className="max-w-sm leading-relaxed text-muted">
            Choose one service or combine several. Every project is planned, built and supported by the same studio.
          </p>
        </div>
        <ul className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li
              key={s.slug}
              className="border-r border-b border-line"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 4) * 70}ms` }}
            >
              <Link
                href={`/services/${s.slug}`}
                className="arrow-host group flex h-full flex-col p-6 sm:min-h-[14rem] sm:p-7 transition-colors duration-300 hover:bg-blue/[0.05] focus-visible:bg-blue/[0.05] lg:min-h-[16rem] lg:p-8"
              >
                <span className="flex items-start justify-between gap-4">
                  <ServiceIcon name={s.icon} className="text-fg-soft transition-colors group-hover:text-blue-bright" width={26} height={26} />
                  <span className="font-display text-[0.75rem] text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="mt-auto pt-6 sm:pt-10">
                  <span className="flex items-end justify-between gap-3">
                    <span className="font-display text-[1.2rem] leading-tight font-medium tracking-tight text-fg">{s.name}</span>
                    <ArrowUpRight className="mb-1 shrink-0 text-muted transition-colors group-hover:text-fg" width={14} height={14} />
                  </span>
                  <span className="mt-3 block text-[0.875rem] leading-relaxed text-muted">{s.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ───────── 05 Selected work ───────── */}
      <Section id="work-title" className="overflow-x-clip">
        <SectionHead index="03" eyebrow="Selected work" link={{ href: "/work", label: "View all projects" }} />
        <div className="group mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16" data-reveal>
          <div>
            <p className="text-[0.7rem] tracking-[0.16em] text-subtle uppercase">
              {orgvia.relationship} · {orgvia.category}
            </p>
            <h2 id="work-title" className="display mt-5 text-[clamp(2.8rem,6vw,5rem)]">
              {orgvia.name}
              <RedDot />
            </h2>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-fg-soft sm:text-lg">{orgvia.summary}</p>
            <TextLink href={`/work/${orgvia.slug}`} className="mt-10">
              View project
            </TextLink>
          </div>
          <div className="relative lg:mr-6">
            <div aria-hidden="true" className="absolute -inset-16 -z-10 bg-[radial-gradient(closest-side,rgba(58,120,255,0.26),transparent)]" />
            <DeviceShot project={orgvia} sizes="(min-width: 1024px) 52vw, 92vw" />
          </div>
        </div>

        {otherProjects.length > 0 && (
          <div className="mt-20 lg:mt-24" data-reveal>
            <p className="text-[0.7rem] tracking-[0.16em] text-subtle uppercase">More work</p>
            <ul className="mt-5 border-t border-line">
              {otherProjects.map((p) => {
                const href = p.caseStudy ? `/work/${p.slug}` : p.url;
                const external = !p.caseStudy;
                const inner = (
                  <>
                    <span className="font-display text-[1.35rem] font-medium tracking-tight text-fg sm:text-[1.6rem]">{p.name}</span>
                    <span className="text-[0.8125rem] text-muted sm:text-right">
                      {p.relationship} · {p.category}
                    </span>
                    <ArrowUpRight className="hidden text-muted transition-colors group-hover:text-fg sm:block" width={16} height={16} />
                  </>
                );
                const cls =
                  "arrow-host group grid gap-1 border-b border-line py-6 transition-colors hover:bg-white/[0.015] sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-8 sm:px-2";
                return (
                  <li key={p.slug}>
                    {external ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {inner}
                        <span className="sr-only"> (opens {p.urlLabel} in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={href} className={cls}>
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </Section>

      {/* ───────── 06 How we work ───────── */}
      <section aria-labelledby="process-title" className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60">
          <PixelField variant="drift" cell={7} />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/40 to-void" />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-void via-void/85 to-transparent" />
        </div>
        <div className="container-x py-20 sm:py-24 lg:py-28">
          <SectionHead index="04" eyebrow="How we work" link={{ href: "/about#process", label: "More about our process" }} />
          <div className="mt-12 flex flex-wrap items-end justify-between gap-8 lg:mt-16" data-reveal>
            <h2 id="process-title" className="display text-[clamp(2.4rem,5vw,4.25rem)]">
              From idea
              <br />
              to <strong>impact</strong>
              <RedDot />
            </h2>
            <p className="max-w-sm leading-relaxed text-muted">
              A clear five-stage process that keeps you informed and turns a good idea into working software.
            </p>
          </div>
          <div className="mt-16 lg:mt-24">
            <ProcessTrack />
          </div>
        </div>
      </section>

      {/* ───────── 07 Insights (only once real articles exist) ───────── */}
      {latest.length > 0 && (
        <Section id="insights-title">
          <SectionHead index="05" eyebrow="Insights" link={{ href: "/insights", label: "All insights" }} />
          <h2 id="insights-title" className="display mt-12 text-[clamp(2.4rem,5vw,4.25rem)] lg:mt-16" data-reveal>
            Latest <strong>thinking</strong>
            <RedDot />
          </h2>
          <ul className="mt-14 grid border-t border-line lg:grid-cols-3">
            {latest.map((a) => (
              <li key={a.slug} className="border-b border-line lg:border-r lg:last:border-r-0" data-reveal>
                <Link href={`/insights/${a.slug}`} className="arrow-host group flex h-full flex-col gap-4 py-8 lg:px-8 lg:first:pl-0">
                  <span className="text-[0.7rem] tracking-[0.16em] text-subtle uppercase">
                    {a.topic} · {a.readingMinutes} min read
                  </span>
                  <span className="font-display text-[1.35rem] leading-snug font-medium tracking-tight text-fg">{a.title}</span>
                  <span className="text-[0.9rem] leading-relaxed text-muted">{a.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ───────── 08 Final CTA ───────── */}
      <div className="container-x pt-8 pb-4 sm:pt-12">
        <CtaPanel className="min-h-[28rem] lg:min-h-[32rem] lg:p-16" />
      </div>
    </>
  );
}
