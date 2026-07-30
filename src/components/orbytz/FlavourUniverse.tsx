import { flavours, universe } from "@/content/orbytz";
import { FlavourCard } from "./FlavourCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Starfield } from "./Starfield";

export function FlavourUniverse() {
  return (
    <section
      id="flavours"
      className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36"
      style={{ background: "var(--gradient-sky)" }}
    >
      <Starfield count={35} />
      <div className="orbyt-shell relative">
        <SectionHeading
          eyebrow={universe.eyebrow}
          headline={universe.headline}
          body={universe.body}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {flavours.map((flavour, i) => (
            <Reveal key={flavour.slug} delay={(i % 3) * 120}>
              <FlavourCard flavour={flavour} className="h-full" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-cream/40 text-xs tracking-[0.18em] uppercase">
            {universe.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}