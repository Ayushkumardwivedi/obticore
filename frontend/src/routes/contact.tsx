import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: 'Contact ObtiCore' },
      { name: "description", content: 'Contact ObtiCore about cybersecurity, AI, IT services, digital transformation, and business consulting.' },
      { property: "og:title", content: 'Contact ObtiCore' },
      { property: "og:description", content: 'Contact ObtiCore about cybersecurity, AI, IT services, digital transformation, and business consulting.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
