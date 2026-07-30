import { useMemo } from "react";
import { cn } from "@/lib/utils";

/** Restrained, deterministic star pattern — decorative only. */
export function Starfield({ count = 40, className }: { count?: number; className?: string }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r = seed / 233280;
        const r2 = ((i * 4703 + 7919) % 10007) / 10007;
        return {
          left: `${(r * 100).toFixed(2)}%`,
          top: `${(r2 * 100).toFixed(2)}%`,
          size: r2 > 0.8 ? 2 : 1,
          delay: `${(r * 5).toFixed(2)}s`,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {stars.map((s, i) => (
        <span
          key={i}
          className="animate-twinkle bg-gold absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}