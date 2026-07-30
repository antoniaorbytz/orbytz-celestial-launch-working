import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/orbytz/LegalPage";
import { cookies } from "@/content/legal";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: `${cookies.title} | Orbytz` },
      { name: "description", content: cookies.description },
      { property: "og:title", content: `${cookies.title} | Orbytz` },
      { property: "og:description", content: cookies.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <LegalPage page={cookies} />,
});
