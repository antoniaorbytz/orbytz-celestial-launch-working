import { cn } from "@/lib/utils";

import { brand } from "@/content/orbytz";

/**
 * Typographic Orbytz wordmark.
 * To use a supplied logo file instead: import it from src/assets and render an
 * <img> here — every usage across the site updates automatically.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-gilded inline-flex items-baseline text-2xl leading-none font-normal tracking-[0.32em] uppercase",
        className,
      )}
    >
      {brand.name}
    </span>
  );
}