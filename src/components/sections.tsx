import Image from "next/image";
import type { ReactNode } from "react";
import { process } from "@/content/process";
import type { Project } from "@/content/work";
import { PixelField, type PixelVariant } from "./PixelField";
import { SignatureField } from "./signature/SignatureField";
import type { CompositionName } from "./signature/presets";
import { Eyebrow, PillLink, RedDot } from "./ui";

/* ───────── Process: horizontal on large screens, vertical rail on small ───────── */
export function ProcessTrack({ compact = false }: { compact?: boolean }) {
  return (
    <ol className="relative grid gap-0 lg:grid-cols-5 lg:gap-6">
      {/* connector line (desktop) */}
      <span aria-hidden="true" className="absolute top-[1.375rem] right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-line-strong via-line-strong to-transparent lg:block" />
      {process.map((step, i) => (
        <li
          key={step.n}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
          className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-8 last:pb-0 lg:block lg:pb-0 lg:text-center"
        >
          {/* vertical rail (mobile) */}
          {i < process.length - 1 && (
            <span aria-hidden="true" className="absolute top-12 bottom-1 left-[1.375rem] w-px bg-line-strong lg:hidden" />
          )}
          <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-ink-950 font-display text-[0.8rem] text-fg-soft lg:mx-auto">
            {step.n}
          </span>
          <div className="lg:mt-5">
            <h3 className="font-display text-[1.05rem] font-medium tracking-tight text-fg">{step.title}</h3>
            <p className={`mt-2 leading-relaxed text-muted lg:mx-auto ${compact ? "text-[0.8125rem] lg:max-w-[10.5rem]" : "text-sm lg:max-w-[15rem]"}`}>
              {compact ? step.short : step.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ───────── Closing call to action ───────── */
export function CtaPanel({
  title = (
    <>
      Let&rsquo;s build
      <br />
      something <strong>exceptional</strong>
      <RedDot />
    </>
  ),
  text = "Have a project in mind? Tell us what you're building and we'll come back with questions, ideas and a clear next step.",
  href = "/contact",
  className = "",
  seed = 0,
}: {
  title?: ReactNode;
  text?: string;
  href?: string;
  className?: string;
  /** varies the ribbon so the panel takes a different shape on each page */
  seed?: number;
}) {
  return (
    <section aria-labelledby="cta-title" className={`panel min-h-[22rem] p-7 sm:p-10 lg:p-12 ${className}`}>
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-full sm:w-[70%]">
        <SignatureField composition="cta" seed={seed} fallback={<PixelField variant="beam" />} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/30 to-transparent" />
        <span className="absolute top-[38%] right-[9%] h-3 w-3 bg-red shadow-[0_0_24px_rgba(227,38,62,0.6)]" />
      </div>
      <div className="relative max-w-xl">
        <h2 id="cta-title" className="display text-[clamp(2.1rem,4.2vw,3.4rem)]">
          {title}
        </h2>
        <p className="mt-5 max-w-[22rem] text-[0.95rem] leading-relaxed text-fg-soft">{text}</p>
        <div className="mt-8">
          <PillLink href={href}>Start a project</PillLink>
        </div>
      </div>
    </section>
  );
}

/* ───────── Inner page header ───────── */
export function PageHeader({
  eyebrow,
  title,
  intro,
  variant = "horizon",
  signature,
  seed = 0,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** static texture, used on its own or as the fallback for `signature` */
  variant?: PixelVariant;
  /** live signature composition for this header */
  signature?: CompositionName;
  seed?: number;
  children?: ReactNode;
}) {
  return (
    <section className="container-x pt-6">
      <div className="panel min-h-[26rem] px-6 pt-14 pb-12 sm:px-10 sm:pt-20 lg:min-h-[30rem] lg:px-14">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {signature ? (
            <SignatureField composition={signature} seed={seed} fallback={<PixelField variant={variant} />} />
          ) : (
            <PixelField variant={variant} />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/70 to-transparent" />
        </div>
        <Eyebrow className="enter">{eyebrow}</Eyebrow>
        <h1 className="display enter mt-6 max-w-4xl text-[clamp(2.6rem,6.4vw,5.4rem)] [animation-delay:80ms]">{title}</h1>
        {intro && (
          <div className="enter mt-7 max-w-2xl text-[1.05rem] leading-relaxed text-fg-soft sm:text-lg [animation-delay:160ms]">
            {intro}
          </div>
        )}
        {children && <div className="enter mt-9 [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}

/* ───────── Product screenshot, art-directed in a tilted device frame ───────── */
export function DeviceShot({
  project,
  priority = false,
  tilt = true,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  project: Project;
  priority?: boolean;
  tilt?: boolean;
  sizes?: string;
}) {
  if (!project.image) return null;
  const img = project.image;
  return (
    <figure className="relative [perspective:1600px]">
      <div
        className={`relative rounded-[14px] border border-white/15 bg-ink-800 p-[6px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-[var(--ease-out-soft)] ${
          tilt ? "[transform:rotateY(-16deg)_rotateX(7deg)_rotateZ(1deg)] group-hover:[transform:rotateY(-10deg)_rotateX(4deg)_rotateZ(0.5deg)]" : ""
        }`}
      >
        <div className="relative overflow-hidden rounded-[9px]">
          <Image
            src={img.src}
            width={img.width}
            height={img.height}
            alt={img.alt}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
          {/* cool the light UI so it sits inside the dark composition */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue/[0.06] via-transparent to-ink-950/40" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/10" />
        </div>
      </div>
      <figcaption className="mt-4 text-[0.7rem] tracking-wide text-subtle">{img.caption}</figcaption>
    </figure>
  );
}
