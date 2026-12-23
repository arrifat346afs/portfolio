import { createFileRoute } from "@tanstack/react-router";
import { seo } from "../data/seo";
export const Route = createFileRoute("/resume")({
  head: () =>
    seo(
      "/resume",
      "Resume",
      "Preview and download the frontend engineering resume of Abdur Rahman Rifat.",
    ),
  component: () => (
    <div className="page wrap">
      <h1>Resume</h1>
      <div className="actions my-7">
        <a download href="/resume.pdf" className="btn primary">
          Download resume
        </a>
        <a target="_blank" rel="noopener" className="btn" href="/resume.pdf">
          Open in new tab ↗
        </a>
      </div>
      <object
        className="hidden md:block w-full h-[85vh]"
        type="application/pdf"
        data="/resume.pdf"
        aria-label="Resume preview"
      >
        <a href="/resume.pdf">View PDF</a>
      </object>
      <p className="md:hidden">
        Open the PDF in your phone’s viewer or save a copy above.
      </p>
    </div>
  ),
});
