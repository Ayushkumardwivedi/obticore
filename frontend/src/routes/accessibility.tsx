import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: 'Accessibility | ObtiCore' },
      { name: "description", content: 'Read the ObtiCore accessibility statement and review status.' },
      { property: "og:title", content: 'Accessibility | ObtiCore' },
      { property: "og:description", content: 'Read the ObtiCore accessibility statement and review status.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
