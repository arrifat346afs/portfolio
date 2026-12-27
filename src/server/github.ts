import { createServerFn } from "@tanstack/react-start";
export const gitInfo = createServerFn({ method: "GET" }).handler(async () => {
  const { snapshot, featuredPreviews } = await import("./github.server");
  const [activity, previews] = await Promise.all([
    snapshot(),
    featuredPreviews(),
  ]);
  return { activity, previews };
});
