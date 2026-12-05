import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: 'Case studies | ObtiCore' },
      { name: "description", content: 'Explore ObtiCore case study topics; verified, approved client stories are published when available.' },
      { property: "og:title", content: 'Case studies | ObtiCore' },
      { property: "og:description", content: 'Explore ObtiCore case study topics; verified, approved client stories are published when available.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
