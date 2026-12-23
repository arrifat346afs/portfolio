import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Cards } from "../components/Projects";
import { projects } from "../data/projects";
import { seo } from "../data/seo";
export const Route = createFileRoute("/projects/")({
  component: Projects,
  head: () =>
    seo(
      "/projects",
      "Projects",
      "Explore open-source React applications, AI image tools and Linux desktop software by Abdur Rahman Rifat.",
    ),
});
function Projects() {
  const [filter, set] = useState("All");
  return (
    <div className="wrap page">
      <small>Open source</small>
      <h1>Projects</h1>
      <div className="actions my-8">
        {["All", "Desktop", "Web", "Hobby"].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            className={"btn " + (filter === f ? "primary" : "")}
            onClick={() => set(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <Cards
        items={projects.filter((p) => filter === "All" || p.kind === filter)}
      />
    </div>
  );
}
