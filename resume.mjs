import { chromium } from "playwright";
import { projects } from "./src/data/projects.ts";
import {
  name,
  email,
  github,
  bio,
  experience,
  skills,
} from "./src/data/profile.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
});
const page = await browser.newPage();
await page.setContent(
  `<title>${name} — Frontend Engineer</title><style>@page{size:A4;margin:17mm}body{font:14px/1.5 Arial;color:#233639;margin:0}h1{font-size:37px;line-height:1;margin:0 0 6px;letter-spacing:-1.5px}h2{border-bottom:1px solid #abcac4;color:#00644d;text-transform:uppercase;letter-spacing:2px;font-size:14px;padding-bottom:5px;margin:23px 0 12px}h3{font-size:16px;margin:12px 0 2px}a{color:#00644d}p{margin:2px 0 7px}span{float:right;font-size:13px;font-weight:400}</style><h1>${name}</h1><b style="font-size:21px;color:#00644d">Frontend Engineer</b><p>Bangladesh &nbsp; · &nbsp; <a href="mailto:${email}">${email}</a> &nbsp; · &nbsp; <a href="${github}">github.com/arrifat346afs</a></p><p>${bio}</p><h2>Experience</h2><h3><span>${experience[0].period}</span>${experience[0].role}</h3>${experience[0].description}<h2>Selected open-source projects</h2>${projects
    .slice(0, 4)
    .map(
      (p) =>
        `<h3><span>${p.stack.join(" · ")}</span><a href="${github}/${p.repo}">${p.name}</a></h3><p>${p.description} ${p.work}</p>`,
    )
    .join(
      "",
    )}<h2>Skills</h2><p><b>Frontend</b> &nbsp; React, TypeScript, JavaScript, Next.js, HTML, CSS, Tailwind CSS, shadcn/ui</p><p><b>Backend and databases</b> &nbsp; ${skills["Backend and databases"]}</p><p><b>Development</b> &nbsp; Linux, Git, Vite, REST APIs, Tauri · Learning Rust, GPUI and egui</p><p><b>AI-assisted development</b> &nbsp; T3 Code, OpenCode, OpenAI Codex</p><h2>Education</h2>National University, Bangladesh · Fourth-year undergraduate`,
);
await page.pdf({ path: "public/resume.pdf", preferCSSPageSize: true });
await browser.close();
