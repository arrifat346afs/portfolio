import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { lazy, Suspense, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";
import { Resources, Stack } from "../../../components/Projects";
import { Button } from "../../../components/ui/button";
import { projects } from "../../../data/projects";
import { seo } from "../../../data/seo";
import { caseDetails, secondaryCaptures, type Capture } from "./-case-details";
import "./case-study.css";

const Demo = lazy(() => import("../../../components/Demo"));

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const p = projects.find((item) => item.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) =>
    p
      ? seo(
          "/projects/" + p.slug,
          p.name,
          p.description,
          "/projects/" + p.slug + ".webp",
        )
      : {},
  component: CaseStudy,
});

const ordinal = (index: number) => String(index + 1).padStart(2, "0");

function CaseStudy() {
  const p = Route.useLoaderData();
  const [showDemo, setShowDemo] = useState(false);
  const index = projects.findIndex((project) => project.slug === p.slug);
  const details = caseDetails[p.slug];
  const workflow = details?.workflow;
  const next = projects[(index + 1) % projects.length];
  const relatedProject = projects.find(
    (project) => project.slug === details?.related,
  );

  return (
    <article className="case-study">
      <div className="case-mast">
        <div className="case-mastline case-label">
          <Link to="/projects" className="case-back">
            <ArrowLeft size={15} aria-hidden="true" /> All projects
          </Link>
          <span>
            Case study {ordinal(index)} / {ordinal(projects.length - 1)}
          </span>
        </div>
        <div className="case-intro">
          <div>
            <h1>
              {p.icon && <img alt="" width="64" height="64" src={p.icon} />}
              {p.name}
            </h1>
            <p>{p.story ?? p.description}</p>
          </div>
          <div className="case-meta">
            <dl>
              <div>
                <dt className="case-label">Project type</dt>
                <dd>
                  {p.kind === "Hobby"
                    ? "Shell plugin"
                    : `${p.kind} application`}
                </dd>
              </div>
              <div>
                <dt className="case-label">Built with</dt>
                <dd>
                  <Stack p={p} />
                </dd>
              </div>
            </dl>
            <Resources p={p} />
          </div>
        </div>
      </div>

      <Screenshot id={p.slug} alt={p.alt} capture={details?.capture} eager />

      <Chapter index="01" label="Context" title="Problem and scope">
        <Narrative title="The problem">{p.problem}</Narrative>
        <Narrative title="My contribution">{p.work}</Narrative>
      </Chapter>

      <Chapter index="02" label="Implementation" title="How it works">
        <Narrative title="Architecture and technology">
          {p.architecture}
        </Narrative>
        <Narrative title="Technical challenge and decision">
          {p.decision}
        </Narrative>
        {workflow && (
          <div className="case-workflow">
            <h3>{workflow.title}</h3>
            <ol className="case-flowsteps" role="list">
              {workflow.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="case-label" aria-hidden="true">
                    {ordinal(i)}
                  </span>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                  {i < workflow.steps.length - 1 && (
                    <ArrowRight
                      className="case-flowarrow"
                      size={17}
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
            {workflow.outputs && (
              <div className="case-outputs">
                <p className="case-label">Export formats</p>
                <dl>
                  {workflow.outputs.map((output) => (
                    <div key={output.title}>
                      <dt>{output.title}</dt>
                      <dd>{output.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        )}
        {p.slug === "ordina" && <InboxSimulation />}
        {p.slug === "tuxscale" && (
          <Narrative title="Upscayl image processing">
            TuxScale continues to use Upscayl’s NCNN backend for image
            upscaling.{" "}
            <a
              href="https://upscayl.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Upscayl’s website
            </a>
            .
          </Narrative>
        )}
      </Chapter>

      {p.extra && (
        <Screenshot
          id={p.extra}
          alt={p.name + " additional controls"}
          capture={secondaryCaptures[p.extra]}
        />
      )}
      {p.slug === "veyra" && <VeyraThemes />}

      {p.demo && (
        <section className="case-demo" aria-labelledby="case-demo-title">
          <div>
            <p className="case-label">Hands on</p>
            <h2 id="case-demo-title">Try the workflow</h2>
          </div>
          {showDemo ? (
            <Suspense fallback={<p role="status">Loading demo…</p>}>
              <Demo type={p.demo} />
            </Suspense>
          ) : (
            <Button onClick={() => setShowDemo(true)}>
              Try interactive demo
            </Button>
          )}
        </section>
      )}

      <Chapter index="03" label="Reflection" title="Performance and lessons">
        <Narrative title="Performance considerations">
          {p.performance}
        </Narrative>
        <Narrative title="What I learned">{p.lesson}</Narrative>
      </Chapter>

      <div className="case-end">
        <div className="case-resources">
          <h2 className="case-label">Project links</h2>
          <Resources p={p} />
        </div>
        <nav className="case-follow" aria-label="Explore more projects">
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="case-project-link"
          >
            <span className="case-label">Next case study</span>
            <span className="case-project-name">{next.name}</span>
            <ArrowRight size={23} aria-hidden="true" />
          </Link>
          {relatedProject && (
            <Link
              to="/projects/$slug"
              params={{ slug: relatedProject.slug }}
              className="case-project-link"
            >
              <span className="case-label">Related project</span>
              <span className="case-project-name">
                {p.slug === "descify"
                  ? "Read about the Descify website"
                  : relatedProject.name}
              </span>
              <ArrowUpRight size={23} aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

function Chapter({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="case-chapter" aria-labelledby={`case-chapter-${index}`}>
      <div>
        <p className="case-label">
          {index} / {label}
        </p>
        <h2 id={`case-chapter-${index}`}>{title}</h2>
      </div>
      <div className="case-story">{children}</div>
    </section>
  );
}

function Narrative({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="case-narrative">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function VeyraThemes() {
  return (
    <section className="case-theme-gallery" aria-labelledby="case-theme-title">
      <div className="case-theme-intro">
        <p className="case-label">Appearance study</p>
        <h2 id="case-theme-title">Following my Noctalia theme</h2>
        <p>
          To match the rest of my Linux desktop, I pointed Veyra’s custom theme
          setting to the palette file from{" "}
          <a href="https://noctalia.dev/">Noctalia</a>. Veyra reads the updated
          file in the background and applies the new colors without a restart.
        </p>
        <p>
          The same Home folder in two palettes. Look at the folder icons, the
          selected sidebar item and the storage bar.
        </p>
      </div>
      <div className="case-captures">
        <Screenshot
          id="veyra-blue"
          alt="Veyra Home with blue folders and a blue sidebar highlight"
          capture={secondaryCaptures["veyra-blue"]}
        />
        <Screenshot
          id="veyra-peach"
          alt="Veyra Home with peach folders and warm sidebar accents"
          capture={secondaryCaptures["veyra-peach"]}
        />
      </div>
    </section>
  );
}

function Screenshot({
  id,
  alt,
  capture,
  eager = false,
}: {
  id: string;
  alt: string;
  capture?: Capture;
  eager?: boolean;
}) {
  const src = `/projects/${id}.webp`;
  const { width, height, label, caption, notes } = capture ?? {};

  return (
    <figure className="case-figure">
      <Dialog.Root>
        <div className="case-stage">
          <Dialog.Trigger asChild>
            <Button
              variant="ghost"
              className={
                width && width < 800 ? "case-shot case-shot-small" : "case-shot"
              }
            >
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading={eager ? "eager" : "lazy"}
              />
              <span className="sr-only"> — enlarge screenshot</span>
              {notes?.map((note, i) => (
                <span
                  key={note.label}
                  className="case-pin"
                  aria-hidden="true"
                  style={{ left: `${note.x}%`, top: `${note.y}%` }}
                >
                  {ordinal(i)}
                </span>
              ))}
              <span className="case-zoom" aria-hidden="true">
                <Maximize2 size={17} />
              </span>
            </Button>
          </Dialog.Trigger>
        </div>
        <Dialog.Portal>
          <Dialog.Overlay className="case-lightbox-overlay" />
          <Dialog.Content
            className="case-lightbox"
            aria-describedby={undefined}
          >
            <Dialog.Title className="sr-only">{alt}</Dialog.Title>
            <img src={src} alt={alt} width={width} height={height} />
            <Dialog.Close asChild>
              <Button
                variant="outline"
                size="icon"
                className="case-lightbox-close"
                aria-label="Close screenshot"
              >
                <X size={22} aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <figcaption>
        <div className="case-caption">
          <span className="case-label">
            {label ? `In the interface / ${label}` : "Project screenshot"}
          </span>
          <p>{caption ?? alt}</p>
        </div>
        {notes && (
          <ol className="case-annotations" role="list">
            {notes.map((note, i) => (
              <li key={note.label}>
                <span className="case-note-index" aria-hidden="true">
                  {ordinal(i)}
                </span>
                <div>
                  <strong>{note.label}</strong>
                  <p>{note.text}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </figcaption>
    </figure>
  );
}

const sampleNote = ["Review updates", "Prepare talking points", "Define scope"];
const initialChecklist = [true, false, false];

function InboxSimulation() {
  const [checked, setChecked] = useState(initialChecklist);
  const [inbox, setInbox] = useState<string[] | null>(null);
  const hasUnchecked = checked.some((value) => !value);

  return (
    <section
      className="case-simulation"
      aria-labelledby="case-simulation-title"
    >
      <p className="case-label">Simulation / Sample data</p>
      <h3 id="case-simulation-title">Turn checklist items into tasks</h3>
      <p>
        Choose which items are complete, then send the unchecked ones to the
        sample Inbox. This does not change an Ordina workspace.
      </p>
      <div className="case-sim-grid">
        <fieldset disabled={inbox !== null}>
          <legend>Sample note</legend>
          {sampleNote.map((item, i) => (
            <label key={item}>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={(event) =>
                  setChecked(
                    checked.map((value, j) =>
                      j === i ? event.target.checked : value,
                    ),
                  )
                }
              />
              {item}
            </label>
          ))}
        </fieldset>
        <div className="case-inbox">
          <h4>Inbox</h4>
          {inbox ? (
            <ul role="list">
              {inbox.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>No imported tasks yet.</p>
          )}
        </div>
      </div>
      <div className="case-sim-actions">
        <Button
          variant="outline"
          size="sm"
          className="case-sim-control"
          disabled={!hasUnchecked}
          onClick={() => {
            if (inbox) {
              setChecked(initialChecklist);
              setInbox(null);
            } else {
              setInbox(sampleNote.filter((_, i) => !checked[i]));
            }
          }}
        >
          {inbox ? "Reset simulation" : "Send unchecked items to Inbox"}
        </Button>
        <p role="status">
          {inbox
            ? `${inbox.length} ${inbox.length === 1 ? "task" : "tasks"} added to Inbox.`
            : !hasUnchecked
              ? "Uncheck an item to send it to Inbox."
              : null}
        </p>
      </div>
    </section>
  );
}
