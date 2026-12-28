import { createFileRoute } from "@tanstack/react-router";
import { siteOrigin } from "../data/site";
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          "User-agent: *\nAllow: /\nSitemap: " + siteOrigin + "/sitemap.xml",
        ),
    },
  },
});
