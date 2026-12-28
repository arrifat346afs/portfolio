import { createServerFn } from "@tanstack/react-start";

export interface GitHubActivity {
  items: {
    name: string;
    homepage?: string;
    fork: boolean;
    language: string | null;
    updated: string;
    stars: number;
    forks: number;
    tag?: string;
    downloads?: number;
  }[];
  events: { type: string; repo: string; date: string }[];
}

export interface ProjectPreview {
  src: string;
  alt: string;
}

export interface GitHubSnapshot {
  activity: GitHubActivity | null;
  previews: { slug: string; preview: ProjectPreview | null }[];
}

export const gitInfo = createServerFn({ method: "GET" }).handler(
  async (): Promise<GitHubSnapshot> => {
    const { snapshot, featuredPreviews } = await import("./github.server");
    const [activity, previews] = await Promise.all([
      snapshot(),
      featuredPreviews(),
    ]);
    return { activity, previews };
  },
);
