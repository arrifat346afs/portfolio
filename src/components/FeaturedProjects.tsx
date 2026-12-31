import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";
import type { GitHubSnapshot, ProjectPreview } from "../server/github";
import { Resources } from "./Projects";
import { Button } from "./ui/button";

const [descify, ordina, descifyWeb, ...collection] = [
  "descify",
  "ordina",
  "descify-web",
  "tuxscale",
  "veyra",
  "appvault",
  "media-player",
  "systempulse",
].map((slug) => projects.find((project) => project.slug === slug)!);

const captureSize: Record<string, readonly [width: number, height: number]> = {
  descify: [1779, 1090],
  ordina: [1600, 1000],
  "descify-web": [1440, 810],
};

function liveProject(project: Project, data: GitHubSnapshot | undefined) {
  const homepage = data?.activity?.items.find(
    (repo) => repo.name === project.repo,
  )?.homepage;
  return homepage ? { ...project, live: homepage } : project;
}

function projectPreview(project: Project, data: GitHubSnapshot | undefined) {
  return data?.previews.find(({ slug }) => slug === project.slug)?.preview;
}

export default function FeaturedProjects({ data }: { data?: GitHubSnapshot }) {
  return (
    <section
      id="work"
      className="folio-wrap folio-work"
      aria-labelledby="work-title"
    >
      <div className="folio-work-heading">
        <div>
          <span className="folio-caption">01 / Project index</span>
          <h2 id="work-title">
            Selected <i>work.</i>
          </h2>
        </div>
        <div>
          <p>Software I wanted to exist.</p>
          <Button asChild variant="link" size="sm" className="folio-textlink">
            <Link to="/projects">
              View all projects <ArrowUpRight size={17} />
            </Link>
          </Button>
        </div>
      </div>

      <article className="folio-flagship descify">
        <div className="folio-flagship-top">
          <div>
            <span className="folio-caption">01 / Desktop application</span>
            <h3>
              <img src={descify.icon} width={54} height={54} alt="" /> Descify
            </h3>
          </div>
          <p>
            Batch-generate metadata for stock images, review every draft, then
            export it in the format you need.
          </p>
        </div>
        <div className="folio-flagship-stage">
          <ProjectImage
            project={descify}
            sizes="(max-width: 760px) 88vw, (max-width: 1440px) 79vw, 1170px"
          />
        </div>
        <ol className="folio-workflow" aria-label="Descify workflow">
          <li>
            <span>01</span> Import a batch
          </li>
          <li>
            <span>02</span> Generate &amp; review
          </li>
          <li>
            <span>03</span> Export metadata
          </li>
        </ol>
        <div className="folio-flagship-base">
          <StackLine project={descify} />
          <div className="folio-project-actions">
            <CaseLink project={descify} />
            <Resources p={liveProject(descify, data)} />
          </div>
        </div>
      </article>

      <div className="folio-pair folio-grid">
        <article className="folio-secondary ordina">
          <div className="folio-project-kicker folio-caption">
            <span>02 / Desktop workspace</span>
            <span>Local-first</span>
          </div>
          <div className="folio-secondary-stage">
            <ProjectImage
              project={ordina}
              preview={projectPreview(ordina, data)}
              sizes="(max-width: 760px) 90vw, 52vw"
            />
          </div>
          <ProjectCopy project={ordina} data={data}>
            Tasks, notes, calendars and bookmarks in one local-first workspace.
            React and Zustand keep the views connected without depending on an
            account or cloud sync.
          </ProjectCopy>
        </article>
        <article className="folio-secondary descify-web">
          <div className="folio-project-kicker folio-caption">
            <span>03 / On the web</span>
            <span>Product site</span>
          </div>
          <div className="folio-secondary-stage">
            <ProjectImage
              project={descifyWeb}
              preview={projectPreview(descifyWeb, data)}
              sizes="(max-width: 760px) 90vw, 35vw"
            />
          </div>
          <ProjectCopy project={descifyWeb} data={data}>
            The responsive Next.js site behind Descify, from the animated
            product introduction to GitHub downloads, with Better Auth and
            Postgres integration.
          </ProjectCopy>
        </article>
      </div>

      <div className="folio-collection">
        <div className="folio-collection-heading">
          <h3>Smaller open-source projects</h3>
          <Button asChild variant="link" size="sm" className="folio-textlink">
            <Link to="/projects">
              Complete archive <ArrowUpRight size={16} />
            </Link>
          </Button>
        </div>
        <ul>
          {collection.map((project) => (
            <li key={project.slug}>
              <Link to="/projects/$slug" params={{ slug: project.slug }}>
                <div className="folio-collection-shot">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`/projects/${project.slug}-sm.webp`}
                    width={800}
                    height={450}
                    alt=""
                  />
                </div>
                <span className="folio-collection-name">
                  {project.name} <ArrowUpRight size={16} />
                </span>
                <span className="folio-caption">
                  {project.kind === "Hobby" ? "Shell widget" : "Desktop app"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectImage({
  project,
  preview,
  sizes,
}: {
  project: Project;
  preview?: ProjectPreview | null;
  sizes: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const remote = preview?.src !== failedSrc ? preview : null;
  const local = `/projects/${project.slug}.webp`;
  const [width, height] = captureSize[project.slug];
  return (
    <Link
      className="folio-project-image"
      to="/projects/$slug"
      params={{ slug: project.slug }}
      aria-label={`${project.name} case study preview`}
    >
      <img
        src={remote?.src ?? local}
        srcSet={
          remote
            ? undefined
            : `/projects/${project.slug}-sm.webp 800w, ${local} ${width}w`
        }
        sizes={sizes}
        width={width}
        height={height}
        alt={remote?.alt || project.alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={remote ? () => setFailedSrc(remote.src) : undefined}
      />
      <span className="folio-image-arrow" aria-hidden="true">
        <ArrowUpRight size={22} />
      </span>
    </Link>
  );
}

function ProjectCopy({
  project,
  data,
  children,
}: {
  project: Project;
  data?: GitHubSnapshot;
  children: string;
}) {
  return (
    <div className="folio-project-copy">
      <h3>{project.name}</h3>
      <p>{children}</p>
      <StackLine project={project} />
      <div className="folio-project-actions">
        <CaseLink project={project} />
        <Resources p={liveProject(project, data)} compact />
      </div>
    </div>
  );
}

function CaseLink({ project }: { project: Project }) {
  return (
    <Button asChild variant="link" size="sm" className="folio-textlink">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={`Read case study: ${project.name}`}
      >
        Read case study <ArrowRight size={16} />
      </Link>
    </Button>
  );
}

function StackLine({ project }: { project: Project }) {
  return (
    <p className="folio-stack" aria-label="Technologies">
      {project.stack.join(" / ")}
    </p>
  );
}
