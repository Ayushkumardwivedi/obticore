import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: 'Schedule a consultation | ObtiCore' },
      { name: "description", content: 'Start a conversation with ObtiCore about your organization’s technology goals and challenges.' },
      { property: "og:title", content: 'Schedule a consultation | ObtiCore' },
      { property: "og:description", content: 'Start a conversation with ObtiCore about your organization’s technology goals and challenges.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
