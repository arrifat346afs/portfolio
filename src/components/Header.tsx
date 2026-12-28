import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Sun, Moon, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import * as motion from "motion/react-m";
import { Button } from "./ui/button";

export const brandIcon = "/icon.svg?v=2";

const links = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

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

function toggleTheme(button: HTMLButtonElement) {
  const root = document.documentElement;
  const changeTheme = () => {
    const light = root.classList.toggle("light");
    try {
      localStorage.theme = light ? "light" : "dark";
    } catch {
      /* Storage disabled */
    }
  };

  if (root.classList.contains("theme-reveal")) return;
  // shortcut: switch without a reveal if the browser can't snapshot the page.
  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    changeTheme();
    return;
  }

  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  root.style.setProperty("--theme-origin", `${x}px ${y}px`);
  root.style.setProperty("--theme-radius", `${radius}px`);
  root.classList.add("theme-reveal");
  const clearReveal = () => {
    root.classList.remove("theme-reveal");
    root.style.removeProperty("--theme-origin");
    root.style.removeProperty("--theme-radius");
  };
  void document
    .startViewTransition(changeTheme)
    .finished.then(clearReveal, clearReveal);
}

export default function Header() {
  const path = useLocation({ select: (location) => location.pathname });
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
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
        <Button
          variant="ghost"
          size="icon"
          id="menu"
          className="mobile"
          aria-label="Toggle navigation"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => set((expanded) => !expanded)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </Button>
        <nav id="nav" className={open ? "open" : ""} onClick={() => set(false)}>
          {links.map(([label, href]) => {
            const active = path === href || path.startsWith(href + "/");
            return (
              <Link
                key={href}
                to={href}
                activeOptions={{ exact: href === "/" }}
              >
                {label}
                {href === "/contact" && (
                  <ArrowUpRight size={14} aria-hidden="true" />
                )}
                {active && <motion.i layoutId="indicator" aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>
        <Clock />
        <Button
          variant="ghost"
          size="icon"
          className="theme"
          aria-label="Toggle theme"
          onClick={(e) => toggleTheme(e.currentTarget)}
        >
          <Sun size={19} />
          <Moon size={19} />
        </Button>
      </div>
    </header>
  );
}
