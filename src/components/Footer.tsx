import { Link } from "@tanstack/react-router";
import { github, linkedin, name } from "../data/profile";

export default function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between gap-5">
      <span>© {name}</span>
      <Link to="/resume">Resume</Link>
      <Link to="/contact">Contact</Link>
      <a href={github}>GitHub ↗</a>
      <a href={linkedin}>LinkedIn ↗</a>
    </footer>
  );
}
