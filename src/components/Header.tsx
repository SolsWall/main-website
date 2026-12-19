"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { ArrowUpRight, ChevronDown, ServiceIcon } from "./icons";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape and outside click close the services dropdown.
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [servicesOpen]);

  // Mobile menu: lock scroll, Escape closes and returns focus.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        menuOpen
          ? "border-b border-transparent bg-void" /* no backdrop-filter: it would trap the fixed menu */
          : scrolled
            ? "border-b border-line bg-void/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" onClick={() => setMenuOpen(false)} className="relative z-[60] -m-2 p-2" aria-label="Solswall, home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.875rem] text-fg-soft">
            <li>
              <div ref={servicesRef} className="relative">
                <button
                  type="button"
                  className={`flex items-center gap-1.5 transition-colors hover:text-fg ${isActive("/services") ? "text-fg" : ""}`}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  Services
                  <ChevronDown className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                <div
                  id="services-menu"
                  hidden={!servicesOpen}
                  className="absolute left-1/2 top-[calc(100%+1.25rem)] w-[min(40rem,80vw)] -translate-x-1/2"
                >
                  <div className="panel enter-fade p-3 [animation-duration:0.4s]">
                    <ul className="grid grid-cols-2 gap-1">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.04]"
                          >
                            <ServiceIcon name={s.icon} className="mt-0.5 shrink-0 text-blue-bright" width={20} height={20} />
                            <span>
                              <span className="block text-[0.9rem] text-fg">{s.name}</span>
                              <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{s.summary}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 flex items-center justify-between border-t border-line px-3 pt-3 pb-1">
                      <span className="text-[0.8rem] text-muted">Eight disciplines, one accountable team.</span>
                      <Link href="/services" onClick={() => setServicesOpen(false)} className="arrow-host inline-flex items-center gap-1.5 text-[0.8rem] text-fg">
                        All services <ArrowUpRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            {nav
              .filter((n) => n.href !== "/services")
              .map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`link-u transition-colors hover:text-fg ${isActive(n.href) ? "text-fg" : ""}`}
                    aria-current={isActive(n.href) ? "page" : undefined}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-outline btn-sm arrow-host hidden sm:inline-flex">
            Start a project <ArrowUpRight />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={`absolute left-0 block h-px w-6 bg-fg transition-transform duration-300 ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 block h-px bg-fg transition-all duration-300 ${menuOpen ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-50 overflow-y-auto bg-void lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col pt-24 pb-10">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line border-y border-line">
              {nav.map((n, i) => (
                <li key={n.href} className="enter" style={{ animationDelay: `${i * 60}ms` }}>
                  <Link
                    href={n.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-5 font-display text-[2rem] font-light tracking-tight"
                    aria-current={isActive(n.href) ? "page" : undefined}
                  >
                    {n.label}
                    <ArrowUpRight width={18} height={18} className="text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="eyebrow mt-10">Services</p>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-fg-soft min-[420px]:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} onClick={() => setMenuOpen(false)} className="text-[0.95rem] hover:text-fg">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-12">
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="btn btn-solid arrow-host w-full justify-center">
              Start a project <ArrowUpRight />
            </Link>
            <a href={`mailto:${site.email}`} className="mt-5 block text-center text-sm text-muted hover:text-fg">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
