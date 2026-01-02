import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      enabled: true,
      provider: "v8",
      include: ["src"],
    },

    projects: [
      {
        test: {
          name: "Browser",
          include: ["test/Header.browser.test.tsx"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
        },
      },
      {
        test: {
          name: "JSDOM",
          include: ["test/Header.jsdom.test.tsx"],
          environment: "jsdom",
        },
      },
    ],
  },
});
