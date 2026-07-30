import { hero } from "@/content/orbytz";
import { scrollToHash } from "@/lib/scroll-to";
import { OrbytButton } from "./OrbytButton";
import { Starfield } from "./Starfield";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
      style={{ background: "var(--gradient-sky)" }}
    >
      <Starfield count={55} />
      <div
        aria-hidden
        className="animate-orbit-spin border-gold/10 pointer-events-none absolute top-1/2 left-1/2 h-[140vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
      <div
        aria-hidden
        className="border-gold/[0.07] pointer-events-none absolute top-1/2 left-1/2 h-[95vmin] w-[95vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />

      <div className="orbyt-shell relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div className="animate-rise text-center lg:text-left">
          <span className="border-gold/30 text-gold inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[0.62rem] tracking-[0.3em] uppercase">
            <span className="bg-gold animate-twinkle h-1 w-1 rounded-full" />
            {hero.badge}
          </span>

          <h1 className="mt-7 text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>

          <p className="text-cream/70 mx-auto mt-7 max-w-md text-base leading-relaxed lg:mx-0">
            {hero.subline}
          </p>

          <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <OrbytButton size="lg" onClick={() => scrollToHash(hero.primaryCta.href)}>
              {hero.primaryCta.label}
            </OrbytButton>
            <OrbytButton
              size="lg"
              variant="outline"
              onClick={() => scrollToHash(hero.secondaryCta.href)}
            >
              {hero.secondaryCta.label}
            </OrbytButton>
          </div>

          <ul className="text-cream/45 mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.62rem] tracking-[0.28em] uppercase lg:justify-start">
            {hero.marquee.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="animate-float relative">
          <div
            aria-hidden
            className="absolute inset-x-6 top-1/4 bottom-1/4 rounded-full blur-3xl"
            style={{ background: "oklch(0.83 0.11 85 / 0.18)" }}
          />
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1600}
            height={1200}
            fetchPriority="high"
            decoding="async"
            className="relative w-full max-w-2xl object-contain drop-shadow-[0_40px_60px_oklch(0.05_0.03_265/0.7)]"
            style={{
              maskImage:
                "radial-gradient(ellipse 72% 68% at 50% 50%, black 55%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 72% 68% at 50% 50%, black 55%, transparent 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}