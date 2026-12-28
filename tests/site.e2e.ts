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
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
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

test("theme reveals in both directions and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const root = page.locator("html");
  const toggle = page.getByRole("button", { name: "Toggle theme" });
  for (const theme of ["light", "dark"]) {
    await toggle.focus();
    await toggle.press("Enter");
    await expect
      .poll(() =>
        root.evaluate(
          (element) =>
            getComputedStyle(element, "::view-transition-new(root)")
              .animationName,
        ),
      )
      .toBe("theme-circle");
    await expect(root).not.toHaveClass(/\btheme-reveal\b/);
    await expect
      .poll(() => page.evaluate(() => localStorage.theme))
      .toBe(theme);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await toggle.click();
  await expect(root).toHaveClass("light");
});
test("phone hero fits the portrait and actions; navigation works at mobile and tablet widths", async ({
  page,
}) => {
  const phoneWidths = [320, 375, 390, 430];
  for (const width of [...phoneWidths, 768, 820, 1024, 1440, 1920]) {
    const phone = phoneWidths.includes(width);
    await page.setViewportSize({ width, height: phone ? 670 : 850 });
    await page.goto("/");
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
    if (phone) {
      const hero = page.locator(".folio-hero");
      const primary = hero.getByRole("link", { name: "Explore my work" });
      const resume = hero.getByRole("link", { name: "View résumé" });
      const portrait = hero.getByRole("img", { name: /blue checked shirt/ });
      const heading = hero.getByRole("heading", { level: 1 });
      await expect(portrait).toBeInViewport({ ratio: 1 });
      await expect(heading).toBeInViewport({ ratio: 1 });
      await expect(
        hero.getByText(/Frontend engineer.*open-source builder/),
      ).toBeInViewport({ ratio: 1 });
      await expect(
        page.getByRole("heading", { name: "Selected work." }),
      ).toBeInViewport({ ratio: 1 });

      const [nameBox, portraitBox] = await Promise.all([
        heading.boundingBox(),
        portrait.boundingBox(),
      ]);
      expect(portraitBox!.x).toBeGreaterThanOrEqual(
        nameBox!.x + nameBox!.width,
      );
      expect(portraitBox!.y).toBeLessThan(nameBox!.y + nameBox!.height);
      await expect(primary).toBeInViewport({ ratio: 1 });
      await expect(resume).toBeInViewport({ ratio: 1 });
      const [primaryBounds, resumeBounds] = await Promise.all([
        primary.boundingBox(),
        resume.boundingBox(),
      ]);
      expect(Math.abs(primaryBounds!.y - resumeBounds!.y)).toBeLessThan(1);
    }
    if (width === 375) {
      await page.getByLabel("Toggle navigation").click();
      await page.getByRole("navigation").getByText("About").click();
      await expect(page.locator("h1")).toHaveText("About me");
    }
  }
});
test("hero, project filters and About use the same filled and outline actions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const appearance = (element: Element) => {
    const style = getComputedStyle(element);
    return {
      background: style.backgroundColor,
      border: style.borderTopColor,
      radius: style.borderRadius,
      height: style.minBlockSize,
      padding: style.paddingInlineStart,
      font: style.fontSize,
    };
  };

  await page.goto("/");
  const hero = page.locator(".folio-hero");
  const primary = await hero
    .getByRole("link", { name: "Explore my work" })
    .evaluate(appearance);
  const outline = await hero
    .getByRole("link", { name: "View résumé" })
    .evaluate(appearance);

  await page.goto("/projects");
  const all = page.getByRole("button", { name: "All", exact: true });
  const web = page.getByRole("button", { name: "Web", exact: true });
  expect(await all.evaluate(appearance)).toEqual(primary);
  expect(await web.evaluate(appearance)).toEqual(outline);
  await web.press("Enter");
  await expect(web).toHaveAttribute("aria-pressed", "true");
  expect(await web.evaluate(appearance)).toEqual(primary);
  expect(await all.evaluate(appearance)).toEqual(outline);

  await page.goto("/about");
  expect(
    await page.getByRole("link", { name: "View résumé" }).evaluate(appearance),
  ).toEqual(outline);
  const contact = page.getByRole("link", { name: "Get in touch" });
  expect(await contact.evaluate(appearance)).toEqual(primary);
  await expect
    .poll(() =>
      page
        .locator('img[src="/workstation.svg"]')
        .evaluate(
          (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
        ),
    )
    .toBe(true);
  await contact.press("Enter");
  await expect(page).toHaveURL(/\/contact$/);
});

test("contact validation and resume download", async ({ page, request }) => {
  await page.goto("/contact");
  await page
    .getByRole("button", { name: /Open email draft|Send message/ })
    .click();
  await expect(page.getByText("Enter a valid email")).toBeVisible();
  await page.goto("/resume");
  const pdf = await request.get("/resume.pdf");
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()["content-type"]).toBe("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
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
test("selected projects support keyboard and touch navigation", async ({
  page,
  browser,
}) => {
  await page.goto("/");
  const preview = page.getByRole("link", {
    name: "Descify case study preview",
  });
  await preview.focus();
  await expect(preview).toBeFocused();
  await preview.press("Enter");
  await expect(page).toHaveURL(/projects\/descify$/);
  await page.getByRole("link", { name: /Next case study Ordina/ }).click();
  await expect(page).toHaveURL(/projects\/ordina$/);

  const mobile = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 800 },
  });
  await mobile.goto("/projects");
  await mobile.getByRole("button", { name: "Hobby" }).tap();
  await expect(mobile.locator(".archive-row")).toHaveCount(2);
  await expect(mobile.getByText("QML")).toBeVisible();
  await expect(mobile.getByText("Luau")).toBeVisible();
  await mobile.goto("/");
  await mobile.getByRole("link", { name: "Ordina case study preview" }).tap();
  await expect(
    mobile.getByRole("heading", { name: "Ordina", level: 1 }),
  ).toBeVisible();
  await mobile
    .getByRole("button", { name: /enlarge screenshot/i })
    .first()
    .tap();
  await expect(mobile.getByRole("dialog")).toBeVisible();
  await mobile.getByRole("button", { name: "Close screenshot" }).tap();
  await expect(mobile.getByRole("dialog")).toBeHidden();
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
                stars: 0,
                forks: 0,
              },
              {
                name: "Descify",
                fork: false,
                updated: "2026-12-27T00:00:00Z",
                tag: "v3",
                downloads: 2345,
                stars: 0,
                forks: 0,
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
    page
      .locator("#work")
      .getByRole("heading", { name: "Selected work.", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#work article h3")).toHaveText([
    "Descify",
    "Ordina",
    "Descify Website",
  ]);
  await expect(
    page.getByRole("link", { name: "Explore my work" }),
  ).toHaveAttribute("href", "#work");
  await expect(
    page.getByRole("link", { name: /SystemPulse.*Shell widget/ }),
  ).toHaveAttribute("href", "/projects/systempulse");
  await expect(page.locator('.ordina a[title="Source code"]')).toHaveAttribute(
    "href",
    "https://github.com/arrifat346afs/Ordina",
  );
  await expect(page.locator('.ordina a[title="Website"]')).toHaveAttribute(
    "href",
    "https://ordina.example/",
  );
  await expect(page.locator('.descify a[title="Website"]')).toHaveAttribute(
    "href",
    "https://descify-eta.vercel.app/",
  );
  const ordinaImg = page
    .getByRole("link", { name: "Ordina case study preview" })
    .locator("img");
  await ordinaImg.scrollIntoViewIfNeeded();
  await previewRequest;
  await expect(ordinaImg).toHaveAttribute("src", "/projects/ordina.webp");
  await expect(page.getByText("2,345 latest-release downloads")).toBeVisible();
  await expect(page.getByText("Recent activity", { exact: true })).toBeHidden();
  await page.getByText("Browse repositories and recent activity").click();
  await expect(page.getByText("No recent activity to show.")).toBeVisible();
  await page.unroute("**/_serverFn/**");
  await expect(
    page
      .locator(".folio-hero")
      .getByRole("link", { name: "LinkedIn", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/abdur-rahman-rifat-429797272/",
  );
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page).toHaveURL(/contact$/);
  await page.getByRole("link", { name: "Rifat home" }).click();
  await page
    .locator(".folio-hero")
    .getByRole("link", { name: "View résumé" })
    .click();
  await expect(page).toHaveURL(/resume$/);
});
test("Ordina simulation imports only unchecked checklist items", async ({
  page,
}) => {
  await page.goto("/projects/ordina");
  const simulation = page.getByRole("region", {
    name: "Turn checklist items into tasks",
  });
  const items = await simulation.getByRole("checkbox").all();
  const send = simulation.getByRole("button", {
    name: "Send unchecked items to Inbox",
  });
  for (const item of items) await item.check();
  await expect(send).toBeDisabled();
  const label = await items[1].evaluate((node) =>
    (node as HTMLInputElement).labels?.[0]?.textContent?.trim(),
  );
  await items[1].uncheck();
  await send.press("Enter");
  await expect(simulation.getByRole("listitem")).toHaveText(label!);
  await simulation.getByRole("button", { name: "Reset simulation" }).click();
  await expect(simulation.getByText("No imported tasks yet.")).toBeVisible();
});

test("GitHub keeps selected source links when live data is unavailable", async ({
  page,
}) => {
  await page.route("**/_serverFn/**", (route) =>
    route.fulfill({
      json: { result: { activity: null, previews: [] } },
    }),
  );
  await page.goto("/#github");
  const section = page.locator("#github");
  await expect(section.getByRole("status")).toHaveText(
    /Live GitHub data is unavailable/,
  );
  await expect(
    section.getByRole("link", { name: "Descify", exact: true }),
  ).toHaveAttribute("href", "https://github.com/arrifat346afs/Descify");
  await expect(
    section.getByText("Browse repositories and recent activity"),
  ).toHaveCount(0);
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
