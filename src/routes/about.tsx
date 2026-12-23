import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { experience, milestones, skills } from "../data/profile";
import { seo } from "../data/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "/about",
      "About",
      "My path from React search interfaces to open-source desktop applications on Linux.",
    ),
  component: About,
});

function About() {
  return (
    <div className="page wrap">
      <section className="grid items-center gap-6 pb-12 md:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <small>
            <MapPin /> Bangladesh
          </small>
          <h1>About me</h1>
          <p className="mt-6 text-lg md:text-xl">
            <strong className="text-(--text) font-medium">
              I’m Abdur Rahman Rifat, a frontend engineer based in Bangladesh.
            </strong>{" "}
            I’ve been working with React since February 2025, building web and
            desktop applications with React, TypeScript, and Rust.
          </p>
          <p className="my-5">
            I enjoy building open-source software, exploring Linux desktop
            development, and using AI-assisted tools to solve practical
            engineering problems.
          </p>
          <p>
            I’m a fourth-year undergraduate at National University, Bangladesh,
            and I’m looking for remote roles building React applications.
          </p>
          <div className="actions mt-7">
            <Link to="/resume" className="btn primary">
              <FileText />
              View resume
            </Link>
            <Link to="/contact" className="btn">
              Get in touch
              <ArrowUpRight />
            </Link>
          </div>
        </div>
        <img
          className="w-full max-w-lg justify-self-center"
          width="460"
          height="340"
          src="/workstation.svg"
          alt=""
        />
      </section>
      <section className="about-row">
        <h2>Experience</h2>
        <div>
          {experience.map((e) => (
            <div key={e.role}>
              <small>{e.period}</small>
              <h3 className="my-3 text-2xl">{e.role}</h3>
              <p>{e.description}</p>
            </div>
          ))}
          <ol className="mt-8 ml-1">
            {milestones.map(({ date, slug, title, detail }) => (
              <li
                key={slug}
                className="relative border-l border-(--line) pl-6 pb-6 last:pb-0 last:border-transparent"
              >
                <span className="dot absolute top-1 -left-2" />
                <small>{date}</small>
                <Link
                  className="my-1 inline-flex items-center gap-1 text-lg font-medium"
                  to="/projects/$slug"
                  params={{ slug }}
                >
                  {title}
                  <ArrowUpRight size={16} />
                </Link>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="about-row">
        <h2>Tools and skills</h2>
        <dl className="grid gap-6">
          {Object.entries(skills).map(([key, value]) => (
            <div key={key}>
              <dt className="mb-2 font-medium">{key}</dt>
              <dd className="flex flex-wrap gap-2">
                {value.split(", ").map((tool) => (
                  <Badge className="text-sm" key={tool}>
                    {tool}
                  </Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="about-row">
        <h2>How I use AI when coding</h2>
        <p className="text-lg">
          I use T3 Code, OpenCode, and OpenAI Codex to help me write code and
          track down bugs. I break a feature into small steps, explain how each
          part should work, and share the relevant project files. I review the
          suggested changes and try the feature myself. If something goes wrong,
          I find out why, fix it, and test it again.
        </p>
      </section>
    </div>
  );
}
