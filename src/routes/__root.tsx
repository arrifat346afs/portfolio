import {
  HeadContent,
  Scripts,
  createRootRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import { ArrowUpRight, Sun, Moon, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import * as motion from "motion/react-m";
import { github, linkedin, name } from "../data/profile";
import "../style.css";
const brandIcon = "/icon.svg?v=2";
const features = () => import("../components/animation").then((m) => m.default);
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "icon", href: brandIcon, type: "image/svg+xml", sizes: "any" },
      { rel: "apple-touch-icon", href: "/icon.png?v=2" },
    ],
  }),
  shellComponent: Shell,
  component: Layout,
  notFoundComponent: () => (
    <div className="wrap page">
      <small>404</small>
      <h1>Page not found</h1>
      <Link className="btn" to="/">
        Back home
      </Link>
    </div>
  ),
});
function Shell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.classList.add('light')}catch{}",
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});
function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const update = () => set(localTime.format(new Date()));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="location">
      Sylhet, BD <span>{time}</span>
    </span>
  );
}
function Layout() {
  const path = useLocation({ select: (l) => l.pathname });
  const [open, set] = useState(false);
  return (
    <LazyMotion features={features}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.22 }}>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              set(false);
              document.getElementById("menu")?.focus();
            }
          }}
        >
          <div className="wrap bar">
            <Link
              to="/"
              className="brand"
              onClick={() => set(false)}
              aria-label="Rifat home"
            >
              <img src={brandIcon} width="36" height="36" alt="" />
              Rifat
            </Link>
            <button
              id="menu"
              className="mobile"
              aria-label="Toggle navigation"
              aria-controls="nav"
              aria-expanded={open}
              onClick={() => set(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
            <nav
              id="nav"
              className={open ? "open" : ""}
              onClick={() => set(false)}
            >
              {(["Home", "Projects", "About"] as const).map((label, i) => {
                const to = (["/", "/projects", "/about"] as const)[i];
                return (
                  <Link key={label} to={to} activeOptions={{ exact: !i }}>
                    {label}
                    {(i ? path.startsWith(to) : path === "/") && (
                      <motion.i layoutId="indicator" />
                    )}
                  </Link>
                );
              })}
              <Link to="/contact">
                Contact <ArrowUpRight size={14} />
              </Link>
            </nav>
            <Clock />
            <button
              className="theme"
              aria-label="Toggle theme"
              onClick={() => {
                const light =
                  document.documentElement.classList.toggle("light");
                try {
                  localStorage.theme = light ? "light" : "dark";
                } catch {
                  /* Storage disabled */
                }
              }}
            >
              <Sun size={19} />
              <Moon size={19} />
            </button>
          </div>
        </header>
        <main id="main" key={path}>
          <Outlet />
        </main>
        <footer className="wrap flex flex-wrap justify-between gap-5">
          <span>© {name}</span>
          <Link to="/resume">Resume</Link>
          <Link to="/contact">Contact</Link>
          <a href={github}>GitHub ↗</a>
          <a href={linkedin}>LinkedIn ↗</a>
        </footer>
      </MotionConfig>
    </LazyMotion>
  );
}
