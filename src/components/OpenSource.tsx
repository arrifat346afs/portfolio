import { ArrowUpRight, Download, GitBranch, Tag } from "lucide-react";
import { github } from "../data/profile";
import { projects } from "../data/projects";
import type { GitHubSnapshot } from "../server/github";
import Activity from "./Activity";
import { Button } from "./ui/button";

const selections = ["descify", "ordina", "veyra", "tuxscale"].map((slug) =>
  projects.find((project) => project.slug === slug)!,
);

export default function OpenSource({
  data,
  isPending,
}: {
  data?: GitHubSnapshot["activity"];
  isPending: boolean;
}) {
  const hasRepos = !!data?.items.length;
  return (
    <section
      id="github"
      className="folio-wrap folio-open-source"
      aria-labelledby="open-source-title"
    >
      <div className="folio-open-header">
        <div>
          <span className="folio-caption">
            <GitBranch size={15} /> Open source / GitHub
          </span>
          <h2 id="open-source-title">
            Building in <i>public.</i>
          </h2>
        </div>
        <Button asChild variant="link" size="sm" className="folio-textlink">
          <a href={github}>
            View GitHub profile <ArrowUpRight size={17} />
          </a>
        </Button>
      </div>
      <ul className="folio-release-list">
        {selections.map((project) => {
          const repo = data?.items.find(({ name }) => name === project.repo);
          const url = project.source ?? `${github}/${project.repo}`;
          return (
            <li key={project.slug}>
              <div className="folio-repo">
                <img
                  src={project.icon}
                  width={36}
                  height={36}
                  loading="lazy"
                  alt=""
                />
                <div>
                  <a href={url}>
                    {project.name} <ArrowUpRight size={15} />
                  </a>
                  <p>{project.description}</p>
                </div>
              </div>
              {repo?.tag ? (
                <a className="folio-release" href={`${url}/releases/latest`}>
                  <Tag size={14} /> {repo.tag}
                </a>
              ) : (
                <span className="folio-release">
                  {repo?.language ?? project.stack[0]}
                </span>
              )}
              {repo?.downloads != null && repo.downloads > 0 && (
                <span className="folio-downloads">
                  <Download size={14} />{" "}
                  {repo.downloads.toLocaleString("en-US")} latest-release
                  downloads
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {!hasRepos && (
        <p className="folio-feed-status" role="status" aria-busy={isPending}>
          {isPending
            ? "Loading repository and release data…"
            : data
              ? "No public repositories were returned. Selected source links are above."
              : "Live GitHub data is unavailable. Selected source links are above."}
        </p>
      )}
      {hasRepos && (
        <details className="folio-feed-details">
          <summary>Browse repositories and recent activity</summary>
          <Activity data={data} />
        </details>
      )}
    </section>
  );
}
