import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: 'Terms of use | ObtiCore' },
      { name: "description", content: 'Read the ObtiCore website terms of use and review status.' },
      { property: "og:title", content: 'Terms of use | ObtiCore' },
      { property: "og:description", content: 'Read the ObtiCore website terms of use and review status.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
