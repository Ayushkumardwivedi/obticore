import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ObtiCore | Secure. Innovate. Transform." },
      {
        name: "description",
        content:
          "ObtiCore Consulting & Technology helps organizations navigate cybersecurity, artificial intelligence, IT services, digital transformation, and business consulting.",
      },
      { property: "og:title", content: "ObtiCore | Secure. Innovate. Transform." },
      {
        property: "og:description",
        content:
          "Explore ObtiCore’s security-first approach to cybersecurity, AI, IT services, and business-led digital transformation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});