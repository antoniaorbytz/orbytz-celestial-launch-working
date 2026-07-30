import { intro } from "@/content/orbytz";
import { Reveal } from "./Reveal";

export function BrandIntro() {
  return (
    <section id="our-world" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="orbyt-shell">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <p className="orbyt-eyebrow">{intro.eyebrow}</p>
            <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              {intro.headline}
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6">
            {intro.body.map((paragraph) => (
              <p key={paragraph} className="text-cream/70 text-base leading-relaxed sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="hairline mt-20" />

        <ul className="mt-14 grid gap-10 sm:grid-cols-3">
          {intro.pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.title} delay={i * 120}>
              <p className="text-gold font-display text-3xl">0{i + 1}</p>
              <h3 className="mt-4 text-xl">{pillar.title}</h3>
              <p className="text-cream/60 mt-3 text-sm leading-relaxed">{pillar.copy}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}