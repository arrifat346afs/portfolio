import techIcons from "../assets/tech.svg";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  Asterisk,
} from "lucide-react";
import * as motion from "motion/react-m";
import { lazy, Suspense, useState } from "react";
import {
  github,
  linkedin,
  name,
  experience,
  technologies,
} from "../data/profile";
import { selectedWork, projects } from "../data/projects";
import { seo } from "../data/seo";
import Activity from "../components/Activity";
import { Resources, Stack } from "../components/Projects";
import { gitInfo } from "../server/github";
const Terrain = lazy(() =>
  import("../components/Terrain").then((m) => ({ default: m.Terrain })),
);
export const Route = createFileRoute("/")({
  head: () => seo("/", "Home"),
  component: HomeRoute,
});
function HomeRoute() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <Home />
    </QueryClientProvider>
  );
}
function Home() {
  const [open, setOpen] = useState(false);
  const { data, isPending } = useQuery({
    queryKey: ["github"],
    queryFn: () => gitInfo(),
    staleTime: 900000,
    refetchInterval: 900000,
    retry: false,
    enabled: typeof window !== "undefined",
  });
  const featured = selectedWork.map((project) => ({
    project,
    homepage: data?.activity?.items.find((repo) => repo.name === project.repo)
      ?.homepage,
    preview: data?.previews.find(({ slug }) => slug === project.slug)?.preview,
    localImage: `/projects/${project.slug}.webp`,
  }));
  return (
    <>
      <section className="wrap intro">
        <div className="intro-copy">
          <div className="available">
            <span className="dot" />
            Open to remote work
          </div>
          <h1>
            Hi, I’m{" "}
            <i>
              {name}
              <svg aria-hidden="true" viewBox="0 0 294 22">
                <path d="M3 18Q112 -2 290 10Q158 4 61 19" />
              </svg>
            </i>
            .
          </h1>
          <p>
            I’m a <strong>frontend engineer</strong> from Sylhet, Bangladesh. I build
            with React, tinker with Linux, and make open-source tools for the
            things I do every day.
          </p>
          <div className="intro-links">
            <Link to="/contact" className="btn primary">
              <Mail />
              Get in touch
            </Link>
            <a href={github}>
              <svg
                width="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.23.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.19 3.2.91.1-.71.38-1.19.7-1.46-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.14-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.71.77 1.14 1.75 1.14 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.01c0 .3.2.64.76.53A11 11 0 0 0 12 1" />
              </svg>{" "}
              GitHub
            </a>
            <a href={linkedin}>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="17"
                fill="currentColor"
              >
                <path
                  d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1ZM5 9v10h3V9zm1.5-4.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9v10h3v-5.5c0-2.6 3.4-2.7 3.4 0V19h3v-6.4c0-4.8-4.7-4.5-6.4-2.4V9Z"
                  fillRule="evenodd"
                />
              </svg>
              LinkedIn
            </a>
            <Link to="/resume">
              <Download size={17} />
              Résumé
            </Link>
          </div>
        </div>
        <div className="portrait">
          <svg className="rays" aria-hidden="true" viewBox="0 0 70 80">
            <path d="M10 36L21 5M26 48Q42 30 56 24M33 65L65 61" />
          </svg>
          <figure className="print">
            <img
              className="photo"
              src="/rifat.webp"
              width="760"
              height="893"
              alt="Ar Rifat in a blue checked shirt"
              fetchPriority="high"
            />
            <figcaption>
              in my element <span>✳</span>
            </figcaption>
          </figure>
          <img
            className="penguin"
            src="/penguin.svg"
            width="98"
            height="106"
            alt=""
          />
          <svg className="scribble" aria-hidden="true" viewBox="0 0 160 92">
            <path d="M5 70C52 85 101 12 66 19C29 27 80 106 151 15M125 22L152 11L150 39" />
          </svg>
        </div>
      </section>
      <section className="wrap technology-strip" aria-label="Tech stack">
        <h2>Tech stack</h2>
        <ul>
          {technologies.map(
            ([label, icon, href, backgroundColor, color = "#fff"]) => (
              <li key={icon}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor, color }}
                >
                  <svg
                    width="15"
                    height="15"
                    fill={icon === "react" ? "#61dafb" : "currentColor"}
                    aria-hidden="true"
                  >
                    <use href={`${techIcons}#${icon}`} />
                  </svg>
                  {label}
                </a>
              </li>
            ),
          )}
        </ul>
      </section>
      <section id="work" className="wrap section">
        <div className="sectionhead">
          <h2>
            <Asterisk aria-hidden="true" />
            Projects
          </h2>
          <Link to="/projects">
            All projects <ArrowRight size={17} />
          </Link>
        </div>
        {featured.map(({ project: p, homepage, preview, localImage }, i) => (
          <motion.article
            key={p.slug}
            className={"chapter " + p.slug}
            initial={false}
            whileInView={{ y: [12, 0] }}
            viewport={{ once: true, amount: 0.18 }}
          >
            <div className="chapter-text">
              <small>
                0{i + 1} <span /> {p.kind} application
              </small>
              <h3>
                <Link to="/projects/$slug" params={{ slug: p.slug }}>
                  <img
                    alt=""
                    width="46"
                    height="46"
                    loading="lazy"
                    src={p.icon}
                  />
                  {p.name}
                </Link>
              </h3>
              <p>{p.story}</p>
              <Link
                className="story-link"
                to="/projects/$slug"
                params={{ slug: p.slug }}
              >
                Read case study <ArrowRight size={16} />
              </Link>
              <Resources p={{ ...p, live: homepage }} compact />
            </div>
            <Link
              className="preview"
              to="/projects/$slug"
              params={{ slug: p.slug }}
              aria-label={
                p.name + " case study, built with " + p.stack.join(", ")
              }
            >
              <img
                key={preview?.src}
                loading="lazy"
                src={preview?.src ?? localImage}
                srcSet={
                  preview
                    ? undefined
                    : `/projects/${p.slug}-sm.webp 800w, ${localImage} 1600w`
                }
                sizes="(max-width:760px) 90vw, 610px"
                width="1600"
                height="900"
                alt={preview?.alt || p.alt}
                referrerPolicy="no-referrer"
                onError={({ currentTarget: image }) => {
                  if (!preview) return;
                  if (image.getAttribute("src") === localImage) return;
                  image.alt = p.alt;
                  image.src = localImage;
                }}
              />
              <div className="shot-stack">
                <Stack p={p} />
              </div>
            </Link>
          </motion.article>
        ))}
      </section>
      <section className="wrap section notebook">
        <div>
          <small>Off the clock</small>
          <h2>
            My Linux desktop is a <i>work in progress.</i>
          </h2>
          <p>
            What I love about Linux is that I can change almost anything.
            Sometimes that means tweaking a shortcut. Sometimes it means writing
            a plugin. I share the code so someone else can take it in a
            different direction.
          </p>
          <p>
            Right now I’m learning Rust, GPUI and egui by building tools I use
            myself.
          </p>
        </div>
        <div>
          <small>Experiments & side projects</small>
          {projects
            .filter((p) => p.kind === "Hobby")
            .map((p) => (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }}>
                {p.name}
                <ArrowUpRight />
              </Link>
            ))}
          <details onToggle={(e) => setOpen(e.currentTarget.open)}>
            <summary>
              Interactive wireframe <span>{open ? "−" : "+"}</span>
            </summary>
            {open && (
              <section className="experiment">
                <Suspense fallback="Loading…">
                  <Terrain />
                </Suspense>
              </section>
            )}
          </details>
          <Link to="/about">
            My setup & tools <ArrowRight />
          </Link>
        </div>
      </section>
      <section id="experience" className="wrap section notebook">
        <div>
          <h2>Experience</h2>
          <small className="mt-5">{experience[0].period}</small>
        </div>
        <div>
          <h3>{experience[0].role}</h3>
          <p>{experience[0].description}</p>
          <Link to="/about">
            More about me <ArrowRight />
          </Link>
        </div>
      </section>
      <Activity data={data?.activity} isPending={isPending} />
      <section className="wrap farewell">
        <h2>Have something in mind?</h2>
        <Link to="/contact">
          Let’s talk <ArrowUpRight />
        </Link>
      </section>
    </>
  );
}
