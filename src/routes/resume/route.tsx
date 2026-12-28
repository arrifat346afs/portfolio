import { createFileRoute } from "@tanstack/react-router";
import { Button } from "../../components/ui/button";
import { name } from "../../data/profile";
import { seo } from "../../data/seo";
export const Route = createFileRoute("/resume")({
  head: () =>
    seo(
      "/resume",
      "Resume",
      `Preview and download the frontend engineering resume of ${name}.`,
    ),
  component: () => (
    <div className="page wrap">
      <h1>Resume</h1>
      <div className="actions my-7">
        <Button asChild>
          <a download href="/resume.pdf">
            Download resume
          </a>
        </Button>
        <Button asChild variant="outline">
          <a target="_blank" rel="noopener" href="/resume.pdf">
            Open in new tab ↗
          </a>
        </Button>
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
