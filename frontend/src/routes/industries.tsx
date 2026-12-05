import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: 'Industries served | ObtiCore' },
      { name: "description", content: 'Explore ObtiCore’s industry-focused technology guidance and all eight industries served.' },
      { property: "og:title", content: 'Industries served | ObtiCore' },
      { property: "og:description", content: 'Explore ObtiCore’s industry-focused technology guidance and all eight industries served.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
