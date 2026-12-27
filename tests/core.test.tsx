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
        { name: "Descify", fork: false, homepage: "https://example.com" },
        { name: "Example", fork: true, homepage: "javascript:alert(1)" },
        { name: "Ordina", fork: false, homepage: null },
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
  expect(data?.items[0].homepage).toBe("https://example.com/");
  expect(data?.items[1].fork).toBe(true);
  expect(data?.items[1].homepage).toBeUndefined();
  expect(data?.items[2].homepage).toBeUndefined();
  vi.unstubAllGlobals();
});

it("gets featured screenshots from README images and skips badges and logos", async () => {
  const { featuredPreviews } = await import("../src/server/github.server");
  const fetch = vi.fn(async (url: string) => {
    if (url.includes("/Ordina/")) {
      return new Response(
        '<img src="docs/icon.png" alt="App icon">\n[![Task board](docs/workspace.png)](docs/workspace.png)',
      );
    }
    if (url.includes("/Veyra/")) {
      return new Response('<img src="./ui.png" alt="App screenshot">');
    }
    return new Response("![Build](https://img.shields.io/example.svg)");
  });
  vi.stubGlobal("fetch", fetch);
  try {
    const previews = await featuredPreviews();
    expect(previews).toEqual(
      expect.arrayContaining([
        {
          slug: "ordina",
          preview: {
            src: "https://raw.githubusercontent.com/arrifat346afs/Ordina/HEAD/docs/workspace.png",
            alt: "Task board",
          },
        },
        {
          slug: "veyra",
          preview: {
            src: "https://raw.githubusercontent.com/arrifat346afs/Veyra/HEAD/ui.png",
            alt: "App screenshot",
          },
        },
        { slug: "tuxscale", preview: null },
      ]),
    );
    await featuredPreviews();
    expect(fetch).toHaveBeenCalledTimes(previews.length);
  } finally {
    vi.unstubAllGlobals();
  }
});
