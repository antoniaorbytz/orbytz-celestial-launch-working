import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  headline,
  body,
  align = "center",
  className,
}: {
  eyebrow?: string;
  headline: string;
  body?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? <p className="orbyt-eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl">{headline}</h2>
      {body ? (
        <p
          className={cn(
            "text-cream/65 mt-6 max-w-xl text-base leading-relaxed",
            align === "center" && "mx-auto",
          )}
        >
          {body}
        </p>
      ) : null}
    </Reveal>
  );
}