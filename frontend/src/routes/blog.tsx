import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: 'Blog & insights | ObtiCore' },
      { name: "description", content: 'Read ObtiCore technical articles and perspectives on cybersecurity, artificial intelligence, and technology.' },
      { property: "og:title", content: 'Blog & insights | ObtiCore' },
      { property: "og:description", content: 'Read ObtiCore technical articles and perspectives on cybersecurity, artificial intelligence, and technology.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
