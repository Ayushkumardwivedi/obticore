import { createFileRoute } from "@tanstack/react-router";

import ObtiCoreSite from "@/features/obticore-site";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: 'Leadership | ObtiCore' },
      { name: "description", content: 'Learn about ObtiCore leadership; profiles are published after details are verified and approved.' },
      { property: "og:title", content: 'Leadership | ObtiCore' },
      { property: "og:description", content: 'Learn about ObtiCore leadership; profiles are published after details are verified and approved.' },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ObtiCoreSite,
});
