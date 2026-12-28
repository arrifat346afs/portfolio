import { isIP } from "node:net";
import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
const productionSiteOrigin = "https://www.arrifat.dev";

export default defineConfig(({ command, mode }) => {
  const siteOrigin =
    command === "build"
      ? productionSiteOrigin
      : (
          loadEnv(mode, process.cwd(), "VITE_SITE_URL").VITE_SITE_URL ||
          "http://localhost:3000"
        ).replace(/\/$/, "");

  if (command === "build") {
    const { origin, protocol, hostname } = new URL(siteOrigin);
    if (
      siteOrigin !== origin ||
      protocol !== "https:" ||
      !hostname.includes(".") ||
      /(^|\.)localhost\.?$/.test(hostname) ||
      isIP(hostname)
    ) {
      throw new Error(
        `Production SEO requires a public HTTPS origin: ${siteOrigin}`,
      );
    }
  }

  return {
    define: { "import.meta.env.SITE_ORIGIN": JSON.stringify(siteOrigin) },
    resolve: { tsconfigPaths: true },
    plugins: [
      tailwind(),
      tanstackStart(),
      nitro({
        compressPublicAssets: true,
        traceDeps: ["pdfkit*"], // Keep PDFKit's runtime-loaded font files with the package.
      }),
      react(),
    ],
  };
});
