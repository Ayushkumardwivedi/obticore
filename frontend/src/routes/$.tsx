import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Page not found | ObtiCore" },
      {
        name: "description",
        content: "This ObtiCore page could not be found. Return to the homepage to explore our services.",
      },
      { property: "og:title", content: "Page not found | ObtiCore" },
      {
        property: "og:description",
        content: "This ObtiCore page could not be found. Return to the homepage to explore our services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});