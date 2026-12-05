import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/industries/$slug")({
  head: ({ params }) => {
    const industry = params.slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const title = `${industry} | ObtiCore Industry Guidance`;
    const description = `Explore ObtiCore's technology guidance and industry considerations for ${industry.toLowerCase()}.`;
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
