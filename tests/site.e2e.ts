import { test, expect } from "@playwright/test";
import { projects } from "../src/data/projects";
const featured = [
  "Descify",
  "Ordina",
  "TuxScale",
  "Veyra",
  "AppVault",
  "Descify Website",
];
test("navigation, keyboard, theme and filtering", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.getByLabel("Toggle theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass("light");
  await page.getByRole("navigation").getByText("Projects").click();
  await expect(
    page.locator(`.archive-row:nth-child(-n+${featured.length}) h2`),
  ).toHaveText(featured);
  await page.getByRole("button", { name: "Web" }).click();
  await expect(page.locator("article")).toHaveCount(2);
  await page.getByText("Movie Search", { exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Movie Search");
});
test("mobile menu and tablet layout", async ({ page }) => {
  for (const width of [375, 820, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
    if (width === 375) {
      await page.getByLabel("Toggle navigation").click();
      await page.getByRole("navigation").getByText("About").click();
      await expect(page.locator("h1")).toHaveText("About me");
    }
  }
});
test("contact validation and resume download", async ({ page }) => {
  await page.goto("/contact");
  await page
    .getByRole("button", { name: /Open email draft|Send message/ })
    .click();
  await expect(page.getByText("Enter a valid email")).toBeVisible();
  await page.goto("/resume");
  const download = page.waitForEvent("download");
  await page.getByText("Download resume").click();
  expect((await download).suggestedFilename()).toBe("resume.pdf");
});
test("project routes, screenshots, internal links and 404", async ({
  page,
  request,
}) => {
  const links = new Set<string>(["/robots.txt", "/sitemap.xml"]);
  for (const path of [
    "/",
    "/projects",
    "/contact",
    "/about",
    "/resume",
    ...projects.map((p) => "/projects/" + p.slug),
  ]) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    for (const link of await page
      .locator('a[href^="/"],img')
      .evaluateAll((nodes) =>
        nodes.map((n) => n.getAttribute("href") || n.getAttribute("src")),
      ))
      if (link) links.add(link);
  }
  for (const link of links)
    expect((await request.get(link)).ok(), link).toBe(true);
  for (const path of ["/missing", "/projects/missing"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByText("Page not found")).toBeVisible();
  }
});
test("gallery and demos", async ({ page }) => {
  for (const slug of ["descify", "tuxscale", "appvault"]) {
    await page.goto("/projects/" + slug);
    await page.getByRole("button", { name: "Try interactive demo" }).click();
    if (slug === "descify") {
      await page.getByAltText(/Image preview/).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      await page.getByAltText("Microscope", { exact: true }).click();
      await page.getByLabel("title", { exact: true }).fill("New title");
      await expect(page.getByText("Export CSV")).toHaveAttribute(
        "href",
        /New%20title/,
      );
    } else if (slug === "tuxscale") {
      const range = page.getByLabel("Comparison divider");
      await range.press("ArrowRight");
      await expect(range).toHaveValue("51");
    } else {
      await page.getByLabel("Search apps").fill("krita");
      await page.getByText("Install", { exact: true }).click();
      await expect(page.getByText("Remove")).toBeVisible();
    }
  }
});
test("project stacks on hover, keyboard focus and touch", async ({
  page,
  browser,
}) => {
  await page.goto("/");
  const card = page.locator(".chapter").first();
  const stack = card.locator(".shot-stack");
  await expect(stack).toHaveCSS("opacity", "0");
  await card.locator(".preview").hover();
  await expect(stack).toHaveCSS("opacity", "1");
  await page.mouse.move(0, 0);
  await expect(stack).toHaveCSS("opacity", "0");
  await card.locator(".preview").focus();
  await expect(stack).toHaveCSS("opacity", "1");
  const mobile = await browser.newPage({
    hasTouch: true,
    viewport: { width: 375, height: 800 },
  });
  await mobile.goto("/projects");
  await mobile.getByRole("button", { name: "Hobby" }).tap();
  await expect(mobile.locator(".archive-row")).toHaveCount(2);
  await expect(mobile.getByText("QML")).toBeVisible();
  await expect(mobile.getByText("Luau")).toBeVisible();
  await mobile.goto("/");
  await expect(mobile.locator(".shot-stack").first()).toHaveCSS("opacity", "1");
  await mobile.close();
});

test("selected work and profile links", async ({ page }) => {
  const preview =
    "https://raw.githubusercontent.com/example/Ordina/HEAD/board.png";
  await page.route("**/_serverFn/**", (route) =>
    route.fulfill({
      json: {
        result: {
          activity: {
            items: [
              {
                name: "Ordina",
                homepage: "https://ordina.example/",
                fork: false,
                updated: "2026-12-27T00:00:00Z",
              },
            ],
            events: [],
          },
          previews: [
            { slug: "ordina", preview: { src: preview, alt: "Task board" } },
          ],
        },
      },
    }),
  );
  await page.route(preview, (route) => route.abort());
  const previewRequest = page.waitForRequest(preview);
  await page.goto("/");
  await expect(
    page.locator("#work").getByRole("heading", { name: "Projects", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#work h3")).toHaveText(featured);
  await expect(page.locator('.ordina a[title="Source code"]')).toHaveAttribute(
    "href",
    "https://github.com/arrifat346afs/Ordina",
  );
  const websites = page.locator('#work a[title="Website"]');
  await expect(websites).toHaveCount(1);
  await expect(websites).toHaveAttribute("href", "https://ordina.example/");
  await page.locator(".ordina .preview img").scrollIntoViewIfNeeded();
  await previewRequest;
  await expect(page.locator(".ordina .preview img")).toHaveAttribute(
    "src",
    "/projects/ordina.webp",
  );
  await page.unroute("**/_serverFn/**");
  await expect(
    page.locator(".intro a", { hasText: "LinkedIn" }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/abdur-rahman-rifat-429797272/",
  );
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page).toHaveURL(/contact$/);
  await page.getByRole("link", { name: "Rifat home" }).click();
  await page.getByRole("link", { name: "Résumé", exact: true }).click();
  await expect(page).toHaveURL(/resume$/);
});
test("wireframe experiment responds to the pointer, pauses and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByText("Interactive wireframe").click();
  const canvas = page.locator(".terrain canvas");
  await expect(canvas).toBeVisible();
  await canvas.scrollIntoViewIfNeeded();
  const pixels = () =>
    canvas.evaluate((node) => {
      const c = node as HTMLCanvasElement;
      const data = c
        .getContext("2d")!
        .getImageData(c.width / 2, c.height * 0.64, 32, 32).data;
      return data.reduce((sum, value, i) => sum + (i % 4 === 1 ? value : 0), 0);
    });
  const start = await pixels();
  await expect.poll(pixels).not.toBe(start);
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.64);
  await expect.poll(pixels).toBeGreaterThan(32000);
  await page.getByLabel("Pause background animation").click();
  const still = await pixels();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.5);
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
      ),
  );
  expect(await pixels()).toEqual(still);
  await page.getByLabel("Play background animation").click();
  await expect.poll(pixels).not.toBe(still);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(canvas).toBeHidden();
  await expect(page.locator(".terrain img")).toBeVisible();
});
