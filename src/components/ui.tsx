import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

function isExternal(href: string) {
  return /^https?:\/\//.test(href) || href.startsWith("mailto:");
}

/** Pill CTA with the diagonal arrow, as in the approved design. */
export function PillLink({
  href,
  children,
  variant = "outline",
  size = "md",
  className = "",
}: LinkProps & { variant?: "outline" | "solid"; size?: "md" | "sm" }) {
  const cls = `btn arrow-host ${variant === "solid" ? "btn-solid" : "btn-outline"} ${size === "sm" ? "btn-sm" : ""} ${className}`;
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
        <ArrowUpRight />
        {href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowUpRight />
    </Link>
  );
}

/** Quiet text link with an arrow. */
export function TextLink({ href, children, className = "", arrow = "diag" }: LinkProps & { arrow?: "diag" | "right" }) {
  const cls = `arrow-host inline-flex items-center gap-2 text-sm text-fg-soft transition-colors hover:text-fg ${className}`;
  const icon = arrow === "right" ? <ArrowRight /> : <ArrowUpRight />;
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {children}
        {icon}
        {href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  );
}

export function Eyebrow({ children, className = "", as: As = "p" }: { children: ReactNode; className?: string; as?: "p" | "h2" | "span" }) {
  return <As className={`eyebrow ${className}`}>{children}</As>;
}

export function RedDot() {
  return <span className="red-dot" aria-hidden="true" />;
}
