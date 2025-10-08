import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom", // This line enables the JSDOM environment
    setupFiles: "./vitest.setup.js",
    // other Vitest options...
  },
});
