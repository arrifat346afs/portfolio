import { useState } from "react";
import { projects } from "../data/projects";
import { ProjectIndex } from "./Projects";
import { Button } from "./ui/button";

export default function ProjectArchive() {
  const [filter, set] = useState("All");
  return (
    <div className="wrap page">
      <small>Open source · {projects.length} projects</small>
      <h1>Projects</h1>
      <div className="actions my-8">
        {["All", "Desktop", "Web", "Hobby"].map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            aria-pressed={filter === f}
            onClick={() => set(f)}
          >
            {f}
          </Button>
        ))}
      </div>
      <ProjectIndex
        items={projects.filter((p) => filter === "All" || p.kind === filter)}
      />
    </div>
  );
}
