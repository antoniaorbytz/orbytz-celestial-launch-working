import { featured, flavours } from "@/content/orbytz";
import { FlavourCard } from "./FlavourCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function FeaturedFlavours() {
  const items = flavours.filter((f) => f.featured);
  if (items.length === 0) return null;

  return (
    <section className="relative py-28 sm:py-36">
      <div className="orbyt-shell">
        <SectionHeading
          eyebrow={featured.eyebrow}
          headline={featured.headline}
          body={featured.body}
          align="left"
          className="max-w-2xl"
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {items.map((flavour, i) => (
            <Reveal key={flavour.slug} delay={i * 150}>
              <FlavourCard flavour={flavour} size="feature" className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}