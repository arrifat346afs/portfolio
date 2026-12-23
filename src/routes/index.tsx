import { Terrain } from "../components/Terrain";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowDown,
  BriefcaseBusiness,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { Cards } from "../components/Projects";
import { projects } from "../data/projects";
import { bio, email, github, name, experience } from "../data/profile";
import { seo } from "../data/seo";
import Activity from "../components/Activity";
export const Route = createFileRoute("/")({
  head: () => seo("/", "Home"),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="hero">
        <Terrain />
        <div className="wrap relative">
          <div className="eyebrow">
            <span className="dot" />
            Open to remote opportunities <em /> <MapPin size={15} /> Bangladesh
          </div>
          <h1>{name}</h1>
          <div className="role">Frontend Engineer</div>
          <p>{bio}</p>
          <div className="actions">
            <a className="btn primary" href="#work">
              Explore my work <ArrowDown />
            </a>
            <a className="btn" href="/resume.pdf" download>
              {" "}
              <Download />
              Download resume
            </a>
          </div>
          <div className="links social">
            <a href={github}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.23.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.19 3.2.91.1-.71.38-1.19.7-1.46-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.14-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.52 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.71.77 1.14 1.75 1.14 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.01c0 .3.2.64.76.53A11 11 0 0 0 12 1" />
              </svg>
              GitHub
            </a>
            <a href={"mailto:" + email}>
              <Mail />
              Email
            </a>
          </div>
        </div>
      </section>
      <section id="work" className="wrap section">
        <div className="sectionhead">
          <h2>Featured projects</h2>
          <Link to="/projects">
            View all projects <ArrowRight size={17} />
          </Link>
        </div>
        <Cards items={projects.slice(0, 3)} />
      </section>
      <section id="experience" className="wrap section">
        <div className="sectionhead">
          <h2>Experience</h2>
          <Link to="/about">
            More about me <ArrowRight size={17} />
          </Link>
        </div>
        <div className="grid gap-4 rounded-2xl border border-(--line) bg-(--panel) p-6 md:grid-cols-[2fr_3fr] md:items-center lg:gap-10 lg:p-9">
          <div>
            <small>
              <BriefcaseBusiness size={17} /> {experience[0].period}
            </small>
            <h3 className="mt-3">{experience[0].role}</h3>
          </div>
          <p>{experience[0].description}</p>
        </div>
      </section>
      <Activity />
    </>
  );
}
