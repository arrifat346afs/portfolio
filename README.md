# Abdur Rahman Rifat — portfolio

Server-rendered React and strict TypeScript with TanStack Start, Router, Query and Form. The UI uses Tailwind, an adapted shadcn/ui Badge, Radix Dialog, Motion, Lucide and self-hosted Geist, Instrument Serif and Caveat fonts. Zod validates contact requests. Bun manages dependencies and scripts.

## Local setup

Tested with Bun 1.5 and Node 26.15. Keep the lockfile. From the project root run

```sh
bun install --frozen-lockfile
cp .env.example .env
bun run dev --port 3000
```

Open http://localhost:3000. All content and demos work without credentials. The example environment uses localhost for development. Restart Vite after changing it.

## Production and Vercel

Production builds use `https://www.arrifat.dev` from `vite.config.ts` for canonicals, social images, structured data, the sitemap and robots.txt. No Vercel site URL variable is required. `VITE_SITE_URL` only overrides the local development origin; remove any old Production setting for it in Vercel.

```sh
bun run build
PORT=3100 node .output/server/index.mjs
```

For Vercel, import the repository root with the TanStack Start preset, Bun install and `bun run build`. Leave the output directory automatic. Set the environment variables below in project settings before deploying. The [Vercel integration](https://vercel.com/docs/frameworks/full-stack/tanstack-start) uses the Nitro Vite plugin. Its current npm default is a release candidate, locked here in bun.lock. Run `NITRO_PRESET=vercel bun run build` to check .vercel/output locally. No deployment command runs during builds. After publishing, verify a direct case-study URL, /sitemap.xml, /robots.txt and /resume.pdf.

| Variable | Purpose |
| --- | --- |
| GITHUB_TOKEN | Optional server token with public read access only |
| GMAIL_USER | Gmail address used to send and receive contact messages |
| GMAIL_APP_PASSWORD | Google App Password, available when 2-Step Verification is enabled |

Without both Gmail settings, the form opens an email draft. The sender and recipient use GMAIL_USER. Visitor email is set as reply-to. The app password stays server-side. Create a Google App Password from Google Account → Security → 2-Step Verification → App passwords. Do not use your normal Google password. Direct sending uses Gmail SMTP over TLS and requires a valid payload, an empty honeypot and SMTP acceptance. The IP limit is three attempts per ten minutes per process. Cold starts reset it and parallel instances do not share it. Configure an edge rate limit for sustained public traffic.

GitHub uses up to 100 recently updated public repositories, primary languages, recent events and latest release asset totals for projects with releases. Forks are listed separately. Downloads count assets, never people. Successful and failed snapshots are cached for 15 minutes per instance. GitHub outages leave static content intact. The feed is client-queried via a server function. No client token is needed.

Homepage project cards use the website set in each repository’s GitHub **About** section. For the preview, add an inline Markdown or HTML image to the default branch’s root `README.md` and label it “Screenshot” or “Preview” in the alt text. Without a matching image or if it fails to load, the card uses its local screenshot. The homepage checks for updates every 15 minutes while open.

## Editing

- Update profile, work history, skills and contact details in `src/data/profile.ts`. Project milestones are in the same file. About prose lives in `src/routes/about/route.tsx`.
- Add a Project in src/data/projects.ts. Array order sets the archive order. Projects with a story appear in the same order on the homepage and in the generated résumé. Include an icon for these projects. Add an optional icon path for the app logo. Use the Hobby kind for personal experiments and source for a specific revision or transferred repository. Set release for projects with binaries, live for a working website, and demo only when a matching interaction exists. The listing, detail route, SEO and sitemap use this data.
- Add public/projects/SLUG.webp and SLUG-sm.webp at approximately 1600 and 800 pixels wide. Use the optional extra key for another full-size image. Include meaningful alternative text. Update public/social.png when the homepage changes.
- `/resume.pdf` is a server route. It renders the PDF on the first request in a server instance using `src/server/resume.server.tsx`, then reuses those bytes for later requests. Edit `src/data/profile.ts` or `src/data/projects.ts`; the running dev server picks up the changes, and production picks them up with the next deployment. The `/resume` preview and download use the same URL.
- The interactive wireframe in src/components/Terrain.tsx loads when a visitor opens the experiment. The homepage portrait uses public/rifat.webp, an optimized copy of the supplied headshot.
- Route folders live in `src/routes/`. For a new page such as `/example`, add `src/routes/example/route.tsx` and export `Route` with `createFileRoute("/example")`. `index.tsx` is a folder’s index page (for example, `projects/index.tsx`), and `$slug` is a dynamic segment (`projects/$slug/route.tsx`). TanStack generates `src/routeTree.gen.ts` during dev and builds.
- Shared UI lives in `src/components/`, including `Header.tsx`, `Footer.tsx`, `FeaturedProjects.tsx` for homepage cards, and `ProjectArchive.tsx` for the filterable listing.

## Verification

```sh
bun run check
bun run lint
bun run test
bun run build
bunx playwright install chromium
bun run e2e
```

Alternatively set CHROME_PATH to an existing Chromium executable for Playwright. The browser suite starts the local production build on port 3100 or uses one already running there. Stop an old process before testing a new build. Tests cover internal links, 404s, keyboard use, mobile navigation, filters, theme persistence, the PDF download, form errors, mail limits, GitHub failures and release counts, galleries and all demos.

Lighthouse 13.9.1 ran against the local production homepage in headless Chrome on 2026-12-23, using default mobile simulation and the desktop preset. GitHub was rate limited during development. These are single lab runs and do not establish field performance or full WCAG conformance.

| Profile | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 96 | 100 | 100 | 100 | 0.9 s | 2.7 s | 0 ms | 0.029 |
| Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.6 s | 0 ms | 0.011 |

Reproduce with `bunx lighthouse@13.9.1 http://localhost:3100/ --chrome-flags="--headless --disable-gpu" --only-categories=performance,accessibility,best-practices,seo`. Add `--preset=desktop` for the second run. Layout checks included 320, 375, 768, 1024 and 1440 CSS pixels.

## Source audit and remaining review

Repository revisions checked against source, manifests, available docs and GitHub release pages are below. Screenshot files were converted to WebP.

| Source | Evidence and asset |
| --- | --- |
| [Descify](https://github.com/arrifat346afs/Descify/tree/7d1fd57) | Tauri commands, AI clients, export settings, img/app.png and March 2026 screenshot. Release app-v3.1.0. |
| [Descify-wab](https://github.com/arrifat346afs/Descify-wab/tree/82ef2e7) | Next.js page composition, ImageKit, Motion and download route. Captured the [live website](https://descify-eta.vercel.app/). No performance gain claimed. |
| [TuxScale](https://github.com/arrifat346afs/TuxScale/tree/2399b8d) | GPUI app, preview synchronization and video decoder, screenshots/img1.png and img2.png. Release v2.0.3. |
| [AppVault](https://github.com/arrifat346afs/AppVault/tree/e566c34) | Scanner, desktop, update and catalog modules, docs/screenshots/appvault.png. Release v0.1.4. |
| [HyprFlow](https://github.com/arrifat346afs/HyprFlow-/tree/71c13b1) | GPUI interface, Lua settings, backup handling and settings screenshot. Release v0.5.0. |
| [Veyra](https://github.com/arrifat346afs/Veyra/tree/ba51c8b) | FEATURE_README, layouts, thumbnail workers and November 2026 screenshot. Release v0.1.13. |
| [Media Player](https://github.com/bernardopg/mediaPlayer/tree/56ec160ed3fe32ad55b920ff462727d918b6eb51) | Original Dank Material Shell widget, MediaPlayerTab.qml, settings and screenshot_8.png before the maintainer change. |
| [SystemPulse](https://github.com/arrifat346afs/SystemPulse/tree/db199f6) | Noctalia plugin manifest, bar, panel, CPU monitor and thumbnail.webp. |
| [react-movie](https://github.com/arrifat346afs/react-movie/tree/514956a) | App.jsx and appwrite.js. The hosted page rendered blank. Local capture used placeholder IDs and paused API requests. Live link omitted. |

The LinkedIn link matches the supplied URL. LinkedIn blocked automated verification. No original resume or genuine paired TuxScale output was provided. The comparison simulates blur using a Descify screenshot crop. Descify sample text and AppVault records are illustrative. No AI calls or system changes occur. No authenticated GitHub run, live email delivery, public deployment or physical device testing was performed. Confirm the first-person workflow, inferred engineering rationale and lessons, self-reported skills including Electron, and generated resume before publication. Rust and native UI frameworks are presented as ongoing learning.
