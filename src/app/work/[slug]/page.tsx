import { notFound } from "next/navigation";
import { CtaPanel, DeviceShot, PageHeader } from "@/components/sections";
import { Eyebrow, PillLink, RedDot, TextLink } from "@/components/ui";
import { caseStudies, getProject } from "@/content/work";
import { pageMeta } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const p = getProject((await params).slug);
  if (!p?.caseStudy) return {};
  return pageMeta({
    title: `${p.name}: ${p.category} case study`,
    description: `${p.name}, a ${p.category} by Solswall. ${p.summary}`,
    path: `/work/${p.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project?.caseStudy) notFound();
  const cs = project.caseStudy;

  return (
    <>
      <PageHeader
        eyebrow={`${project.relationship} · ${project.category}`}
        variant="arc"
        signature="work"
        seed={2}
        title={
          <>
            {project.name}
            <RedDot />
          </>
        }
        intro={project.summary}
      >
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <PillLink href={project.url}>Visit {project.urlLabel}</PillLink>
          <TextLink href="/work">All work</TextLink>
        </div>
      </PageHeader>

      {/* Overview & challenge */}
      <section className="container-x mt-24 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Overview</Eyebrow>
          <p className="mt-6 font-display text-[clamp(1.4rem,2.2vw,1.85rem)] leading-[1.3] font-light tracking-[-0.015em] text-fg">
            {cs.overview}
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Eyebrow>The challenge</Eyebrow>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-fg-soft">{cs.challenge}</p>
        </div>
      </section>

      {/* Screenshot */}
      <section aria-label="Product screenshot" className="container-x mt-24">
        <div className="panel overflow-hidden px-4 pt-10 pb-6 sm:px-10 sm:pt-16 lg:px-20">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_70%_at_50%_100%,rgba(58,120,255,0.28),transparent)]" />
          <DeviceShot project={project} tilt={false} priority sizes="(min-width: 1024px) 1100px, 95vw" />
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="container-x mt-24">
        <Eyebrow>Approach</Eyebrow>
        <h2 id="approach-title" className="display mt-6 max-w-2xl text-[clamp(2rem,3.6vw,3rem)]">
          Principles behind the <strong>product</strong>
          <RedDot />
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {cs.approach.map((a, i) => (
            <li key={a.title} className="panel p-7 sm:p-8" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <span className="font-display text-sm text-blue-bright">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-[1.3rem] font-normal tracking-tight">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Solution */}
      <section aria-labelledby="solution-title" className="container-x mt-24 grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="panel p-7 sm:p-10 lg:col-span-5" data-reveal>
          <Eyebrow>The solution</Eyebrow>
          <h2 id="solution-title" className="sr-only">
            The solution
          </h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-fg-soft">{cs.solution}</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {cs.platforms.map((p) => (
              <li key={p} className="flex items-start gap-4 py-4 text-[0.95rem] text-fg-soft">
                <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-red" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel p-7 sm:p-10 lg:col-span-7" data-reveal>
          <Eyebrow>What it covers</Eyebrow>
          <div className="mt-8 grid gap-10 sm:grid-cols-3">
            {cs.modules.map((m) => (
              <div key={m.title}>
                <h3 className="border-t border-line-strong pt-5 font-display text-[1.15rem] font-normal tracking-tight">{m.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {m.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 rounded-xl border border-line bg-white/[0.02] p-5 text-sm leading-relaxed text-fg-soft">
            {cs.unpublished}
          </p>
        </div>
      </section>

      <div className="container-x mt-16">
        <CtaPanel
          seed={6}
          title={
            <>
              Building something
              <br />
              <strong>similar?</strong>
            </>
          }
          text="We've designed and shipped an HR product of our own. If you're planning internal software, let's talk about what it would take."
        />
      </div>
    </>
  );
}
