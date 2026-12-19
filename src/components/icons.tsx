import type { SVGProps } from "react";
import type { ServiceIconName } from "@/content/services";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
  ...props,
});

export function ArrowUpRight({ className = "", ...props }: P) {
  return (
    <svg {...base({ width: 14, height: 14, viewBox: "0 0 14 14", strokeWidth: 1.4, ...props })} className={`arrow ${className}`}>
      <path d="M4 10 10 4M5 4h5v5" />
    </svg>
  );
}

export function ArrowRight({ className = "", ...props }: P) {
  return (
    <svg {...base({ width: 16, height: 16, viewBox: "0 0 16 16", strokeWidth: 1.4, ...props })} className={`arrow-right ${className}`}>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </svg>
  );
}

export function ChevronDown(props: P) {
  return (
    <svg {...base({ width: 12, height: 12, viewBox: "0 0 12 12", strokeWidth: 1.4, ...props })}>
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </svg>
  );
}

const servicePaths: Record<ServiceIconName, React.ReactNode> = {
  code: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
      <path d="m13.5 4.5-3 15" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3c.6 4.6 2.4 7.2 7 9-4.6 1.8-6.4 4.4-7 9-.6-4.6-2.4-7.2-7-9 4.6-1.8 6.4-4.4 7-9Z" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  megaphone: (
    <>
      <path d="M3.5 10v4a1 1 0 0 0 1 1H7l8 4.5v-15L7 9H4.5a1 1 0 0 0-1 1Z" />
      <path d="M7 15v4.5M18.5 9.5a3.5 3.5 0 0 1 0 5" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  frame: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="m10 9.5 5 2.5-5 2.5v-5Z" />
    </>
  ),
};

export function ServiceIcon({ name, ...props }: P & { name: ServiceIconName }) {
  return <svg {...base(props)}>{servicePaths[name]}</svg>;
}
