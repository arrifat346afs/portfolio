import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.e2e.ts",
  use: {
    baseURL: "http://localhost:3100",
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: {
    command: "PORT=3100 node .output/server/index.mjs",
    url: "http://localhost:3100",
    reuseExistingServer: true,
  },
});
