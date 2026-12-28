import { useState } from "react";
import type { Project } from "../data/projects";
import { Button } from "./ui/button";
export default function Demo({ type }: { type: Project["demo"] }) {
  return (
    <section className="section">
      <small>Interactive demo · Sample data</small>
      {type === "catalog" ? (
        <Catalog />
      ) : type === "compare" ? (
        <Compare />
      ) : (
        <Metadata />
      )}
    </section>
  );
}
function Metadata() {
  const [files, set] = useState([
    {
      id: "silk",
      title: "Soft pink folds",
      keywords: "abstract, fabric, pink",
    },
    {
      id: "lab",
      title: "Microscope in a laboratory",
      keywords: "science, microscope, laboratory",
    },
  ]);
  const [index, select] = useState(0);
  const file = files[index];
  const csv = [
    "title,keywords",
    ...files.map((f) =>
      [f.title, f.keywords]
        .map(
          (v) =>
            '"' + v.replace(/^[=+@\-\s]/, "'$&").replaceAll('"', '""') + '"',
        )
        .join(","),
    ),
  ].join("\r\n");
  return (
    <>
      <p>
        Edit the sample metadata and export both images. No AI requests are
        made.
      </p>
      <div className="flex gap-4 mb-6">
        {files.map((f, i) => (
          <Button
            key={f.id}
            variant="ghost"
            aria-pressed={index === i}
            className="min-w-0 w-36 overflow-hidden aria-pressed:ring-2 [--button-padding:0] [--button-radius:var(--radius-sm)]"
            onClick={() => select(i)}
          >
            <img
              className="w-full h-24 object-cover"
              src={"/projects/" + f.id + ".webp"}
              alt={f.id === "lab" ? "Microscope" : "Pink fabric"}
            />
          </Button>
        ))}
      </div>
      {(["title", "keywords"] as const).map((k) => (
        <label key={k} className="capitalize">
          {k}
          <input
            value={file[k]}
            onChange={(e) =>
              set(
                files.map((f) =>
                  f === file ? { ...f, [k]: e.target.value } : f,
                ),
              )
            }
          />
        </label>
      ))}
      <Button asChild variant="outline">
        <a
          download="metadata.csv"
          href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)}
        >
          Export CSV
        </a>
      </Button>
    </>
  );
}
function Compare() {
  const [v, set] = useState(50);
  return (
    <>
      <p>
        Simulated comparison using blur and the original image. This is a
        preview of the divider control, not an inference result.
      </p>
      <div className="relative overflow-hidden rounded-xl focus-within:ring-2">
        <img
          src="/projects/lab.webp"
          className="w-full blur-sm"
          alt="Microscope with simulated blur"
        />
        <img
          className="absolute inset-0 w-full"
          src="/projects/lab.webp"
          alt=""
          style={{ clipPath: "inset(0 0 0 " + v + "%)" }}
        />
        <div
          className="absolute top-0 bottom-0 border-l-2 border-white"
          style={{ left: v + "%" }}
        />
        <input
          aria-label="Comparison divider"
          type="range"
          value={v}
          onChange={(e) => set(+e.target.value)}
          style={{ margin: 0, padding: 0 }}
          className="absolute inset-0 h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <div className="flex justify-between mt-2">
        <span>Blurred</span>
        <span>Original</span>
      </div>
    </>
  );
}
function Catalog() {
  const [q, search] = useState(""),
    [only, filter] = useState(false),
    [installed, set] = useState(["Inkscape"]);
  const names = ["Inkscape", "Krita", "Kdenlive", "Audacity"].filter(
    (n) =>
      n.toLowerCase().includes(q.toLowerCase()) &&
      (!only || installed.includes(n)),
  );
  return (
    <>
      <p>Changes stay in this demo. No software will be installed.</p>
      <label>
        Search apps
        <input
          type="search"
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <label className="flex gap-2 items-center">
        <input
          style={{ width: 18, margin: 0 }}
          type="checkbox"
          checked={only}
          onChange={(e) => filter(e.target.checked)}
        />{" "}
        Installed only
      </label>
      {!names.length && <p>No matches</p>}
      {names.map((n) => {
        const on = installed.includes(n);
        return (
          <div className="flex justify-between items-center mt-4" key={n}>
            {n}
            <Button
              variant="outline"
              onClick={() =>
                set(on ? installed.filter((x) => x !== n) : [...installed, n])
              }
            >
              {on ? "Remove" : "Install"}
            </Button>
          </div>
        );
      })}
    </>
  );
}
