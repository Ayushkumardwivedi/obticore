import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const service = params.slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const title = `${service} | ObtiCore Technology Services`;
    const description = `Explore ObtiCore's ${service.toLowerCase()} service and practical, security-first technology guidance.`;
    return ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  });
  },
  component: ObtiCoreSite,
});
