import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/orbytz/LegalPage";
import { accessibility } from "@/content/legal";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: `${accessibility.title} | Orbytz` },
      { name: "description", content: accessibility.description },
      { property: "og:title", content: `${accessibility.title} | Orbytz` },
      { property: "og:description", content: accessibility.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalPage page={accessibility} />,
});
