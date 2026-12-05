import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/white-papers")({
  head: () => ({
    meta: [
      { title: 'White papers | ObtiCore' },
      { name: "description", content: 'Explore ObtiCore white paper topics and practical technology guidance.' },
      { property: "og:title", content: 'White papers | ObtiCore' },
      { property: "og:description", content: 'Explore ObtiCore white paper topics and practical technology guidance.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
