import Link from "next/link";
import { addressLines, nav, site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" aria-label="Solswall, home" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            A digital studio designing, engineering and growing digital products for ambitious businesses.
          </p>
          <a href={`mailto:${site.email}`} className="link-u mt-6 inline-block text-fg">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer: studio" className="md:col-span-2">
          <p className="eyebrow">Studio</p>
          <ul className="mt-5 space-y-3 text-sm text-fg-soft">
            {nav
              .filter((n) => n.href !== "/services")
              .map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/contact" className="hover:text-fg">
                Start a project
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer: services" className="md:col-span-3">
          <p className="eyebrow">Services</p>
          <ul className="mt-5 space-y-3 text-sm text-fg-soft">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-fg">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="eyebrow">Studio address</p>
          <address className="mt-5 text-sm not-italic leading-relaxed text-fg-soft">
            {addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Working remotely with clients in the {site.markets.slice(0, -1).join(", ")} and {site.markets.at(-1)}.
          </p>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Solswall. All rights reserved.</p>
        <Link href="/privacy" className="hover:text-fg">
          Privacy notice
        </Link>
      </div>
    </footer>
  );
}
