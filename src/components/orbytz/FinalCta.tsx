import { finalCta } from "@/content/orbytz";
import { scrollToHash } from "@/lib/scroll-to";
import { OrbytButton } from "./OrbytButton";
import { Reveal } from "./Reveal";
import { Starfield } from "./Starfield";

export function FinalCta() {
  return (
    <section
      className="relative overflow-hidden py-32 text-center sm:py-40"
      style={{ background: "var(--gradient-sky)" }}
    >
      <Starfield count={40} />
      <div
        aria-hidden
        className="animate-orbit-spin border-gold/10 pointer-events-none absolute top-1/2 left-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
      <Reveal className="orbyt-shell relative">
        <h2 className="text-gilded mx-auto max-w-3xl text-4xl leading-[1.05] sm:text-6xl">
          {finalCta.headline}
        </h2>
        <p className="text-cream/70 mx-auto mt-6 max-w-md text-base leading-relaxed">
          {finalCta.body}
        </p>
        <div className="mt-10 flex justify-center">
          <OrbytButton size="lg" onClick={() => scrollToHash(finalCta.cta.href)}>
            {finalCta.cta.label}
          </OrbytButton>
        </div>
      </Reveal>
    </section>
  );
}