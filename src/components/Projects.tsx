import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CodeXml, Download, Globe } from "lucide-react";

import { github } from "../data/profile";
import type { Project } from "../data/projects";
import { Badge } from "./ui/badge";
export function Resources({
  p,
  compact = false,
}: {
  p: Project;
  compact?: boolean;
}) {
  return (
    <div className="links">
      <a title="Source code" href={p.source ?? github + "/" + p.repo}>
        <CodeXml />
        <span className={compact ? "sr-only" : ""}>Source</span>
      </a>
      {p.live && (
        <a title="Website" href={p.live}>
          {compact ? (
            <>
              <Globe />
              <span className="sr-only">Website</span>
            </>
          ) : (
            <>
              Website <ArrowUpRight />
            </>
          )}
        </a>
      )}
      {p.release && (
        <a
          title="Latest release"
          href={github + "/" + p.repo + "/releases/latest"}
        >
          <Download />
          <span className={compact ? "sr-only" : ""}>Release</span>
        </a>
      )}
    </div>
  );
}
export function Stack({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {p.stack.map((s) => (
        <Badge key={s}>{s}</Badge>
      ))}
    </div>
  );
}
export function ProjectIndex({ items }: { items: Project[] }) {
  return (
    <div className="archive">
      {items.map((p) => (
        <article key={p.slug} className="archive-row">
          <Link
            className="archive-image"
            to="/projects/$slug"
            params={{ slug: p.slug }}
            aria-label={p.name + " case study"}
          >
            <img
              loading="lazy"
              src={"/projects/" + p.slug + "-sm.webp"}
              width="800"
              height="450"
              alt={p.alt}
            />
          </Link>
          <div>
            <small>{p.kind === "Hobby" ? "Shell plugin" : p.kind}</small>
            <h2>
              <Link to="/projects/$slug" params={{ slug: p.slug }}>
                {p.name} <ArrowUpRight size={22} />
              </Link>
            </h2>
            <p>{p.description}</p>
            <div className="index-stack">{p.stack.join(" · ")}</div>
          </div>
          <Resources p={p} compact />
        </article>
      ))}
    </div>
  );
}
