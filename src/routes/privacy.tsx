import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/orbytz/LegalPage";
import { privacy } from "@/content/legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `${privacy.title} | Orbytz` },
      { name: "description", content: privacy.description },
      { property: "og:title", content: `${privacy.title} | Orbytz` },
      { property: "og:description", content: privacy.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalPage page={privacy} />,
});
