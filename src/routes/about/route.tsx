import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";

import { Button } from "../../components/ui/button";
import { experience, milestones, name, skills } from "../../data/profile";
import { seo } from "../../data/seo";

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
    <div className="page wrap about">
      <section className="grid items-center gap-6 pb-14 md:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <small>
            <MapPin /> Sylhet, Bangladesh
          </small>
          <h1 className="mt-3">
            About <i>me</i>
          </h1>
          <p className="mt-6 text-lg md:text-xl">
            <strong className="text-(--text) font-medium">
              I’m {name}, a self-taught frontend engineer.
            </strong>{" "}
            I started building with React in February 2025. These days I split
            my time between web apps and tools for my Linux desktop.
          </p>
          <p className="my-5">
            I built both the Descify desktop app and its{" "}
            <Link
              className="accent underline underline-offset-4"
              to="/projects/$slug"
              params={{ slug: "descify-web" }}
            >
              website
            </Link>
            . For the site, I wanted people to see what editing a batch of
            images looks like before downloading the app.
          </p>
          <p>
            I’m looking for remote frontend roles working with React and
            TypeScript.
          </p>
          <div className="actions mt-7">
            <Button asChild variant="outline">
              <Link to="/resume">
                <FileText size={18} aria-hidden="true" />
                View résumé
              </Link>
            </Button>
            <Button asChild>
              <Link to="/contact">
                Get in touch
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <img
          className="workstation w-full max-w-lg justify-self-center"
          width="460"
          height="340"
          src="/workstation.svg"
          fetchPriority="high"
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
          <ol className="milestones mt-8">
            {milestones.map(({ date, slug, title, detail }) => (
              <li
                key={slug}
                className="border-t border-(--line) py-5 last:pb-0"
              >
                <small>{date}</small>
                <Link
                  className="inline-flex items-center gap-1 text-xl font-medium"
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
        <h2>
          Tools <i>&amp;</i> skills
        </h2>
        <dl className="tool-list">
          {Object.entries(skills).map(([key, value]) => (
            <div key={key}>
              <dt className="font-medium">{key}</dt>
              <dd className="text-(--sub)">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="about-row">
        <h2>
          How I use <i>AI</i>
        </h2>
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
