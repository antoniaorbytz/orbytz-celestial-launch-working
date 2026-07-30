import { createFileRoute } from "@tanstack/react-router";

import { AgeGate } from "@/components/orbytz/AgeGate";
import { BrandIntro } from "@/components/orbytz/BrandIntro";
import { BrandStory } from "@/components/orbytz/BrandStory";
import { FeaturedFlavours } from "@/components/orbytz/FeaturedFlavours";
import { FinalCta } from "@/components/orbytz/FinalCta";
import { FlavourUniverse } from "@/components/orbytz/FlavourUniverse";
import { Hero } from "@/components/orbytz/Hero";
import { SignupSection } from "@/components/orbytz/SignupSection";
import { SiteFooter } from "@/components/orbytz/SiteFooter";
import { SiteHeader } from "@/components/orbytz/SiteHeader";
import { SocialSection } from "@/components/orbytz/SocialSection";
import { brand } from "@/content/orbytz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: brand.seoTitle },
      { name: "description", content: brand.seoDescription },
      { property: "og:title", content: brand.seoTitle },
      { property: "og:description", content: brand.seoDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <AgeGate />
      <SiteHeader />
      <main>
        <Hero />
        <BrandIntro />
        <FlavourUniverse />
        <FeaturedFlavours />
        <BrandStory />
        <SignupSection />
        <SocialSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
