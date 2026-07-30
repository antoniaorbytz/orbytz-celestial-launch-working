import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, primaryCta } from "@/content/orbytz";
import { cn } from "@/lib/utils";
import { scrollToHash } from "@/lib/scroll-to";
import { OrbytButton } from "./OrbytButton";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "bg-midnight-deep/80 border-b border-white/10 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="orbyt-shell flex h-18 items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Orbytz — back to top"
        >
          <Wordmark className="text-lg sm:text-xl" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                go(item.href);
              }}
              className="text-cream/75 hover:text-gold text-[0.7rem] tracking-[0.24em] uppercase transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <OrbytButton
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => go(primaryCta.href)}
          >
            {primaryCta.label}
          </OrbytButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="text-cream hover:text-gold p-2 transition-colors lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="bg-midnight-deep/95 border-t border-white/10 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="orbyt-shell flex flex-col py-4">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                go(item.href);
              }}
              className="text-cream/85 hover:text-gold border-b border-white/5 py-4 text-sm tracking-[0.2em] uppercase"
            >
              {item.label}
            </a>
          ))}
          <OrbytButton className="mt-6 mb-2 w-full" onClick={() => go(primaryCta.href)}>
            {primaryCta.label}
          </OrbytButton>
        </nav>
      </div>
    </header>
  );
}