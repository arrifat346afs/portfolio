import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Download,
  Globe,
} from "lucide-react";
import * as motion from "motion/react-m";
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
export function Cards({ items }: { items: Project[] }) {
  return (
    <div className="project-grid">
      {items.map((p) => (
        <motion.article
          key={p.slug}
          initial={false}
          whileInView={{ y: [8, 0] }}
          viewport={{ once: true }}
          className="card"
        >
          <Link
            className="shot"
            aria-label={
              p.name + " case study, built with " + p.stack.join(", ")
            }
            to="/projects/$slug"
            params={{ slug: p.slug }}
          >
            <img
              loading="lazy"
              width="1600"
              height="900"
              alt={p.alt}
              src={"/projects/" + p.slug + ".webp"}
              srcSet={
                "/projects/" +
                p.slug +
                "-sm.webp 800w, /projects/" +
                p.slug +
                ".webp 1600w"
              }
              sizes="(max-width:680px) 82vw, (max-width:1020px) 40vw, 340px"
            />
            <div className="shot-stack">
              <Stack p={p} />
            </div>
          </Link>
          <div className="copy">
            {p.kind === "Hobby" && <small>Hobby project</small>}
            <h3>
              <Link to="/projects/$slug" params={{ slug: p.slug }}>
                {p.icon && (
                  <img
                    width="32"
                    height="32"
                    loading="lazy"
                    src={p.icon}
                    alt=""
                  />
                )}
                {p.name}
              </Link>
            </h3>
            <p>{p.description}</p>
            <div className="mt-auto flex items-center justify-between gap-2 text-sm">
              <Link
                className="accent inline-flex gap-2 items-center"
                to="/projects/$slug"
                params={{ slug: p.slug }}
              >
                Case study <ArrowRight size={16} />
              </Link>
              <Resources p={p} compact />
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
