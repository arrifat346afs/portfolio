import { name, github, linkedin, bio } from "./profile";
export const origin = (
  import.meta.env.VITE_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
export function seo(
  path: string,
  label: string,
  description = bio,
  image = "/social.png",
) {
  const title =
    path === "/"
      ? name + " — Frontend Engineer | React & TypeScript"
      : label + " — " + name;
  const url = origin + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: origin + image },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          ...(path.startsWith("/projects/")
            ? {
                "@type": "SoftwareSourceCode",
                name: label,
                description,
                url,
                author: { "@type": "Person", name },
              }
            : {
                "@type": "Person",
                name,
                jobTitle: "Frontend Engineer",
                url: origin,
                sameAs: [github, linkedin],
              }),
        }),
      },
    ],
  };
}
