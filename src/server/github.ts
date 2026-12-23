import { createServerFn } from "@tanstack/react-start";
export const gitInfo = createServerFn({ method: "GET" }).handler(async () =>
  (await import("./github.server")).snapshot(),
);
