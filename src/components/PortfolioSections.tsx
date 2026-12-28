import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import type { CSSProperties } from "react";
import techIcons from "../assets/tech.svg";
import {
  experience,
  github,
  linkedin,
  milestones,
  name,
  technologies,
} from "../data/profile";
import { Button } from "./ui/button";

const Terrain = lazy(() =>
  import("./Terrain").then(({ Terrain }) => ({ default: Terrain })),
);

function Availability({ className }: { className: string }) {
  return (
    <span className={className}>
      <span className="folio-status-dot" aria-hidden="true" />
      Available for frontend opportunities
    </span>
  );
}

export function Hero() {
  return (
    <section className="folio-wrap folio-hero" aria-labelledby="folio-title">
      <Availability className="folio-availability" />
      <h1 id="folio-title">
        <span>Hi, I’m</span>{" "}
        <i>
          Ar Rifat.
          <svg
            viewBox="0 0 380 23"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path pathLength="1" d="M3 18Q159 -3 376 8Q218 6 110 21" />
          </svg>
        </i>
      </h1>
      <div className="folio-hero-plate">
        <span className="folio-plate-location" aria-hidden="true">
          Sylhet <span>·</span> Bangladesh
        </span>
        <svg
          className="folio-plate-orbit"
          viewBox="0 0 450 490"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="225"
            cy="245"
            rx="163"
            ry="213"
            transform="rotate(31 225 245)"
          />
          <ellipse
            cx="225"
            cy="245"
            rx="163"
            ry="213"
            transform="rotate(-31 225 245)"
          />
          <path d="M42 65h28m-14-14v28m326 317h28m-14-14v28" />
        </svg>
        <figure className="folio-polaroid">
          <img
            src="/rifat.webp"
            width={760}
            height={893}
            alt={`${name} in a blue checked shirt`}
            fetchPriority="high"
          />
          <figcaption>
            in my element <span>✳</span>
          </figcaption>
        </figure>
        <img
          className="folio-tux"
          src="/penguin.svg"
          width={98}
          height={106}
          alt=""
        />
        <div className="folio-portrait-note" aria-hidden="true">
          <svg viewBox="0 0 110 49" fill="none">
            <path d="M4 32c26 21 66 5 62-10-2-10-22-9-19 3 5 17 37 13 59-20M90 8l16-4-1 17" />
          </svg>
          I use Arch, by the way.
        </div>
      </div>
      <div className="folio-introduction">
        <p className="folio-role">
          Frontend engineer <span>&amp;</span>
          <br /> open-source builder.
        </p>
        <p>
          I build thoughtful digital experiences with <strong>React</strong> and{" "}
          <strong>TypeScript</strong>, and create open-source tools that solve
          everyday problems.
        </p>
        <div className="folio-hero-actions">
          <Button asChild>
            <a href="#work">
              Explore my work <ArrowDown size={17} />
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/resume">
              View résumé <ArrowUpRight size={16} />
            </Link>
          </Button>
        </div>
      </div>
      <div className="folio-hero-base">
        <a href="#work" className="folio-caption">
          <ArrowDown size={15} /> Scroll to selected work
        </a>
        <div className="folio-socials">
          <a href={github}>
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={linkedin}>
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <Link to="/contact">
            Contact <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Toolkit() {
  return (
    <section className="folio-toolkit" aria-labelledby="toolkit-title">
      <div className="folio-wrap folio-grid">
        <div className="folio-toolkit-intro">
          <span className="folio-caption">The tools I reach for</span>
          <h2 id="toolkit-title">
            My everyday <i>toolkit.</i>
          </h2>
          <p>
            From browser interfaces to local-first desktop apps, these are the
            tools I tend to build with.
          </p>
        </div>
        <ul className="folio-tools" aria-labelledby="toolkit-title">
          {technologies.map(([label, icon, href, color]) => (
            <li key={icon}>
              <a
                href={href}
                style={{ "--tool-accent": color } as CSSProperties}
              >
                <svg aria-hidden="true">
                  <use href={`${techIcons}#${icon}`} />
                </svg>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LinuxFeature() {
  const [showTerrain, setShowTerrain] = useState(false);
  return (
    <section
      className="folio-wrap folio-grid folio-linux"
      aria-labelledby="linux-title"
    >
      <div className="folio-linux-copy">
        <span className="folio-caption">Field notes / Linux</span>
        <h2 id="linux-title">
          My Linux desktop is a <i>work in progress.</i>
        </h2>
        <p>
          On Linux, a stubborn shortcut or an awkward setting can turn into a
          weekend project. HyprFlow grew out of wanting to adjust my Hyprland
          setup without giving up the parts I manage by hand.
        </p>
        <Button asChild variant="link" size="sm" className="folio-textlink">
          <Link to="/about">
            My setup &amp; tools <ArrowUpRight size={17} />
          </Link>
        </Button>
      </div>
      <figure className="folio-linux-figure">
        <div className="folio-linux-chrome">
          <span aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>hyprland / settings</span>
        </div>
        <Link
          to="/projects/$slug"
          params={{ slug: "hyprflow" }}
          aria-label="HyprFlow case study"
        >
          <img
            src="/projects/hyprflow.webp"
            srcSet="/projects/hyprflow-sm.webp 800w, /projects/hyprflow.webp 1600w"
            sizes="(max-width: 760px) 92vw, 60vw"
            width={1600}
            height={878}
            loading="lazy"
            alt="HyprFlow’s window spacing and border settings beside a tiling preview"
          />
        </Link>
        <figcaption>
          <span>
            <strong>HyprFlow</strong> / A visual editor for Hyprland.
          </span>
          <Link to="/projects/$slug" params={{ slug: "hyprflow" }}>
            Case study <ArrowUpRight size={15} />
          </Link>
        </figcaption>
      </figure>
      <details
        className="folio-terrain"
        onToggle={(event) => setShowTerrain(event.currentTarget.open)}
      >
        <summary>Interactive wireframe</summary>
        {showTerrain && (
          <div className="experiment">
            <section aria-label="Pointer-reactive terrain">
              <Suspense fallback={<p>Loading terrain…</p>}>
                <Terrain />
              </Suspense>
            </section>
          </div>
        )}
      </details>
    </section>
  );
}

const practice = [
  {
    label: "Interactive interfaces & state",
    slug: "ordina",
    project: "Ordina",
  },
  {
    label: "Responsive web, auth & data",
    slug: "descify-web",
    project: "Descify Website",
  },
  { label: "Desktop workflows & APIs", slug: "descify", project: "Descify" },
];

export function Experience() {
  const [{ role, period }] = experience;
  return (
    <section
      id="experience"
      className="folio-wrap folio-experience"
      aria-labelledby="experience-title"
    >
      <div className="folio-grid">
        <div className="folio-experience-copy">
          <span className="folio-caption">Experience / {period}</span>
          <h2 id="experience-title">{role}</h2>
          <p>
            I learned by building React apps and now build for the web and
            Linux. Some projects use AI-assisted implementation; the case
            studies explain what I designed, integrated, or verified.
          </p>
          <div className="folio-socials">
            <Link to="/about">
              About my process <ArrowUpRight size={14} />
            </Link>
            <Link to="/resume">
              View résumé <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="folio-experience-timeline">
          <h3 className="folio-caption">Milestones</h3>
          <ol>
            {milestones.map(({ date, slug, title, detail }) => (
              <li key={slug}>
                <span className="folio-caption">{date}</span>
                <div>
                  <Link to="/projects/$slug" params={{ slug }}>
                    {title} <ArrowUpRight size={14} />
                  </Link>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <ul className="folio-practice" aria-label="Areas of practice">
        {practice.map(({ label, slug, project }) => (
          <li key={slug}>
            <Link to="/projects/$slug" params={{ slug }}>
              <span>{label}</span>
              <strong>
                {project} <ArrowRight size={15} />
              </strong>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ContactClose() {
  return (
    <section className="folio-close" aria-labelledby="contact-title">
      <div className="folio-wrap folio-grid">
        <div className="folio-close-copy">
          <Availability className="folio-caption" />
          <h2 id="contact-title">
            Let’s build something <i>meaningful.</i>
          </h2>
          <p>
            Open to remote frontend roles and collaborations on useful,
            thoughtful software.
          </p>
        </div>
        <div className="folio-close-actions">
          <Button asChild variant="outline">
            <Link to="/contact">
              Get in touch <ArrowUpRight size={16} />
            </Link>
          </Button>
          <div className="folio-socials">
            <a href={linkedin}>
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <Link to="/resume">
              Résumé <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
        <div className="folio-signoff">
          <span>From Sylhet, Bangladesh</span>
          <span>— Rifat</span>
        </div>
      </div>
    </section>
  );
}
