import { createFileRoute } from "@tanstack/react-router";
import { siteOrigin } from "../data/site";
import { projects } from "../data/projects";
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            [
              "/",
              "/projects",
              "/about",
              "/resume",
              "/contact",
              ...projects.map((p) => "/projects/" + p.slug),
            ]
              .map((p) => "<url><loc>" + siteOrigin + p + "</loc></url>")
              .join("") +
            "</urlset>",
          { headers: { "Content-Type": "application/xml" } },
        ),
    },
  },
});
