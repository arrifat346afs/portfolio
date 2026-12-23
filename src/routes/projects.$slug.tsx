import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Resources, Stack } from "../components/Projects";
import { projects } from "../data/projects";
import { seo } from "../data/seo";
const Demo = lazy(() => import("../components/Demo"));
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
function CaseStudy() {
  const p = Route.useLoaderData();
  const [show, set] = useState(false);
  return (
    <article className="page wrap prose study">
      <Link to="/projects" className="accent">
        ← All projects
      </Link>
      <h1 className="detail-title">
        {p.icon && <img alt="" width="64" height="64" src={p.icon} />}
        {p.name}
      </h1>
      <p>{p.story ?? p.description}</p>
      <Stack p={p} />
      <div className="my-7">
        <Resources p={p} />
      </div>
      <Screenshot id={p.slug} alt={p.alt} eager />
      {p.extra && (
        <Screenshot id={p.extra} alt={p.name + " additional controls"} />
      )}
      {p.slug === "veyra" && (
        <section>
          <h2>Following my Noctalia theme</h2>
          <p>
            I wanted Veyra to match the rest of my Linux desktop. I enabled
            custom themes in Veyra and pointed it to the color palette file from{" "}
            <a
              className="accent underline underline-offset-4"
              href="https://noctalia.dev/"
            >
              Noctalia
            </a>
            . When I change themes, Veyra reads the updated file in the
            background and applies the new colors without a restart.
          </p>
          <p>
            Here’s the same Home folder in two palettes. Look at the folder
            icons, the selected sidebar item and the storage bar.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Screenshot
              id="veyra-blue"
              alt="Veyra Home with blue folders and a blue sidebar highlight"
              width={1433}
              height={887}
            />
            <Screenshot
              id="veyra-peach"
              alt="Veyra Home with peach folders and warm sidebar accents"
              width={1417}
              height={987}
            />
          </div>
        </section>
      )}
      {p.slug === "movie-search" && <p>{p.alt}.</p>}
      {p.demo &&
        (show ? (
          <Suspense fallback={<p>Loading demo…</p>}>
            <Demo type={p.demo} />
          </Suspense>
        ) : (
          <button className="btn primary mt-3" onClick={() => set(true)}>
            Try interactive demo
          </button>
        ))}
      {Object.entries({
        "The problem": p.problem,
        "My contribution": p.work,
        "Architecture and technology": p.architecture,
        "Technical challenge and decision": p.decision,
        "Performance considerations": p.performance,
        "What I learned": p.lesson,
      }).map(([title, value]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{value}</p>
        </section>
      ))}
      {p.slug === "descify" && (
        <Link
          className="accent"
          to="/projects/$slug"
          params={{ slug: "descify-web" }}
        >
          Read about the Descify website →
        </Link>
      )}
      {p.slug === "tuxscale" && (
        <section>
          <h2>Upscayl image processing</h2>
          <p>
            TuxScale continues to use Upscayl’s NCNN backend for image
            upscaling.{" "}
            <a
              className="accent underline underline-offset-4"
              href="https://upscayl.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Upscayl’s website
            </a>
            .
          </p>
        </section>
      )}
      <h2 className="mb-6">Project links</h2>
      <Resources p={p} />
    </article>
  );
}

function Screenshot({
  id,
  alt,
  width = 1600,
  height = 900,
  eager = false,
}: {
  id: string;
  alt: string;
  width?: number;
  height?: number;
  eager?: boolean;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="block mb-4 w-full cursor-zoom-in">
        <img
          className="rounded-lg w-full"
          src={"/projects/" + id + ".webp"}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
        />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/85 z-10" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 m-auto w-fit h-fit z-20"
        >
          <Dialog.Title className="sr-only">{alt}</Dialog.Title>
          <img
            className="max-w-[95vw] max-h-[85vh]"
            src={"/projects/" + id + ".webp"}
            alt={alt}
          />
          <Dialog.Close
            aria-label="Close screenshot"
            className="fixed top-2 right-2 bg-black text-white rounded-full p-3"
          >
            <X />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
