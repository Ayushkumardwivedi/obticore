import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: 'About ObtiCore' },
      { name: "description", content: 'Learn how ObtiCore connects strategic thinking, technology expertise, and security-first decision-making.' },
      { property: "og:title", content: 'About ObtiCore' },
      { property: "og:description", content: 'Learn how ObtiCore connects strategic thinking, technology expertise, and security-first decision-making.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
