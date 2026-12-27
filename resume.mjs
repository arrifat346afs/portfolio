import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { selectedWork } from "./src/data/projects.ts";
import {
  name,
  email,
  github,
  linkedin,
  bio,
  experience,
  skills,
} from "./src/data/profile.ts";
let executablePath = process.env.CHROME_PATH;
if (!executablePath && process.env.VERCEL) {
  const { default: bundledChromium } = await import("@sparticuz/chromium");
  executablePath = await bundledChromium.executablePath();
}
const browser = await chromium.launch({ executablePath });
const page = await browser.newPage();
const font = readFileSync(
  new URL(import.meta.resolve(
    "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  )),
).toString("base64");
await page.setContent(
  `<title>${name} — Frontend Engineer</title>
  <style>
    @font-face { font-family: Geist; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 100 900; }
    @page { size: A4; margin: 15mm; }
    body { font: 10.5pt/1.4 Geist, sans-serif; color: #233639; margin: 0; }
    h1 { font-size: 36px; line-height: 1; margin: 0 0 6px; letter-spacing: -1.5px; }
    h2 { border-bottom: 1px solid #abcac4; color: #234d78; text-transform: uppercase; letter-spacing: 2px; font-size: 14px; padding-bottom: 4px; margin: 18px 0 8px; break-after: avoid; }
    h3 { font-size: 15px; margin: 9px 0 2px; }
    section { break-inside: avoid; }
    a { color: #234d78; }
    p { margin: 2px 0 6px; }
    span { float: right; font-size: 12px; font-weight: 400; }
  </style>
  <h1>${name}</h1><b style="font-size:20px;color:#234d78">Frontend Engineer</b><p>Bangladesh &nbsp; · &nbsp; <a href="mailto:${email}">${email}</a> &nbsp; · &nbsp; <a href="${github}">github.com/arrifat346afs</a> &nbsp; · &nbsp; <a href="${linkedin}">LinkedIn</a></p><p>${bio}</p><h2>Experience</h2><h3><span>${experience[0].period}</span>${experience[0].role}</h3>${experience[0].description}<h2>Projects</h2>${selectedWork
    .map(
      (p) =>
        `<section><h3><span>${p.stack.slice(0, 4).join(" · ")}</span><a href="${p.source ?? `${github}/${p.repo}`}">${p.name}</a></h3><p>${p.description} ${p.work}</p></section>`,
    )
    .join(
      "",
    )}<h2>Skills</h2><p><b>Frontend</b> &nbsp; React, TypeScript, JavaScript, Next.js, TanStack, HTML, CSS, Tailwind CSS, shadcn/ui</p><p><b>Backend and payments</b> &nbsp; ${skills["Backend and payments"]}</p><p><b>Development</b> &nbsp; Linux, Git, Vite, REST APIs, Tauri · Learning Rust, GPUI and egui</p><p><b>AI-assisted development</b> &nbsp; T3 Code, OpenCode, OpenAI Codex</p>`,
);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: "public/resume.pdf", preferCSSPageSize: true });
await browser.close();
