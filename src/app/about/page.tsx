import Link from "next/link";
import { ArrowUpRight, ServiceIcon } from "@/components/icons";
import { PixelField } from "@/components/PixelField";
import { CtaPanel, DeviceShot, PageHeader, ProcessTrack } from "@/components/sections";
import { Eyebrow, PillLink, RedDot, TextLink } from "@/components/ui";
import { services } from "@/content/services";
import { addressLines, site } from "@/content/site";
import { getProject } from "@/content/work";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "About",
  description:
    "Solswall is a digital studio in Greater Noida, India, designing, engineering and growing digital products for businesses in the US, UK, Middle East, Australia, Singapore and India.",
  path: "/about",
});

const principles = [
  {
    title: "Clarity before cleverness",
    text: "An interface should be understood before it is admired. We cut what doesn't help someone complete their task, however good it looks.",
  },
  {
    title: "Built to be inherited",
    text: "Someone will maintain what we build, whether that's us, your team or a future partner. We write code, documentation and content structures they'll thank us for.",
  },
  {
    title: "Honest about scope",
    text: "We say what we can build, what it will take and what we can't promise. Rankings, virality and AI citations are earned, never guaranteed.",
  },
  {
    title: "Design and engineering in one room",
    text: "Designers and engineers work on the same project from day one, so what gets approved is what gets shipped.",
  },
];

export default function AboutPage() {
  const orgvia = getProject("orgvia")!;

  return (
    <>
      <PageHeader
        eyebrow="About Solswall"
        variant="arc"
        signature="about"
        seed={3}
        title={
          <>
            A digital studio
            <br />
            built for what&rsquo;s <strong>next</strong>
            <RedDot />
          </>
        }
        intro="We're a team of builders, creators and problem-solvers. We design, engineer and grow digital products for businesses that take their technology seriously."
      />

      {/* Who we are */}
      <section aria-labelledby="who-title" className="container-x mt-24 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2 id="who-title" className="display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
            Technology with <strong>character</strong>
            <RedDot />
          </h2>
        </div>
        <div className="space-y-6 text-[1.05rem] leading-relaxed text-fg-soft lg:col-span-6 lg:col-start-7">
          <p>
            Solswall is a digital studio based in Greater Noida, India. We bring strategy, design, engineering and growth
            into one team, so the people who plan a product are the same people who build it and help it find an audience.
          </p>
          <p>
            &ldquo;Character&rdquo; is what we hold our work to. Not decoration, but the sense that every decision was made on
            purpose: the structure of a page, the speed of an interface, the wording of a button, the way a system handles
            the case nobody planned for.
          </p>
          <p>
            We also build a product of our own. Running Orgvia keeps our standards honest: we live with our engineering
            decisions, just as our clients do.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="container-x mt-28">
        <div className="panel p-7 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60">
            <PixelField variant="drift" />
          </div>
          <Eyebrow>How we think</Eyebrow>
          <h2 id="principles-title" className="display mt-6 max-w-2xl text-[clamp(2rem,3.6vw,3rem)]">
            Four principles we <strong>work by</strong>
            <RedDot />
          </h2>
          <ol className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] border-t border-line-strong pt-6" data-reveal>
                <span className="font-display text-sm text-blue-bright">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-[1.4rem] font-normal tracking-tight">{p.title}</h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we do */}
      <section aria-labelledby="what-title" className="container-x mt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 id="what-title" className="display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
              Eight disciplines, <strong>one team</strong>
              <RedDot />
            </h2>
          </div>
          <TextLink href="/services">Explore all services</TextLink>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="tile arrow-host flex h-full flex-col gap-6 p-6">
                <span className="flex items-start justify-between">
                  <ServiceIcon name={s.icon} className="text-fg-soft" />
                  <ArrowUpRight className="text-muted" />
                </span>
                <span>
                  <span className="block font-display text-[1.1rem] tracking-tight">{s.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{s.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-title" className="container-x mt-28">
        <Eyebrow>Our process</Eyebrow>
        <h2 id="process-title" className="display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
          From idea to <strong>impact</strong>
          <RedDot />
        </h2>
        <div className="mt-14">
          <ProcessTrack />
        </div>
      </section>

      {/* Own product */}
      <section aria-labelledby="product-title" className="container-x mt-28">
        <div className="panel group grid items-center gap-12 overflow-hidden p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <Eyebrow>Our own product</Eyebrow>
            <h2 id="product-title" className="display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
              We build for <strong>ourselves</strong>, too
              <RedDot />
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-fg-soft">
              {orgvia.name} is our HR management system: employee records, attendance and payroll in one connected
              system, with a web app for HR teams and a mobile app for employees.
            </p>
            <div className="mt-9">
              <PillLink href="/work/orgvia">See the case study</PillLink>
            </div>
          </div>
          <div className="relative lg:-mr-28">
            <div aria-hidden="true" className="absolute -inset-16 -z-10 bg-[radial-gradient(closest-side,rgba(58,120,255,0.26),transparent)]" />
            <DeviceShot project={orgvia} sizes="(min-width: 1024px) 45vw, 92vw" />
          </div>
        </div>
      </section>

      {/* Where we work */}
      <section aria-labelledby="where-title" className="container-x mt-28 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Where we work</Eyebrow>
          <h2 id="where-title" className="display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
            Based in India, <strong>working worldwide</strong>
            <RedDot />
          </h2>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[1.05rem] leading-relaxed text-fg-soft">
            Our studio is in Greater Noida, Uttar Pradesh. We work remotely with clients across several regions and plan
            communication around their time zones. We don&rsquo;t have offices outside India.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {site.markets.map((m) => (
              <li key={m} className="rounded-full border border-line-strong px-4 py-2 text-sm text-fg-soft">
                {m}
              </li>
            ))}
          </ul>
          <address className="mt-10 border-t border-line pt-6 text-sm not-italic leading-relaxed text-muted">
            {addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
        </div>
      </section>

      <div className="container-x mt-20">
        <CtaPanel seed={1} />
      </div>
    </>
  );
}
