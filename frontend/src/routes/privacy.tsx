import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: 'Privacy policy | ObtiCore' },
      { name: "description", content: 'Read ObtiCore website privacy information and review status.' },
      { property: "og:title", content: 'Privacy policy | ObtiCore' },
      { property: "og:description", content: 'Read ObtiCore website privacy information and review status.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
