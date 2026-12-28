import { test, expect } from "@playwright/test";
import { projects } from "../src/data/projects";

test("production sitemap, robots and page metadata use the canonical origin", async ({
  page,
  request,
}) => {
  const origin = "https://www.arrifat.dev";
  const paths = [
    "/",
    "/projects",
    "/about",
    "/resume",
    "/contact",
    ...projects.map((project) => `/projects/${project.slug}`),
  ];
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toContain("application/xml");
  const xml = await page.evaluate(
    (source) => {
      const doc = new DOMParser().parseFromString(source, "application/xml");
      return {
        root: doc.documentElement.localName,
        namespace: doc.documentElement.namespaceURI,
        urls: Array.from(
          doc.querySelectorAll("urlset > url > loc"),
          (loc) => loc.textContent,
        ),
      };
    },
    await sitemap.text(),
  );
  expect(xml.root).toBe("urlset");
  expect(xml.namespace).toBe("http://www.sitemaps.org/schemas/sitemap/0.9");
  expect(xml.urls.sort()).toEqual(paths.map((path) => origin + path).sort());

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect((await robots.text()).trim().split("\n")).toContain(
    `Sitemap: ${origin}/sitemap.xml`,
  );

  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["x-robots-tag"] ?? "", path).not.toMatch(
      /noindex/i,
    );
    const metadata = await page.evaluate(
      (source) => {
        const doc = new DOMParser().parseFromString(source, "text/html");
        return {
          canonicals: Array.from(
            doc.querySelectorAll('link[rel="canonical"]'),
            (link) => link.getAttribute("href"),
          ),
          openGraphUrl: doc
            .querySelector('meta[property="og:url"]')
            ?.getAttribute("content"),
          image: doc
            .querySelector('meta[property="og:image"]')
            ?.getAttribute("content"),
          card: doc
            .querySelector('meta[name="twitter:card"]')
            ?.getAttribute("content"),
          structuredDataUrls: Array.from(
            doc.querySelectorAll('script[type="application/ld+json"]'),
            (script) => JSON.parse(script.textContent ?? "").url,
          ),
          robots: doc
            .querySelector('meta[name="robots"], meta[name="googlebot"]')
            ?.getAttribute("content"),
        };
      },
      await response.text(),
    );
    const isProject = path.startsWith("/projects/");
    expect(metadata.canonicals, path).toEqual([origin + path]);
    expect(metadata.openGraphUrl, path).toBe(origin + path);
    expect(metadata.image, path).toBe(
      origin + (isProject ? `${path}.webp` : "/social.png"),
    );
    expect(metadata.card, path).toBe("summary_large_image");
    expect(metadata.structuredDataUrls, path).toEqual([
      isProject ? origin + path : origin,
    ]);
    expect(metadata.robots ?? "", path).not.toMatch(/noindex/i);
  }
});
