import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: 'Partners | ObtiCore' },
      { name: "description", content: 'Explore partnership opportunities with ObtiCore and shared customer-focused technology work.' },
      { property: "og:title", content: 'Partners | ObtiCore' },
      { property: "og:description", content: 'Explore partnership opportunities with ObtiCore and shared customer-focused technology work.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
