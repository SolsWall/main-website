import { PixelField } from "@/components/PixelField";
import { CtaPanel, DeviceShot, PageHeader } from "@/components/sections";
import { Eyebrow, PillLink, RedDot, TextLink } from "@/components/ui";
import { getProject } from "@/content/work";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Work",
  description: "Selected work by Solswall, including Orgvia, the HR management system we design, build and run ourselves.",
  path: "/work",
});

export default function WorkPage() {
  const orgvia = getProject("orgvia")!;
  const hunnar = getProject("hunnar-tech")!;

  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        signature="work"
        title={
          <>
            Work we can <strong>show</strong>
            <RedDot />
          </>
        }
        intro="We publish a project only when we can describe it accurately and have permission to share it. No invented case studies, no borrowed logos."
      />

      <div className="container-x mt-4 grid gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Orgvia, featured */}
        <article aria-labelledby="orgvia-title" className="panel group overflow-hidden lg:col-span-12" data-reveal>
          <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-full opacity-60 lg:w-2/3">
            <PixelField variant="drift" />
          </div>
          <div className="grid items-center gap-12 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">
            <div>
              <p className="text-[0.7rem] tracking-[0.16em] text-subtle uppercase">
                {orgvia.relationship} · {orgvia.category}
              </p>
              <h2 id="orgvia-title" className="display mt-5 text-[clamp(3rem,6vw,5.2rem)]">
                {orgvia.name}
                <RedDot />
              </h2>
              <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-fg-soft">{orgvia.caseStudy?.overview}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <PillLink href="/work/orgvia">Read the case study</PillLink>
                <TextLink href={orgvia.url}>{orgvia.urlLabel}</TextLink>
              </div>
            </div>
            <div className="relative lg:-mr-24">
              <div aria-hidden="true" className="absolute -inset-16 -z-10 bg-[radial-gradient(closest-side,rgba(58,120,255,0.3),transparent)]" />
              <DeviceShot project={orgvia} sizes="(min-width: 1024px) 55vw, 92vw" />
            </div>
          </div>
        </article>

        {/* Hunnar.tech, concise card */}
        <article aria-labelledby="hunnar-title" className="panel flex min-h-[20rem] flex-col p-7 sm:p-10 lg:col-span-7" data-reveal>
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-80">
            <PixelField variant="drift" />
          </div>
          <p className="text-[0.7rem] tracking-[0.16em] text-subtle uppercase">
            {hunnar.relationship} · {hunnar.category}
          </p>
          <h2 id="hunnar-title" className="display mt-5 text-[clamp(2.4rem,4.4vw,3.6rem)]">
            {hunnar.name}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-fg-soft">{hunnar.summary}</p>
          <TextLink href={hunnar.url} className="mt-auto pt-10">
            Visit {hunnar.urlLabel}
          </TextLink>
        </article>

        {/* Honest note about client work */}
        <aside className="panel flex flex-col p-7 sm:p-10 lg:col-span-5" data-reveal>
          <Eyebrow>Client work</Eyebrow>
          <p className="display mt-6 text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.1]">
            More projects appear here as clients <strong>approve them</strong>
            <RedDot />
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Much of what we build lives inside other companies&rsquo; products. We&rsquo;d rather show less than show something we
            can&rsquo;t stand behind.
          </p>
        </aside>
      </div>

      <div className="container-x mt-16">
        <CtaPanel seed={4} />
      </div>
    </>
  );
}
