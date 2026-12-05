import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: 'Search ObtiCore' },
      { name: "description", content: 'Search ObtiCore services, industries, and resources.' },
      { property: "og:title", content: 'Search ObtiCore' },
      { property: "og:description", content: 'Search ObtiCore services, industries, and resources.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
