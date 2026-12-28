import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/resume.pdf")({
  server: {
    handlers: {
      GET: async () => {
        const { resumePdf } = await import("../../server/resume.server");
        return new Response(await resumePdf(), {
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'inline; filename="resume.pdf"',
            "Cache-Control": "no-cache",
          },
        });
      },
    },
  },
});
