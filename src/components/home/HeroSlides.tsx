"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "../icons";
import { RedDot } from "../ui";

type Slide = {
  heading: ReactNode;
  text: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const SLIDES: Slide[] = [
  {
    heading: (
      <>
        Technology
        <br />
        with <strong>character</strong>
        <RedDot />
      </>
    ),
    text: "We design, engineer and grow digital experiences for ambitious businesses.",
    primary: { label: "Start a project", href: "/contact" },
    secondary: { label: "Explore our work", href: "/work" },
  },
  {
    heading: (
      <>
        Products we
        <br />
        <strong>run ourselves</strong>
        <RedDot />
      </>
    ),
    text: "Orgvia, our HR management system, is designed, engineered and maintained by the same team that builds for our clients.",
    primary: { label: "See Orgvia", href: "/work/orgvia" },
    secondary: { label: "All our work", href: "/work" },
  },
  {
    heading: (
      <>
        Idea to launch,
        <br />
        <strong>one team</strong>
        <RedDot />
      </>
    ),
    text: "Web, software, mobile, AI, search, marketing and media under one roof, with fewer handoffs and one accountable partner.",
    primary: { label: "Start a project", href: "/contact" },
    secondary: { label: "Explore services", href: "/services" },
  },
];

const INTERVAL = 8000;

export function HeroSlides() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = !paused && !hovering && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [running, active]);

  return (
    <div
      className="relative flex flex-1 flex-col"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
    >
      <div className="grid" aria-roledescription="carousel" aria-label="Introduction">
        {SLIDES.map((s, i) => {
          const on = i === active;
          const Heading = i === 0 ? "h1" : "p";
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}`}
              aria-hidden={!on}
              inert={!on}
              className={`[grid-area:1/1] transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)] ${
                on ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <Heading className={`display text-[clamp(2.9rem,6vw,6.25rem)] text-fg ${i === 0 ? "enter" : ""}`}>{s.heading}</Heading>
              <p className={`mt-7 max-w-[30rem] text-[1.05rem] leading-relaxed text-fg-soft sm:text-[1.15rem] ${i === 0 ? "enter [animation-delay:120ms]" : ""}`}>
                {s.text}
              </p>
              <div className={`mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 ${i === 0 ? "enter [animation-delay:220ms]" : ""}`}>
                <Link href={s.primary.href} className="btn btn-outline arrow-host">
                  {s.primary.label} <ArrowUpRight />
                </Link>
                <Link href={s.secondary.href} className="arrow-host group inline-flex items-center gap-3.5 text-[0.95rem] text-fg-soft hover:text-fg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-void">
                    <ArrowRight />
                  </span>
                  {s.secondary.label}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="enter mt-auto flex items-center gap-5 pt-12 [animation-delay:320ms]">
        <div className="flex gap-6" role="group" aria-label="Choose slide">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show slide ${i + 1} of ${SLIDES.length}`}
              aria-current={i === active ? "true" : undefined}
              className={`relative pb-3 font-display text-[0.8rem] tabular-nums transition-colors ${
                i === active ? "text-fg" : "text-subtle hover:text-fg-soft"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
              <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-line-strong" />
              {i === active && (
                <span
                  key={`${active}-${running}`}
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left bg-fg"
                  style={
                    running
                      ? { animation: `progress ${INTERVAL}ms linear both` }
                      : undefined
                  }
                />
              )}
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="-mb-0.5 ml-1 pb-3 text-[0.7rem] tracking-[0.18em] text-subtle uppercase hover:text-fg-soft"
          >
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> slide rotation</span>
          </button>
        )}
      </div>
    </div>
  );
}
