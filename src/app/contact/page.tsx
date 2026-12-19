import { EnquiryForm } from "@/components/EnquiryForm";
import { Eyebrow, RedDot } from "@/components/ui";
import { addressLines, site } from "@/content/site";
import { serviceOptions } from "@/lib/enquiry";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Start a project",
  description:
    "Tell Solswall about your website, software, mobile app, AI, search, marketing or media project. Share a short brief and we'll reply with questions and next steps.",
  path: "/contact",
});

const steps = [
  { n: "01", title: "We read your brief", text: "It goes straight to the studio inbox, not into an automated sales sequence." },
  { n: "02", title: "We reply with questions", text: "Usually a few clarifying questions, or a suggested time to talk." },
  { n: "03", title: "You get a written proposal", text: "Scope, approach, timeline and cost, so you can decide with confidence." },
];

export default async function StartProjectPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const defaultService = serviceOptions.some((o) => o.value === service) ? service : "";

  return (
    <div className="container-x pt-6">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Intro column */}
        <section className="panel flex flex-col px-6 pt-14 pb-10 sm:px-10 lg:col-span-5 lg:pt-16">
          <Eyebrow className="enter">Start a project</Eyebrow>
          <h1 className="display enter mt-6 text-[clamp(2.6rem,5vw,4.2rem)] [animation-delay:80ms]">
            Tell us what
            <br />
            you&rsquo;re <strong>building</strong>
            <RedDot />
          </h1>
          <p className="enter mt-6 max-w-md text-[1.05rem] leading-relaxed text-fg-soft [animation-delay:160ms]">
            A few sentences is enough to start. The clearer the problem, the more useful our first reply will be.
          </p>

          <ol className="mt-12 space-y-6">
            {steps.map((s) => (
              <li key={s.n} className="grid grid-cols-[2.25rem_1fr] gap-4">
                <span className="font-display text-sm text-subtle">{s.n}</span>
                <div>
                  <h2 className="font-display text-[1rem] font-medium text-fg">{s.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-auto grid gap-8 pt-14 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Email</p>
              <a href={`mailto:${site.email}`} className="link-u mt-3 inline-block text-fg">
                {site.email}
              </a>
            </div>
            <div>
              <p className="eyebrow">Studio</p>
              <address className="mt-3 text-sm not-italic leading-relaxed text-fg-soft">
                {addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
          </div>
        </section>

        {/* Form */}
        <section aria-label="Project enquiry form" className="panel px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:px-12">
          <EnquiryForm defaultService={defaultService} />
        </section>
      </div>
    </div>
  );
}
