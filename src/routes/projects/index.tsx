import { createFileRoute } from "@tanstack/react-router";
import ProjectArchive from "../../components/ProjectArchive";
import { name } from "../../data/profile";
import { seo } from "../../data/seo";

export const Route = createFileRoute("/projects/")({
  component: ProjectArchive,
  head: () =>
    seo(
      "/projects",
      "Projects",
      `Explore open-source React applications, AI image tools and Linux desktop software by ${name}.`,
    ),
});
