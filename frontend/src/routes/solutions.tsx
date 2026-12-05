import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: 'Business technology solutions | ObtiCore' },
      { name: "description", content: 'Explore technology approaches designed around organizational challenges and business outcomes.' },
      { property: "og:title", content: 'Business technology solutions | ObtiCore' },
      { property: "og:description", content: 'Explore technology approaches designed around organizational challenges and business outcomes.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
