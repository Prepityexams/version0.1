import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:4173";

export default defineConfig({
  testDir: "./e2e",
  reporter: [["list"], ["html", { open: "never" }]],
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium", viewport: { width: 390, height: 844 } },
    },
  ],
  use: { baseURL },
  webServer: {
    command: "pnpm exec expo serve --port 4173",
    url: baseURL,
  },
});
