import { projects, selectedWork } from "../data/projects";
import { github } from "../data/profile";
type Repo = {
  name: string;
  homepage: string | null;
  fork: boolean;
  language: string | null;
  updated_at: string;
  stargazers_count: number;
  forks_count: number;
};
type Release = { tag_name: string; assets: { download_count: number }[] };
type Event = { type: string; repo: { name: string }; created_at: string };
async function get<T>(path: string): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch("https://api.github.com/" + path, {
    headers: {
      "User-Agent": "rifat-portfolio",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw Error("GitHub unavailable");
  return response.json();
}
function webUrl(value: string, base?: string) {
  const url = URL.parse(value, base);
  if (
    !url ||
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    return null;
  return url;
}

function readmePreview(markdown: string, readme: string) {
  // shortcut: match inline Markdown and HTML screenshots; use a Markdown parser if reference-style images are needed.
  const images =
    /!\[([^\]]*)\]\(\s*(?:<([^>]+)>|([^\s)]+))[^)\n]*\)|<img\b([^>]+)>/gi;
  for (const match of markdown.matchAll(images)) {
    const [, markdownAlt, angleSrc, markdownSrc, attributes] = match;
    const src =
      angleSrc ??
      markdownSrc ??
      attributes?.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1];
    const alt =
      markdownAlt ??
      attributes?.match(/\salt\s*=\s*["']([^"']*)["']/i)?.[1] ??
      "";
    if (!src || !/screenshot|workspace|preview|task board/i.test(`${alt} ${src}`))
      continue;
    const url = webUrl(
      src.replaceAll("&amp;", "&").replace(/^\/(?!\/)/, ""),
      readme,
    );
    if (!url) continue;
    if (url.hostname === "github.com" && url.pathname.includes("/blob/"))
      url.searchParams.set("raw", "true");
    return { src: url.href, alt };
  }
  return null;
}

async function loadPreviews() {
  const owner = new URL(github).pathname;
  return Promise.all(
    selectedWork.map(async ({ slug, repo }) => {
      const readme = `https://raw.githubusercontent.com${owner}/${repo}/HEAD/README.md`;
      const preview = await fetch(readme, { signal: AbortSignal.timeout(5000) })
        .then(async (response) =>
          response.ok ? readmePreview(await response.text(), readme) : null,
        )
        .catch(() => null);
      return { slug, preview };
    }),
  );
}

let previews: ReturnType<typeof loadPreviews> | undefined;
let previewsExpire = 0;
export function featuredPreviews() {
  if (!previews || Date.now() > previewsExpire) {
    previewsExpire = Date.now() + 900000;
    previews = loadPreviews();
  }
  return previews;
}

async function load() {
  const user = "users/arrifat346afs/";
  const repos = await get<Repo[]>(user + "repos?sort=updated&per_page=100");
  const events = await get<Event[]>(user + "events/public?per_page=5").catch(
    () => [],
  );
  const items = await Promise.all(
    repos.map(async (r) => {
      const release = projects.some((p) => p.repo === r.name && p.release)
        ? await get<Release>(
            "repos/arrifat346afs/" + r.name + "/releases/latest",
          ).catch(() => null)
        : null;
      return {
        name: r.name,
        homepage: r.homepage ? webUrl(r.homepage)?.href : undefined,
        fork: r.fork,
        language: r.language,
        updated: r.updated_at,
        stars: r.stargazers_count,
        forks: r.forks_count,
        tag: release?.tag_name,
        downloads: release?.assets.reduce(
          (sum, a) => sum + a.download_count,
          0,
        ),
      };
    }),
  );
  return {
    items,
    events: events.map((e) => ({
      type: e.type,
      repo: e.repo.name,
      date: e.created_at,
    })),
  };
}
let expires = 0,
  cache: Promise<Awaited<ReturnType<typeof load>> | null> | undefined;
export function snapshot() {
  if (!cache || Date.now() > expires) {
    expires = Date.now() + 900000;
    cache = load().catch(() => null);
  }
  return cache;
}
