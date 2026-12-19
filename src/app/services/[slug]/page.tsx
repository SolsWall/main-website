import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ServiceIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { CtaPanel, PageHeader } from "@/components/sections";
import { Eyebrow, PillLink, RedDot, TextLink } from "@/components/ui";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Params) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.intro,
          serviceType: service.name,
          url: `${site.url}/services/${service.slug}`,
          provider: { "@id": `${site.url}/#organization`, "@type": "Organization", name: site.name, url: site.url },
        }}
      />

      <PageHeader
        eyebrow="Services"
        variant="arc"
        signature="services"
        seed={services.findIndex((s) => s.slug === service.slug) + 1}
        title={
          <>
            {service.name}
            <RedDot />
          </>
        }
        intro={service.intro}
      >
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <PillLink href={`/contact?service=${service.slug}`}>Discuss your project</PillLink>
          <TextLink href="/services">All services</TextLink>
        </div>
      </PageHeader>

      {/* Problems */}
      <section aria-labelledby="problems-title" className="container-x mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Problems it solves</Eyebrow>
            <h2 id="problems-title" className="display mt-6 text-[clamp(1.9rem,3.2vw,2.6rem)]">
              Sound <strong>familiar?</strong>
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {service.problems.map((p, i) => (
              <li key={p} className="panel p-6 sm:p-7" data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <span className="font-display text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-8 text-[1.05rem] leading-snug text-fg">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables + approach */}
      <section className="container-x mt-24 grid gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="panel p-7 sm:p-10 lg:col-span-5" data-reveal>
          <ServiceIcon name={service.icon} className="text-blue-bright" width={28} height={28} />
          <h2 className="display mt-8 text-[clamp(1.8rem,3vw,2.4rem)]">What we deliver</h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-4 py-4 text-[0.95rem] text-fg-soft">
                <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-red" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="panel p-7 sm:p-10 lg:col-span-7" data-reveal>
          <Eyebrow>How we deliver it</Eyebrow>
          <ol className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {service.approach.map((a, i) => (
              <li key={a.title} className="border-t border-line-strong pt-6">
                <span className="font-display text-sm text-blue-bright">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-[1.25rem] font-normal tracking-tight">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ol>
          {service.note && (
            <p className="mt-12 rounded-xl border border-line bg-white/[0.02] p-5 text-sm leading-relaxed text-fg-soft">
              {service.note}
            </p>
          )}
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="others-title" className="container-x mt-24">
        <div className="flex items-end justify-between gap-6">
          <h2 id="others-title" className="eyebrow">
            Other services
          </h2>
          <TextLink href="/services" className="text-[0.8rem]">
            All services
          </TextLink>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-4 xl:grid-cols-7">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="tile arrow-host flex h-full min-h-[6.5rem] flex-col justify-between gap-5 p-4">
                <ServiceIcon name={s.icon} className="text-fg-soft" width={22} height={22} />
                <span className="flex items-end justify-between gap-2">
                  <span className="text-[0.85rem] leading-tight">{s.shortName}</span>
                  <ArrowUpRight className="mb-0.5 shrink-0 text-muted" width={12} height={12} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="container-x mt-16">
        <CtaPanel
          seed={services.findIndex((s) => s.slug === service.slug) + 3}
          href={`/contact?service=${service.slug}`}
          title={
            <>
              Let&rsquo;s talk about
              <br />
              your <strong>{service.ctaNoun}</strong>
              <RedDot />
            </>
          }
        />
      </div>
    </>
  );
}
