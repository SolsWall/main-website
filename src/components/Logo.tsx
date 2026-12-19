/**
 * The Solswall wordmark: uppercase, widely tracked display type followed by
 * the red square. Typeset rather than an image so it stays crisp at any size.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-display text-[1.05rem] font-semibold uppercase leading-none tracking-[0.2em] text-fg ${className}`}
      role="img"
      aria-label="Solswall"
    >
      <span aria-hidden="true">Solswall</span>
      <span aria-hidden="true" className="inline-block h-[0.32em] w-[0.32em] bg-red" />
    </span>
  );
}
