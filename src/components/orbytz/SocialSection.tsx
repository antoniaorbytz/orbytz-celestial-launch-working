import { ArrowUpRight, Instagram } from "lucide-react";
import { social } from "@/content/orbytz";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function SocialSection() {
  return (
    <section id="follow" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="orbyt-shell">
        <SectionHeading eyebrow={social.eyebrow} headline={social.headline} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {social.accounts.map((account, i) => (
            <Reveal key={account.handle} delay={i * 150}>
              <a
                href={account.url}
                target="_blank"
                rel="noreferrer noopener"
                className="glass-panel group hover:border-gold/40 flex h-full flex-col justify-between gap-12 rounded-sm p-9 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="orbyt-eyebrow">{account.kicker}</p>
                    <p className="font-display mt-4 text-3xl tracking-wide sm:text-4xl">
                      {account.handle}
                    </p>
                  </div>
                  <Instagram
                    aria-hidden
                    className="text-gold/70 group-hover:text-gold shrink-0 transition-colors"
                    size={26}
                  />
                </div>
                <p className="text-cream/60 flex items-end justify-between gap-6 text-sm leading-relaxed">
                  {account.copy}
                  <ArrowUpRight
                    aria-hidden
                    size={20}
                    className="text-gold shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}