import type { Flavour } from "@/content/orbytz";
import { cn } from "@/lib/utils";

/**
 * Reusable flavour / product card.
 * When the shop goes live, pass `action` to render a Discover or Shop button.
 * Nothing purchasable is shown while the site is in pre-launch.
 */
export function FlavourCard({
  flavour,
  size = "default",
  action,
  className,
}: {
  flavour: Flavour;
  size?: "default" | "feature";
  action?: React.ReactNode;
  className?: string;
}) {
  const statusLabel = flavour.status === "coming" ? "Coming soon" : "Concept";

  return (
    <article
      className={cn(
        "group glass-panel relative flex flex-col overflow-hidden rounded-sm p-7 transition-all duration-700 hover:-translate-y-1.5",
        size === "feature" && "p-9",
        className,
      )}
      style={{ boxShadow: "var(--shadow-lift)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full opacity-45 blur-3xl transition-opacity duration-700 group-hover:opacity-80"
        style={{ background: flavour.accent }}
      />

      <div
        className={cn(
          "relative mx-auto flex w-full items-end justify-center",
          size === "feature" ? "h-72 sm:h-96" : "h-60 sm:h-72",
        )}
      >
        <img
          src={flavour.image}
          alt={flavour.imageAlt}
          width={768}
          height={1280}
          loading="lazy"
          decoding="async"
          className="h-full w-auto object-contain transition-transform duration-700 group-hover:-translate-y-2"
        />
      </div>

      <div className="relative mt-8">
        <div className="flex items-center justify-between gap-3">
          <h3 className={cn("text-2xl", size === "feature" && "text-3xl")}>{flavour.name}</h3>
          <span className="border-gold/25 text-cream/55 rounded-full border px-3 py-1 text-[0.55rem] tracking-[0.24em] uppercase">
            {statusLabel}
          </span>
        </div>
        <p
          className="mt-2 text-[0.68rem] tracking-[0.26em] uppercase"
          style={{ color: flavour.accent }}
        >
          {flavour.fruit}
        </p>
        <p className="text-cream/60 mt-4 text-sm leading-relaxed">{flavour.description}</p>
        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </article>
  );
}