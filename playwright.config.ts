import { defineConfig } from "@playwright/test";

// 預設測試本機的 dist；設定 BASE_URL 可改測線上網站
const localUrl = "http://127.0.0.1:4173";
const baseURL = process.env.BASE_URL ?? localUrl;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL,
    channel: "chrome",
    locale: "zh-TW",
    trace: "retain-on-failure",
    viewport: { width: 1440, height: 900 },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "node tests/serve.mjs",
        url: localUrl,
        reuseExistingServer: false,
      },
});
