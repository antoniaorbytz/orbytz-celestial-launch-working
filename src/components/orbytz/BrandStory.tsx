import { story } from "@/content/orbytz";
import { Reveal } from "./Reveal";

export function BrandStory() {
  return (
    <section id="about" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="orbyt-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="border-gold/15 relative overflow-hidden rounded-sm border">
            <img
              src={story.image}
              alt={story.imageAlt}
              width={1600}
              height={1024}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <p className="orbyt-eyebrow">{story.eyebrow}</p>
          <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl">{story.headline}</h2>
          {story.body.map((paragraph) => (
            <p key={paragraph} className="text-cream/70 mt-6 text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
          <ul className="mt-10 flex flex-col gap-4">
            {story.points.map((point) => (
              <li key={point} className="flex items-start gap-4">
                <span aria-hidden className="bg-gold mt-2.5 h-1 w-6 shrink-0 rounded-full" />
                <span className="text-cream/80 text-sm tracking-wide">{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}