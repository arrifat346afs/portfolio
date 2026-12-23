import { createFileRoute } from "@tanstack/react-router";
import { origin } from "../data/seo";
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml",
        ),
    },
  },
});
