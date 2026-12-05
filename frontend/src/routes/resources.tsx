import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: 'Technology resources | ObtiCore' },
      { name: "description", content: 'Explore ObtiCore resource topics in cybersecurity, artificial intelligence, IT, and digital transformation.' },
      { property: "og:title", content: 'Technology resources | ObtiCore' },
      { property: "og:description", content: 'Explore ObtiCore resource topics in cybersecurity, artificial intelligence, IT, and digital transformation.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
