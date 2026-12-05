import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/webinars")({
  head: () => ({
    meta: [
      { title: 'Webinars | ObtiCore' },
      { name: "description", content: 'Explore ObtiCore webinar topics and educational sessions.' },
      { property: "og:title", content: 'Webinars | ObtiCore' },
      { property: "og:description", content: 'Explore ObtiCore webinar topics and educational sessions.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
