import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: 'Cookie policy | ObtiCore' },
      { name: "description", content: 'Read the ObtiCore website cookie information and review status.' },
      { property: "og:title", content: 'Cookie policy | ObtiCore' },
      { property: "og:description", content: 'Read the ObtiCore website cookie information and review status.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
