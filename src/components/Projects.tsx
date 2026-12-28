import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CodeXml, Download, Globe } from "lucide-react";
import type { ReactNode } from "react";
import { github } from "../data/profile";
import type { Project } from "../data/projects";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

function ResourceLink({
  href,
  title,
  compact,
  children,
}: {
  href: string;
  title: string;
  compact: boolean;
  children: ReactNode;
}) {
  return (
    <Button asChild variant="link" size={compact ? "icon" : "sm"}>
      <a href={href} title={title}>
        {children}
      </a>
    </Button>
  );
}
export function Resources({
  p,
  compact = false,
}: {
  p: Project;
  compact?: boolean;
}) {
  return (
    <div className="links">
      <ResourceLink
        title="Source code"
        href={p.source ?? github + "/" + p.repo}
        compact={compact}
      >
        <CodeXml size={18} />
        <span className={compact ? "sr-only" : undefined}>Source</span>
      </ResourceLink>
      {p.live && (
        <ResourceLink title="Website" href={p.live} compact={compact}>
          {compact ? (
            <>
              <Globe size={18} />
              <span className="sr-only">Website</span>
            </>
          ) : (
            <>
              Website <ArrowUpRight size={18} />
            </>
          )}
        </ResourceLink>
      )}
      {p.release && (
        <ResourceLink
          title="Latest release"
          href={github + "/" + p.repo + "/releases/latest"}
          compact={compact}
        >
          <Download size={18} />
          <span className={compact ? "sr-only" : undefined}>Release</span>
        </ResourceLink>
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
