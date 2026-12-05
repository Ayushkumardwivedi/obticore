import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: 'Careers | ObtiCore' },
      { name: "description", content: 'Explore career information, internship opportunities, and learning resources at ObtiCore.' },
      { property: "og:title", content: 'Careers | ObtiCore' },
      { property: "og:description", content: 'Explore career information, internship opportunities, and learning resources at ObtiCore.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
