import type { LegalPage as LegalPageContent } from "@/content/legal";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function LegalPage({ page }: { page: LegalPageContent }) {
  return (
    <>
      <SiteHeader />
      <main className="orbyt-shell max-w-3xl pt-40 pb-28">
        <h1 className="text-5xl leading-[1.05]">{page.title}</h1>
        <p className="text-cream/70 mt-6 text-lg leading-relaxed">{page.intro}</p>
        <div className="hairline mt-12" />
        {page.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="text-2xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-cream/70 mt-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}