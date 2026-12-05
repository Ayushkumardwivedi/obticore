import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: 'Technology services | ObtiCore' },
      { name: "description", content: 'Explore cybersecurity, AI, IT services, digital transformation, business consulting, governance, and managed IT capabilities.' },
      { property: "og:title", content: 'Technology services | ObtiCore' },
      { property: "og:description", content: 'Explore cybersecurity, AI, IT services, digital transformation, business consulting, governance, and managed IT capabilities.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
