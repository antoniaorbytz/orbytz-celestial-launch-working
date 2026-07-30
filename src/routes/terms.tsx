import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/orbytz/LegalPage";
import { terms } from "@/content/legal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: `${terms.title} | Orbytz` },
      { name: "description", content: terms.description },
      { property: "og:title", content: `${terms.title} | Orbytz` },
      { property: "og:description", content: terms.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalPage page={terms} />,
});
