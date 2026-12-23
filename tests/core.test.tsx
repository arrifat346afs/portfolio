// @vitest-environment jsdom
import { expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Demo from "../src/components/Demo";
import { snapshot } from "../src/server/github.server";
import { schema } from "../src/server/api";
it("caches GitHub rate limits", async () => {
  const fetch = vi.fn().mockResolvedValue({ ok: false, status: 403 });
  vi.stubGlobal("fetch", fetch);
  expect(await snapshot()).toBeNull();
  expect(await snapshot()).toBeNull();
  expect(fetch).toHaveBeenCalledTimes(1);
  vi.unstubAllGlobals();
});
it("rejects spam and invalid addresses", () => {
  const data = {
    email: "a@example.org",
    name: "Ada",
    subject: "Work",
    message: "Remote React role",
    website: "",
  };
  expect(schema.safeParse(data).success).toBe(true);
  for (const patch of [
    { email: "bad" },
    { website: "spam" },
    { subject: "a\nb" },
  ])
    expect(schema.safeParse({ ...data, ...patch }).success).toBe(false);
});
it("filters the sample catalog", () => {
  render(<Demo type="catalog" />);
  fireEvent.click(screen.getByLabelText("Installed only"));
  expect(screen.queryByText("Krita")).toBeNull();
  expect(screen.getByText("Inkscape")).toBeTruthy();
});
it("separates forks and counts assets only for the latest release", async () => {
  vi.resetModules();
  const { snapshot } = await import("../src/server/github.server");
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json([
        { name: "Descify", fork: false },
        { name: "Example", fork: true },
      ]),
    )
    .mockResolvedValueOnce(Response.json([]))
    .mockResolvedValueOnce(
      Response.json({
        tag_name: "v3",
        assets: [{ download_count: 4 }, { download_count: 2 }],
      }),
    );
  vi.stubGlobal("fetch", fetch);
  const data = await snapshot();
  expect(data?.items[0].downloads).toBe(6);
  expect(data?.items[1].fork).toBe(true);
  vi.unstubAllGlobals();
});
