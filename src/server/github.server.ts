import { projects } from "../data/projects";
type Repo = {
  name: string;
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
