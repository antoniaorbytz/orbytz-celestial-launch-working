import { brand, footer, social } from "@/content/orbytz";
import { scrollToHash } from "@/lib/scroll-to";
import { Wordmark } from "./Wordmark";

function FooterLink({ href, label }: { href: string; label: string }) {
  const isHash = href.startsWith("#");
  const className =
    "text-cream/55 hover:text-gold text-sm transition-colors duration-300";

  return (
    <a
      href={href}
      className={className}
      onClick={
        isHash
          ? (e) => {
              e.preventDefault();
              scrollToHash(href);
            }
          : undefined
      }
    >
      {label}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-16">
      <div className="orbyt-shell">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Wordmark className="text-xl" />
            <p className="text-cream/55 mt-5 max-w-xs text-sm leading-relaxed">{footer.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-4">
              {social.accounts.map((account) => (
                <a
                  key={account.handle}
                  href={account.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-cream/70 hover:text-gold text-xs tracking-[0.2em] uppercase transition-colors"
                >
                  {account.handle}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="orbyt-eyebrow font-sans">{column.title}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline mt-14" />

        <div className="text-cream/45 mt-8 flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="tracking-[0.18em] uppercase">{footer.responsibility}</p>
          <p>
            {footer.copyright} · {brand.contactEmail}
          </p>
        </div>
      </div>
    </footer>
  );
}