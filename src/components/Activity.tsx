import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Globe,
  MessageSquare,
  Star,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { projects } from "../data/projects";
import { gitInfo } from "../server/github";
import { github } from "../data/profile";
export default function Activity() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <Feed />
    </QueryClientProvider>
  );
}

const actions: Record<string, [string, LucideIcon]> = {
  PublicEvent: ["Made public", Globe],
  WatchEvent: ["Starred", Star],
  PushEvent: ["Pushed to", GitCommitHorizontal],
  CreateEvent: ["Created in", GitBranch],
  DeleteEvent: ["Deleted a ref in", GitBranch],
  ForkEvent: ["Forked", GitFork],
  ReleaseEvent: ["Published a release in", Tag],
  PullRequestEvent: ["Pull request in", GitPullRequest],
  IssueCommentEvent: ["Commented on", MessageSquare],
  IssuesEvent: ["Issue activity in", MessageSquare],
};
const date = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const eventTime = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
const pageSize = 3;
function Feed() {
  const { data, isPending } = useQuery({
    queryKey: ["github"],
    queryFn: () => gitInfo(),
    staleTime: 900000,
    retry: false,
    enabled: typeof window !== "undefined",
  });

  const [fork, setFork] = useState(false);
  const [page, setPage] = useState(0);
  const items = data?.items.filter((r) => r.fork === fork) ?? [];
  const pages = Math.ceil(items.length / pageSize);
  const current = Math.min(page, Math.max(0, pages - 1));
  const owner = github.split("/").pop();
  return (
    <section id="github" className="wrap section activity">
      <div className="sectionhead">
        <h2>GitHub activity</h2>
        <a href={github}>
          View GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      {!data ? (
        <div
          className="activity-panel feed-status"
          role="status"
          aria-busy={isPending}
        >
          <GitBranch className="accent" />
          {isPending ? (
            "Loading public activity…"
          ) : (
            <>
              <p>Live activity is unavailable. Browse the source on GitHub.</p>
              <div className="links">
                {projects.slice(0, 3).map((p) => (
                  <a href={p.source ?? github + "/" + p.repo} key={p.slug}>
                    {p.name}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="activity-grid">
          <div className="activity-panel">
            <div className="feed-head">
              <h3>Recent activity</h3>
            </div>
            <ul>
              {data.events.slice(0, 4).map((e, i) => {
                const [action, Icon] = actions[e.type] ?? [
                  "Activity in",
                  GitBranch,
                ];
                return (
                  <li key={i}>
                    <a
                      className="event-row"
                      href={"https://github.com/" + e.repo}
                    >
                      <span className="event-icon">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="feed-meta">{action}</div>
                        <div className="feed-name">
                          {e.repo.startsWith(owner + "/")
                            ? e.repo.split("/")[1]
                            : e.repo}
                        </div>
                      </div>
                      <time dateTime={e.date}>
                        {eventTime.format(new Date(e.date))}
                      </time>
                    </a>
                  </li>
                );
              })}
            </ul>
            {!data.events.length && (
              <p className="py-6">No recent activity to show.</p>
            )}
          </div>
          <div className="activity-panel">
            <div className="feed-head">
              <h3>Repositories</h3>
              <div
                className="repo-filter"
                role="group"
                aria-label="Repository type"
              >
                {[false, true].map((value) => (
                  <button
                    key={String(value)}
                    aria-pressed={fork === value}
                    onClick={() => {
                      setFork(value);
                      setPage(0);
                    }}
                  >
                    {value ? "Forks" : "Originals"}
                  </button>
                ))}
              </div>
            </div>
            <div aria-live="polite">
              {items
                .slice(current * pageSize, (current + 1) * pageSize)
                .map((r) => (
                  <div key={r.name} className="repo-row">
                    <div className="min-w-0">
                      <a className="feed-name" href={github + "/" + r.name}>
                        {r.name}
                        <ArrowUpRight size={14} />
                      </a>
                      <div className="feed-meta">
                        {r.language && <span>{r.language} · </span>}Updated{" "}
                        <time dateTime={r.updated}>
                          {date.format(new Date(r.updated))}
                        </time>
                      </div>
                      {r.tag && (
                        <a
                          className="release-info"
                          href={github + "/" + r.name + "/releases/latest"}
                        >
                          <Tag size={13} />
                          {r.tag}
                          <Download size={13} />
                          {r.downloads?.toLocaleString("en-US")} asset downloads
                        </a>
                      )}
                    </div>
                    <div className="repo-stats">
                      <Star size={15} />
                      {r.stars}
                      <span className="sr-only"> stars</span>
                      <GitFork size={15} />
                      {r.forks}
                      <span className="sr-only"> forks</span>
                    </div>
                  </div>
                ))}
              {!items.length && (
                <p className="py-6">
                  No {fork ? "forks" : "original repositories"} to show.
                </p>
              )}
            </div>
            {pages > 1 && (
              <div className="repo-pages">
                <span>
                  {current * pageSize + 1}–
                  {Math.min((current + 1) * pageSize, items.length)} of{" "}
                  {items.length}
                </span>
                <button
                  aria-label="Previous repositories"
                  disabled={!current}
                  onClick={() => setPage(current - 1)}
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  aria-label="Next repositories"
                  disabled={current + 1 >= pages}
                  onClick={() => setPage(current + 1)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
